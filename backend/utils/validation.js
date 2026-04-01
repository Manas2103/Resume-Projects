const Joi = require('joi');

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    next();
  };
};

// User validation schemas
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    'string.empty': 'Name is required',
    'string.min': 'Name must be at least 2 characters',
    'string.max': 'Name cannot exceed 50 characters'
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email',
    'any.required': 'Email is required'
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters',
    'any.required': 'Password is required'
  }),
  role: Joi.string().valid('admin', 'recruiter', 'candidate').default('candidate')
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

// Job validation schemas
const jobSchema = Joi.object({
  title: Joi.string().min(1).max(100).required(),
  description: Joi.string().min(10).max(5000).required(),
  skills: Joi.array().items(Joi.string()).default([]),
  salaryRange: Joi.object({
    min: Joi.number().min(0),
    max: Joi.number().min(0),
    currency: Joi.string().default('USD')
  }),
  location: Joi.string().required(),
  experienceRequired: Joi.string().valid('Entry Level', '1-3 years', '3-5 years', '5-10 years', '10+ years').default('Entry Level'),
  jobType: Joi.string().valid('Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship').default('Full-time'),
  company: Joi.object({
    name: Joi.string(),
    website: Joi.string().uri(),
    logo: Joi.string().uri()
  })
});

// Application validation schemas
const applicationSchema = Joi.object({
  jobId: Joi.string().required(),
  resumeLink: Joi.string().uri().required(),
  coverLetter: Joi.string().max(2000)
});

const updateApplicationStatusSchema = Joi.object({
  status: Joi.string().valid('Applied', 'Shortlisted', 'Rejected', 'Interview', 'Hired', 'Withdrawn').required(),
  notes: Joi.string()
});

module.exports = {
  validate,
  registerSchema,
  loginSchema,
  jobSchema,
  applicationSchema,
  updateApplicationStatusSchema
};