import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../../middleware/validate.middleware.js';
import { contactLimiter } from '../../middleware/rateLimiter.js';
import protect from '../../middleware/auth.middleware.js';
import { isAdmin, isEditor } from '../../middleware/rbac.middleware.js';
import {
  submitContactForm,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
  getLeadStats,
} from './lead.controller.js';

const router = Router();

// Public route — contact form submission
router.post(
  '/contact',
  contactLimiter,
  [
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('message').optional().isLength({ max: 2000 }).withMessage('Message too long'),
  ],
  validate,
  submitContactForm
);

// Protected admin routes
router.get('/admin/leads/stats', protect, isEditor, getLeadStats);
router.get('/admin/leads', protect, isEditor, getAllLeads);
router.get('/admin/leads/:id', protect, isEditor, getLeadById);
router.patch('/admin/leads/:id', protect, isEditor, updateLead);
router.delete('/admin/leads/:id', protect, isAdmin, deleteLead);

export default router;
