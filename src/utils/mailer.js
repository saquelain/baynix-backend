import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

// Transporter is created once and reused across requests
const transporter = nodemailer.createTransport({
  host: env.smtp.host,
  port: env.smtp.port,
  secure: env.smtp.secure,
  auth: {
    user: env.smtp.user,
    pass: env.smtp.pass,
  },
  tls: {
    minVersion: env.smtp.tlsMinVersion,
  },
});

/**
 * Send an email.
 * Failures are logged but never thrown — a broken email config
 * must not prevent leads from being saved to the database.
 *
 * @param {{ to?: string, subject: string, html: string }} options
 */
export const sendMail = async ({ to, subject, html }) => {
  try {
    const info = await transporter.sendMail({
      from: `"Baynix" <${env.smtp.fromEmail}>`,
      to: to || env.smtp.recipient,
      subject,
      html,
    });
    console.log(`Email sent: ${info.messageId}`);
  } catch (err) {
    console.error(`Email failed: ${err.message}`);
  }
};
