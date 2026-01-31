import rateLimit from 'express-rate-limit';
import { LOGIN_RATE_LIMIT_WINDOW_MS, LOGIN_RATE_LIMIT_MAX_ATTEMPTS } from '../config/constants.js';

// IP-based Rate Limiter
export const loginIpLimiter = rateLimit({
    windowMs: LOGIN_RATE_LIMIT_WINDOW_MS,
    max: LOGIN_RATE_LIMIT_MAX_ATTEMPTS,
    message: { message: 'Too many login attempts from this IP, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
});

// User-based Rate Limiter (Key: email/username)
export const loginUserLimiter = rateLimit({
    windowMs: LOGIN_RATE_LIMIT_WINDOW_MS,
    max: LOGIN_RATE_LIMIT_MAX_ATTEMPTS,
    message: { message: 'Too many login attempts for this account, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
        return req.body.email || 'unknown_user'; // Use email/username as key
    }
});
