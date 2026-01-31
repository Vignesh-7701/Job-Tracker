import express from 'express';
import noteController from '../controllers/noteController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router({ mergeParams: true }); // Enable access to parent params (jobId)

router.use(authMiddleware);

// GET all notes for a job
router.get('/', noteController.getNotes);

// POST a new note
router.post('/', noteController.createNote);

export default router;
