import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    department: {
      type: String,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    workMode: {
      type: String,
      enum: ['remote', 'on-site', 'hybrid'],
      default: 'hybrid',
    },
    type: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'internship'],
      default: 'full-time',
    },
    experience: {
      // e.g., "2-4 years"
      type: String,
      trim: true,
    },
    salaryRange: {
      // e.g., "₹8-12 LPA"
      type: String,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
    },
    requirements: [{ type: String, trim: true }],
    responsibilities: [{ type: String, trim: true }],
    perks: [{ type: String, trim: true }],
    status: {
      type: String,
      enum: ['open', 'closed', 'draft'],
      default: 'draft',
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    closingDate: {
      type: Date,
    },
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
    },
  },
  {
    timestamps: true,
  }
);

careerSchema.index({ slug: 1 });
careerSchema.index({ status: 1 });
careerSchema.index({ department: 1 });

const Career = mongoose.model('Career', careerSchema);
export default Career;
