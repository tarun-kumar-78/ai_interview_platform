import PdfParse from 'pdf-parse-new'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { GEMINI_API_KEY } from '../config/env.js';

export const analyzeResumeController = async (req, res) => {
    const { file, user } = req
    if (!file) {
        return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const data = await PdfParse(file.buffer);
    console.log(data)

    // const prompt = "Explain the MERN stack in one sentence.";

    // const result = await model.generateContent(prompt);
    // console.log(result.response.text());
}