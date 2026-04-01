const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  updateApplicationStatus,
  getApplication,
  withdrawApplication
} = require('../controllers/applicationController');
const { auth, authorize } = require('../middleware/auth');
const { validate, applicationSchema, updateApplicationStatusSchema } = require('../utils/validation');

// Protected routes
router.post('/', auth, authorize('candidate'), validate(applicationSchema), applyForJob);
router.get('/my-applications', auth, authorize('candidate'), getMyApplications);
router.get('/:id', auth, getApplication);
router.put('/:id/status', auth, authorize('recruiter'), validate(updateApplicationStatusSchema), updateApplicationStatus);
router.delete('/:id', auth, authorize('candidate'), withdrawApplication);

module.exports = router;