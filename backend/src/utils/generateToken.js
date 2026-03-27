import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config/env.js'

export const generateToken = (username) => {
    return jwt.sign({ username }, JWT_SECRET, { expiresIn: "1h" });
}