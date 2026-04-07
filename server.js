import 'dotenv/config';
import { env } from './src/config/env.js';
import { connectDB } from './src/config/db.js';
import app from './src/app.js';
import { seedSuperAdmin } from './src/config/seed.js';

const start = async () => {
  await connectDB();
  await seedSuperAdmin();

  app.listen(env.port, () => {
    console.log(`Server running in ${env.nodeEnv} mode on port ${env.port}`);
  });
};

start().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
