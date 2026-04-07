/**
 * Returns the HTML body for a new lead notification email.
 * @param {import('../modules/leads/lead.model.js').default} lead
 */
export const newLeadEmail = (lead) => {
  const displayName =
    lead.firstName || lead.lastName
      ? `${lead.firstName || ''} ${lead.lastName || ''}`.trim()
      : lead.name || 'N/A';

  const row = (label, value) =>
    value
      ? `<tr>
          <td style="padding:10px 16px;font-size:13px;color:#6b7280;white-space:nowrap;vertical-align:top;">${label}</td>
          <td style="padding:10px 16px;font-size:13px;color:#111827;word-break:break-word;">${value}</td>
         </tr>`
      : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Lead — Baynix</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:#0f172a;border-radius:12px 12px 0 0;padding:28px 32px;text-align:center;">
              <p style="margin:0;font-size:22px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">
                🔔 New Lead — Baynix
              </p>
              <p style="margin:6px 0 0;font-size:13px;color:#94a3b8;">
                A new enquiry was submitted via the website
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;padding:32px;">

              <!-- Alert pill -->
              <div style="display:inline-block;background:#eff6ff;border:1px solid #bfdbfe;border-radius:20px;padding:4px 14px;margin-bottom:24px;">
                <span style="font-size:12px;font-weight:600;color:#1d4ed8;letter-spacing:0.04em;">NEW ENQUIRY</span>
              </div>

              <!-- Lead details table -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;border-collapse:separate;border-spacing:0;">
                ${row('Name', displayName)}
                ${row('Email', `<a href="mailto:${lead.email}" style="color:#2563eb;text-decoration:none;">${lead.email}</a>`)}
                ${row('Phone', lead.phone ? `<a href="tel:${lead.phone}" style="color:#2563eb;text-decoration:none;">${lead.phone}</a>` : null)}
                ${row('Company', lead.company)}
                ${row('Job Title', lead.jobTitle)}
                ${row('Industry', lead.industry)}
                ${row('Source Page', lead.source)}
                ${row('Message', lead.message ? `<span style="white-space:pre-wrap;">${lead.message}</span>` : null)}
                ${row('Submitted At', new Date(lead.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }) + ' IST')}
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f8fafc;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 12px 12px;padding:20px 32px;text-align:center;">
              <p style="margin:0;font-size:12px;color:#9ca3af;">
                This is an automated notification from <strong>Baynix</strong>.
                Do not reply to this email.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`;
};
