const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUser,
  updateUser,
  deactivateUser,
  deleteUser,
  getAllJobs,
  deleteJob,
  getPlatformStats
} = require('../controllers/adminController');
const { auth, authorize } = require('../middleware/auth');

// All admin routes require admin role
router.use(auth, authorize('admin'));

// User management
router.get('/users', getAllUsers);
router.get('/users/:id', getUser);
router.put('/users/:id', updateUser);
router.put('/users/:id/deactivate', deactivateUser);
router.delete('/users/:id', deleteUser);

// Job management
router.get('/jobs', getAllJobs);
router.delete('/jobs/:id', deleteJob);

// Statistics
router.get('/stats', getPlatformStats);

module.exports = router;