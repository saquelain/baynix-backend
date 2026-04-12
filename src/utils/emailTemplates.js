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
          <td style="padding:12px 0;font-size:13px;color:#6c737f;vertical-align:top;width:120px;border-bottom:1px solid #f3f4f6;">${label}</td>
          <td style="padding:12px 0;font-size:14px;color:#111827;word-break:break-word;border-bottom:1px solid #f3f4f6;line-height:1.5;">${value}</td>
         </tr>`
      : '';

  const initial = (displayName.charAt(0) || '?').toUpperCase();

  const submittedAt = new Date(lead.createdAt).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Lead — Baynix</title>
</head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;padding:48px 16px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">

          <!-- Brand -->
          <tr>
            <td style="padding:0 0 32px;text-align:center;">
              <span style="font-size:18px;font-weight:700;color:#111827;letter-spacing:-0.4px;">Baynix</span>
            </td>
          </tr>

          <!-- Card -->
          <tr>
            <td style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">

              <!-- Card header -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:32px 36px 24px;">
                    <p style="margin:0 0 4px;font-size:13px;font-weight:500;color:#6c737f;text-transform:uppercase;letter-spacing:0.06em;">New Lead</p>
                    <p style="margin:0;font-size:22px;font-weight:700;color:#111827;letter-spacing:-0.5px;line-height:1.3;">You have a new enquiry</p>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="padding:0 36px;"><div style="height:1px;background:#e5e7eb;"></div></td></tr>
              </table>

              <!-- Lead identity -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:24px 36px;">
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="vertical-align:middle;padding-right:14px;">
                          <div style="width:40px;height:40px;background:#111827;border-radius:50%;text-align:center;line-height:40px;">
                            <span style="font-size:16px;font-weight:600;color:#ffffff;">${initial}</span>
                          </div>
                        </td>
                        <td style="vertical-align:middle;">
                          <p style="margin:0;font-size:16px;font-weight:600;color:#111827;line-height:1.3;">${displayName}</p>
                          ${lead.email ? `<p style="margin:2px 0 0;font-size:13px;color:#6c737f;line-height:1.3;"><a href="mailto:${lead.email}" style="color:#6c737f;text-decoration:none;">${lead.email}</a></p>` : ''}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Divider -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="padding:0 36px;"><div style="height:1px;background:#e5e7eb;"></div></td></tr>
              </table>

              <!-- Details -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:24px 36px 4px;">
                    <p style="margin:0 0 16px;font-size:12px;font-weight:600;color:#6c737f;text-transform:uppercase;letter-spacing:0.06em;">Details</p>
                    <table width="100%" cellpadding="0" cellspacing="0">
                      ${row('Phone', lead.phone ? `<a href="tel:${lead.phone}" style="color:#111827;text-decoration:none;">${lead.phone}</a>` : null)}
                      ${row('Company', lead.company)}
                      ${row('Job Title', lead.jobTitle)}
                      ${row('Industry', lead.industry)}
                      ${row('Source', lead.source)}
                      ${row('Submitted', `${submittedAt} IST`)}
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Message block (only if message exists) -->
              ${lead.message ? `
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="padding:0 36px;"><div style="height:1px;background:#e5e7eb;"></div></td></tr>
              </table>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:24px 36px 28px;">
                    <p style="margin:0 0 12px;font-size:12px;font-weight:600;color:#6c737f;text-transform:uppercase;letter-spacing:0.06em;">Message</p>
                    <div style="background:#f9fafb;border:1px solid #f3f4f6;border-radius:8px;padding:16px 18px;">
                      <p style="margin:0;font-size:14px;color:#374151;line-height:1.6;white-space:pre-wrap;">${lead.message}</p>
                    </div>
                  </td>
                </tr>
              </table>` : ''}

              <!-- CTA -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:8px 36px 32px;">
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="background:#111827;border-radius:8px;">
                          <a href="mailto:${lead.email}" style="display:inline-block;padding:11px 24px;font-size:13px;font-weight:600;color:#ffffff;text-decoration:none;letter-spacing:0.01em;">Reply to ${displayName.split(' ')[0] || 'Lead'}</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:28px 0 0;text-align:center;">
              <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.5;">
                This is an automated notification from Baynix.<br/>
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