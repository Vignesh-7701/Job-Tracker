import jobService from '../services/jobService.js';

class JobController {
    async getJobs(req, res) {
        try {
            const jobs = await jobService.getAllJobs(req.user.id);
            res.json(jobs);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

    async createJob(req, res) {
        try {
            const newJob = await jobService.createJob(req.body, req.user.id);
            res.status(201).json(newJob);
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }

    async updateJob(req, res) {
        try {
            const updatedJob = await jobService.updateJob(req.params.id, req.user.id, req.body);
            if (updatedJob) {
                res.json(updatedJob);
            } else {
                res.status(404).json({ message: 'Job not found' });
            }
        } catch (err) {
            if (err.message === 'Job not found') {
                res.status(404).json({ message: 'Job not found' });
            } else {
                res.status(400).json({ message: err.message });
            }
        }
    }

    async deleteJob(req, res) {
        try {
            const deleted = await jobService.deleteJob(req.params.id, req.user.id);
            if (deleted) {
                res.json({ message: 'Job deleted' });
            } else {
                res.status(404).json({ message: 'Job not found' });
            }
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
}

export default new JobController();
