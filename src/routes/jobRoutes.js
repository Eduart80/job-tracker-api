const express = require('express');
const { body } = require('express-validator');
const {
  getJobs,
  createJob,
  getJob,
  updateJob,
  deleteJob,
  getJobsByClient,
} = require('../controllers/jobController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.use(protect);

// Specific route before /:id to avoid collision
router.get('/client/:clientId', getJobsByClient);

router
  .route('/')
  .get(getJobs)
  .post(
    validate([
      body('title').trim().notEmpty().withMessage('Job title is required'),
      body('client').notEmpty().withMessage('Client ID is required'),
      body('status')
        .optional()
        .isIn(['Pending', 'In Progress', 'Completed', 'Cancelled'])
        .withMessage('Invalid status'),
      body('cost').optional().isFloat({ min: 0 }).withMessage('Cost must be a positive number'),
    ]),
    createJob
  );

router.route('/:id').get(getJob).put(updateJob).delete(deleteJob);

module.exports = router;
