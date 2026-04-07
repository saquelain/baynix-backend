import 'dotenv/config';

const required = (key) => {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required environment variable: ${key}`);
  return value;
};

export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: required('MONGO_URI'),
  jwt: {
    secret: required('JWT_SECRET'),
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    refreshSecret: required('JWT_REFRESH_SECRET'),
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  },
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  rateLimit: {
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: Number(process.env.RATE_LIMIT_MAX) || 100,
  },
  seed: {
    adminEmail: process.env.SEED_ADMIN_EMAIL || 'admin@baynix.ai',
    adminPassword: process.env.SEED_ADMIN_PASSWORD || 'Change@Me123',
  },
  smtp: {
    host: required('EMAIL_HOST'),
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    user: required('EMAIL_USER'),
    pass: required('EMAIL_PASS'),
    fromEmail: process.env.FROM_EMAIL || 'no-reply@alertsmail.in',
    recipient: required('EMAIL_RECIPIENT'),
    tlsMinVersion: process.env.TLSMINVERSION || 'TLSv1.2',
  },
};
