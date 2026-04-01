const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  candidateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Candidate ID is required']
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: [true, 'Job ID is required']
  },
  resumeLink: {
    type: String,
    required: [true, 'Resume link is required']
  },
  coverLetter: {
    type: String,
    maxlength: [2000, 'Cover letter cannot exceed 2000 characters']
  },
  status: {
    type: String,
    enum: ['Applied', 'Shortlisted', 'Rejected', 'Interview', 'Hired', 'Withdrawn'],
    default: 'Applied'
  },
  statusHistory: [{
    status: {
      type: String,
      enum: ['Applied', 'Shortlisted', 'Rejected', 'Interview', 'Hired', 'Withdrawn']
    },
    changedAt: {
      type: Date,
      default: Date.now
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    notes: String
  }],
  appliedAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Indexes for better query performance
applicationSchema.index({ candidateId: 1 });
applicationSchema.index({ jobId: 1 });
applicationSchema.index({ status: 1 });
applicationSchema.index({ appliedAt: -1 });

// Compound index for unique applications
applicationSchema.index({ candidateId: 1, jobId: 1 }, { unique: true });

// Update updatedAt on save
applicationSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Pre-save middleware to update status history
applicationSchema.pre('save', function(next) {
  if (this.isModified('status')) {
    this.statusHistory.push({
      status: this.status,
      changedAt: new Date(),
      changedBy: this._changedBy || null,
      notes: this._statusNotes || ''
    });
  }
  next();
});

module.exports = mongoose.model('Application', applicationSchema);