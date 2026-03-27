import { User } from "../models/user.model.js";
import { registerUserService, loginService } from "../services/registerUser.service.js";
import { generateToken } from "../utils/generateToken.js";


export const registerController = async (req, res) => {
    const { name, email, username, password } = req.body;
    try {
        if (!name || !email || !username || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }
        const user = await User.findOne({ email });
        if (user)
            return res.status(400).json({ success: false, "message": "Email already registered" });
        const createdUser = await registerUserService({ name, email, username, password });
        return res.status(201).json({ success: true, message: "Registered Successfully", user: createdUser });
    } catch {
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

export const loginController = async (req, res) => {
    const { username, password } = req.body;
    try {
        if (!username || !password)
            return res.status(400).json({ success: false, message: "All fields are required" });
        const user = await loginService({ username, password });
        let token = generateToken(user.username);
        return res.status(200).json({ success: true, message: "Login successfully", user: user, token: token });
    } catch (err) {
        return res.status(401).json({ success: false, message: err.message || "Internal Server Error" });
    }
}