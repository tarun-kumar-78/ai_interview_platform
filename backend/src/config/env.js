import dotenv from 'dotenv'
dotenv.config()

export const { PORT, MONGO_DB_URI, JWT_SECRET, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, GEMINI_API_KEY } = process.env