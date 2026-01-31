import JobApplication from '../models/JobApplication.js';
import JobNote from '../models/JobNote.js';

class JobService {
    async getAllJobs(userId) {
        return await JobApplication.findAll({
            where: { userId },
            order: [['dateApplied', 'DESC']]
        });
    }

    async createJob(jobData, userId) {
        return await JobApplication.create({
            ...jobData,
            userId
        });
    }

    async updateJob(id, userId, updateData) {
        const job = await JobApplication.findOne({
            where: { id, userId }
        });

        if (!job) {
            throw new Error('Job not found');
        }

        const oldStatus = job.status;
        const newStatus = updateData.status;

        const [updated] = await JobApplication.update(updateData, {
            where: { id, userId }
        });

        if (updated) {
            // Auto-log status change
            if (newStatus && newStatus !== oldStatus) {
                await JobNote.create({
                    content: `Status changed from ${oldStatus} to ${newStatus}`,
                    type: 'status_change',
                    jobId: job.id
                });
            }
            return await JobApplication.findByPk(id);
        }
        return null;
    }

    async deleteJob(id, userId) {
        const deleted = await JobApplication.destroy({
            where: { id, userId }
        });
        return deleted > 0;
    }
}

export default new JobService();
