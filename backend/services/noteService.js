import JobNote from '../models/JobNote.js';
import JobApplication from '../models/JobApplication.js';

class NoteService {
    async getNotes(jobId, userId) {
        // Verify job belongs to user
        const job = await JobApplication.findOne({
            where: { id: jobId, userId }
        });

        if (!job) {
            throw new Error('Job not found');
        }

        return await JobNote.findAll({
            where: { jobId },
            order: [['createdAt', 'DESC']]
        });
    }

    async createNote(jobId, userId, content, type) {
        // Verify job belongs to user
        const job = await JobApplication.findOne({
            where: { id: jobId, userId }
        });  

        if (!job) {
            throw new Error('Job not found');
        }

        return await JobNote.create({
            content,
            type: type || 'note',
            jobId
        });
    }
}

export default new NoteService();
