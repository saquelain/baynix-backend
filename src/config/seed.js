import User from '../modules/users/user.model.js';
import { env } from './env.js';

export const seedSuperAdmin = async () => {
  const existing = await User.findOne({ role: 'super_admin' });
  if (existing) return;

  await User.create({
    firstName: 'Super',
    lastName: 'Admin',
    email: env.seed.adminEmail,
    password: env.seed.adminPassword,
    role: 'super_admin',
    isActive: true,
  });

  console.log(`Super admin seeded: ${env.seed.adminEmail}`);
  console.log('IMPORTANT: Change the default password immediately!');
};
