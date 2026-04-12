import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import errorHandler from './middleware/errorHandler.js';

// Route modules
import authRoutes from './modules/auth/auth.routes.js';
import userRoutes from './modules/users/user.routes.js';
import leadRoutes from './modules/leads/lead.routes.js';
import blogRoutes from './modules/blog/blog.routes.js';
import newsRoutes from './modules/news/news.routes.js';
import careerRoutes from './modules/careers/career.routes.js';

const app = express();

// Security headers
app.use(helmet());

// CORS — allow frontend and admin origins
const allowedOrigins = env.clientUrl
  .split(',')
  .map((u) => u.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      callback(new Error(`CORS: origin ${origin} not allowed`));
    },
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// Request logging (skip in test)
if (env.nodeEnv !== 'test') {
  app.use(morgan(env.nodeEnv === 'development' ? 'dev' : 'combined'));
}

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false }));

// Trust proxy (for correct IP behind load balancer/nginx)
app.set('trust proxy', 1);

// General rate limit on all API routes
app.use('/api', apiLimiter);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', env: env.nodeEnv }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api', leadRoutes);   // covers /api/contact, /api/admin/leads
app.use('/api', blogRoutes);   // covers /api/blog, /api/admin/blog
app.use('/api', newsRoutes);   // covers /api/news, /api/admin/news
app.use('/api', careerRoutes); // covers /api/careers, /api/admin/careers

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Global error handler
app.use(errorHandler);

export default app;
