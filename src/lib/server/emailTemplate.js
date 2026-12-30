const esc = (v) =>
  String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function emailTemplate(fields) {
  const rows = fields.map(([label, value]) => `<tr>
    <td style="padding:8px 16px;color:#655c50;width:40%;vertical-align:top">${esc(label)}</td>
    <td align="right" style="padding:8px 16px;white-space:pre-wrap;word-break:break-word">${esc(value)}</td>
  </tr>`).join('');

  return `<!doctype html><html lang="en"><body style="margin:0;background:#eae6de;font-family:Arial,sans-serif;color:#24231f">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#eae6de"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background:#fff">
  <tr><td align="center" style="background:#24231f;color:#fff;padding:32px 20px">
    <img src="cid:logo" width="72" alt="" style="display:block;margin:0 auto 16px"><div style="font-size:11px;letter-spacing:5px">THE</div>
    <div style="font-family:Georgia,serif;font-size:28px;letter-spacing:2px">BLACK GIFT BOX</div>
    <div style="font-size:10px;letter-spacing:2px;color:#c5b9a4;margin-top:12px">PRIVATE CONCIERGE &amp; LIFESTYLE</div>
  </td></tr>
  <tr><td align="center" style="background:#f5f1ea;padding:36px 24px">
    <img src="cid:received" width="260" height="120" alt="">
    <p style="font-size:11px;letter-spacing:2px;color:#75634d">NEW PRIVATE ENQUIRY</p>
    <h1 style="font-family:Georgia,serif;font-size:30px;font-weight:normal;margin:12px 0">A new request has arrived.</h1>
  </td></tr>
  <tr><td style="padding:32px 28px">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f1ea;font-size:14px;line-height:1.6">
      <tr><td colspan="2" style="padding:18px 16px 8px;font-size:11px;letter-spacing:2px;color:#75634d">REQUEST DETAILS</td></tr>
      ${rows}
    </table>
  </td></tr>
  <tr><td align="center" style="background:#24231f;color:#e1d5c0;padding:28px 20px;font-size:12px;line-height:1.8">
    <strong>THE BLACK GIFT BOX</strong><br>Personalised Service. Exceptional Experiences.
  </td></tr>
</table></td></tr></table></body></html>`;
}
