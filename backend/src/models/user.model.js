import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, select: false },
    username: { type: String, unique: true },
    credits: { type: Number, default: 100 }
}, { timestamp: true })

export const User = mongoose.model("User", userSchema);