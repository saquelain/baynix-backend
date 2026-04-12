import Lead from './lead.model.js';
import asyncHandler from '../../utils/asyncHandler.js';
import * as res_ from '../../utils/apiResponse.js';
import { sendMail } from '../../utils/mailer.js';
import { newLeadEmail } from '../../utils/emailTemplates.js';

// POST /api/contact — public form submission (creates a lead)
export const submitContactForm = asyncHandler(async (req, res) => {
  const {
    name,
    firstName,
    lastName,
    email,
    phone,
    company,
    jobTitle,
    industry,
    message,
    source,
  } = req.body;

  const lead = await Lead.create({
    name,
    firstName,
    lastName,
    email,
    phone,
    company,
    jobTitle,
    industry,
    message,
    source,
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
  });

  // Fire-and-forget — email failure must never break the form submission
  const displayName = lead.firstName || lead.name || lead.email;
  console.log(`New lead submitted: ${displayName} (${lead.email}) from ${lead.source || 'Website'}`);
  sendMail({
    subject: `New Lead: ${displayName} via ${lead.source || 'Website'}`,
    html: newLeadEmail(lead),
  });
  console.log(`Lead email notification sent for ${displayName} (${lead.email})`);

  return res_.created(res, { id: lead._id }, 'Thank you! We will get back to you within 24 hours.');
});

// GET /api/admin/leads — list leads with filters + pagination
export const getAllLeads = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, status, source, search } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (source) filter.source = source;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { firstName: { $regex: search, $options: 'i' } },
      { lastName: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { company: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [leads, total] = await Promise.all([
    Lead.find(filter)
      .populate('assignedTo', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Lead.countDocuments(filter),
  ]);

  return res_.paginated(res, leads, {
    total,
    page: Number(page),
    limit: Number(limit),
    pages: Math.ceil(total / Number(limit)),
  });
});

// GET /api/admin/leads/:id
export const getLeadById = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id).populate('assignedTo', 'firstName lastName email');
  if (!lead) return res_.error(res, 'Lead not found', 404);
  return res_.success(res, lead);
});

// PATCH /api/admin/leads/:id — update status, assignee, notes
export const updateLead = asyncHandler(async (req, res) => {
  const { status, assignedTo, notes } = req.body;
  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { status, assignedTo, notes },
    { new: true, runValidators: true }
  ).populate('assignedTo', 'firstName lastName email');
  if (!lead) return res_.error(res, 'Lead not found', 404);
  return res_.success(res, lead, 'Lead updated successfully');
});

// DELETE /api/admin/leads/:id
export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) return res_.error(res, 'Lead not found', 404);
  await lead.deleteOne();
  return res_.success(res, {}, 'Lead deleted successfully');
});

// GET /api/admin/leads/stats — summary counts for dashboard
export const getLeadStats = asyncHandler(async (req, res) => {
  const stats = await Lead.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const bySource = await Lead.aggregate([
    { $group: { _id: '$source', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 },
  ]);

  const total = await Lead.countDocuments();

  return res_.success(res, { total, byStatus: stats, bySource });
});
