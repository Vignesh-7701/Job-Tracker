import authService from '../services/authService.js';

class AuthController {
    async register(req, res) {
        const { username, email, password } = req.body;
        try {
            const result = await authService.register(username, email, password);
            res.json(result);
        } catch (err) {
            if (err.message === 'User already exists') {
                res.status(400).json({ message: err.message });
            } else {
                res.status(500).json({ message: err.message });
            }
        }
    }

    async login(req, res) {
        const { email, password } = req.body; // 'email' can be username or email
        try {
            const result = await authService.login(email, password);
            res.json(result);
        } catch (err) {
            if (err.message === 'Invalid credentials') {
                res.status(400).json({ message: err.message });
            } else if (err.message === 'User not found') {
                res.status(404).json({ message: err.message });
            } else {
                res.status(500).json({ message: err.message });
            }
        }
    }

    async uploadResume(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({ message: 'No file uploaded' });
            }

            const resumePath = await authService.uploadResume(req.user.id, req.file.path);
            res.json({ message: 'Resume uploaded successfully', resumePath });
        } catch (err) {
            if (err.message === 'User not found') {
                res.status(404).json({ message: err.message });
            } else {
                console.error('Upload error:', err);
                res.status(500).json({ message: 'Error uploading file' });
            }
        }
    }
}

export default new AuthController();
