import noteService from '../services/noteService.js';

class NoteController {
    async getNotes(req, res) {
        try {
            const { jobId } = req.params;
            const notes = await noteService.getNotes(jobId, req.user.id);
            res.json(notes);
        } catch (err) {
            if (err.message === 'Job not found') {
                res.status(404).json({ message: err.message });
            } else {
                res.status(500).json({ message: err.message });
            }
        }
    }

    async createNote(req, res) {
        try {
            const { jobId } = req.params;
            const { content, type } = req.body;
            const note = await noteService.createNote(jobId, req.user.id, content, type);
            res.status(201).json(note);
        } catch (err) {
            if (err.message === 'Job not found') {
                res.status(404).json({ message: err.message });
            } else {
                res.status(400).json({ message: err.message });
            }
        }
    }
}

export default new NoteController();
