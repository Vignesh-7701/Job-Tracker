import express from 'express';
import jobController from '../controllers/jobController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all routes
router.use(authMiddleware);

// GET all jobs for the logged-in user
router.get('/', jobController.getJobs);

// POST a new job
router.post('/', jobController.createJob);

// PUT (update) a job
router.put('/:id', jobController.updateJob);

// DELETE a job
router.delete('/:id', jobController.deleteJob);

export default router;
