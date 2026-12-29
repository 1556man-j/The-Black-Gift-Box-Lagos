const esc = (v) =>
  String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function emailTemplate(fields) {
  const rows = fields
    .map(([label, value]) => `
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid #a99e8c;color:#655c50;width:40%;vertical-align:top">${esc(label)}</td>
        <td style="padding:10px 0;border-bottom:1px solid #a99e8c;white-space:pre-wrap">${esc(value)}</td>
      </tr>`)
    .join('');

  return `
    <div style="background:#eee9df;padding:32px;font-family:Arial,sans-serif;color:#24231f">
      <h1 style="font-family:Georgia,serif;font-weight:400">New private enquiry</h1>
      <table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
    </div>`;
}