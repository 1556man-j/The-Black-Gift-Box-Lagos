import { env } from '$env/dynamic/private';
import nodemailer from 'nodemailer';
import { emailTemplate } from '$lib/server/emailTemplate';

const labels = {
  type: 'Enquiry type', name: 'Name', organisation: 'Organisation', method: 'Preferred contact method',
  contact: 'Email / phone', location: 'Where help is needed', service: 'Service',
  date: 'Preferred date', message: 'Brief request', consent: 'Consent to be contacted', id: 'Request ID'
};

export async function POST({ request }) {
  const d = await request.json().catch(() => null);
  const clean = (v) => String(v ?? '').trim().slice(0, 5000);
  if (!d || !['name', 'contact', 'message', 'consent'].every((k) => clean(d[k]))) {
    return new Response(null, { status: 400 });
  }

  const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_PORT = '587' } = env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Enquiry not sent: SMTP settings are missing');
    return new Response(null, { status: 503 });
  }

  const contact = clean(d.contact);
  const text = Object.entries(labels)
    .map(([key, label]) => `${label}: ${clean(d[key]) || '-'}`)
    .join('\n');

  try {
    const mailer = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: false,
      requireTLS: true, // STARTTLS
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 8000,
      socketTimeout: 10000
    });
    await mailer.sendMail({
      from: { name: 'The Black Gift Box website', address: SMTP_USER },
      to: env.ENQUIRY_TO || 'info@theblackgiftbox.com',
      replyTo: d.method === 'Email' ? { name: clean(d.name), address: contact } : undefined,
      subject: `New enquiry: ${clean(d.type)}`.replace(/[\r\n]+/g, ' '),
      text,
      html: emailTemplate(Object.entries(labels).map(([key, label]) => [label, clean(d[key]) || '-']))
    });
  } catch (err) {
    console.error('Enquiry email failed:', err.code);
    return new Response(null, { status: 502 });
  }
  return new Response(null, { status: 204 });
}
