import { env } from '$env/dynamic/private';
import nodemailer from 'nodemailer';
import { emailTemplate } from '$lib/server/emailTemplate';
import template from '$lib/server/confirmation-email.html?raw';
import { received } from '$lib/server/received.js';
import { logo } from '$lib/server/logo.js';

const esc = (v) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const labels = {
  type: 'Enquiry type', name: 'Name', organisation: 'Organisation', method: 'Preferred contact method',
  email: 'Email', phone: 'Phone', location: 'Where help is needed', service: 'Service',
  date: 'Preferred date', message: 'Brief request', consent: 'Consent to be contacted', id: 'Request ID'
};

const images = [
  { filename: 'received.png', content: received, encoding: 'base64', cid: 'received' },
  { filename: 'logo.png', content: logo, encoding: 'base64', cid: 'logo' }
];

export async function POST({ request }) {
  const d = await request.json().catch(() => null);
  const clean = (v) => String(v ?? '').trim().slice(0, 5000);
  if (d?.tbgb_hp) return Response.json({ confirmation: false }); // spam bot
  const byEmail = ['Email', 'Video call'].includes(d?.method);
  const reach = byEmail ? 'email' : 'phone';
  if (!d || !['name', reach, 'message', 'consent'].every((k) => clean(d[k]))) {
    return new Response(null, { status: 400 });
  }

  const { SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_PORT = '587' } = env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Enquiry not sent: SMTP settings are missing');
    return new Response(null, { status: 503 });
  }

  const email = byEmail ? clean(d.email) : '';
  if (byEmail && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return new Response(null, { status: 400 });
  }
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
      replyTo: email ? { name: clean(d.name), address: email } : undefined,
      subject: `New enquiry: ${clean(d.type)}`.replace(/[\r\n]+/g, ' '),
      text,
      html: emailTemplate(Object.entries(labels).map(([key, label]) => [label, clean(d[key]) || '-'])),
      attachments: images
    });

    // Confirmation to the customer. A failure here must not lose the enquiry.
    let confirmation = false;
    if (email) {
      const site = env.SITE_URL || 'https://theblackgiftbox.com';
      const name = clean(d.name).slice(0, 80);
      const values = {
        first_name: name.split(/\s+/)[0],
        full_name: name,
        service: clean(d.service) || 'Not sure',
        preferred_date: clean(d.date) || 'Not specified',
        reference_id: clean(d.id),
        website_url: site,
        contact_email: 'info@theblackgiftbox.com',
        privacy_url: `${site}/privacy`
      };
      try {
        await mailer.sendMail({
          from: { name: 'The Black Gift Box', address: SMTP_USER },
          to: { name, address: email },
          replyTo: env.ENQUIRY_TO || 'info@theblackgiftbox.com',
          subject: 'Your request has been received',
          html: template.replace(/\{\{(\w+)\}\}/g, (_, key) => esc(values[key] ?? '')),
          text: `Dear ${values.first_name},\n\nThank you for choosing The Black Gift Box. We have received your request and will be in touch shortly.\n\nReference: ${values.reference_id}`,
          attachments: images
        });
        confirmation = true;
      } catch (err) {
        console.error('Confirmation email failed:', err.code);
      }
    }
    return Response.json({ confirmation });
  } catch (err) {
    console.error('Enquiry email failed:', err.code);
    return new Response(null, { status: 502 });
  }
}
