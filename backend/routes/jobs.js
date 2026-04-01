const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs,
  getJobApplications
} = require('../controllers/jobController');
const { auth, authorize } = require('../middleware/auth');
const { validate, jobSchema } = require('../utils/validation');

// Public routes
router.get('/', getJobs);
router.get('/:id', getJob);

// Protected routes - Recruiter only
router.post('/', auth, authorize('recruiter'), validate(jobSchema), createJob);
router.put('/:id', auth, authorize('recruiter'), validate(jobSchema), updateJob);
router.delete('/:id', auth, authorize('recruiter'), deleteJob);
router.get('/recruiter/my-jobs', auth, authorize('recruiter'), getMyJobs);
router.get('/:id/applications', auth, authorize('recruiter'), getJobApplications);

module.exports = router;