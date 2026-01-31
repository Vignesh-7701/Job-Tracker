import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Op } from 'sequelize';
import User from '../models/User.js';

class AuthService {
    async register(username, email, password) {
        let user = await User.findOne({ where: { email } });
        if (user) {
            throw new Error('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = await User.create({
            username,
            email,
            password: hashedPassword
        });

        const token = this.generateToken(user.id);
        return { token, user: this.sanitizeUser(user) };
    }

    async login(identifier, password) {
        const user = await User.findOne({
            where: {
                [Op.or]: [
                    { email: identifier },
                    { username: identifier }
                ]
            }
        });

        if (!user) {
            throw new Error('User not found');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }

        const token = this.generateToken(user.id);
        return { token, user: this.sanitizeUser(user) };
    }

    async uploadResume(userId, filePath) {
        const user = await User.findByPk(userId);
        if (!user) {
            throw new Error('User not found');
        }

        user.resume = filePath;
        await user.save();
        return filePath;
    }

    generateToken(userId) {
        return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '1h' });
    }

    sanitizeUser(user) {
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            resume: user.resume
        };
    }
}

export default new AuthService();
