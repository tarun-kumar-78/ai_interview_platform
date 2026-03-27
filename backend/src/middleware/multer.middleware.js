import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import cloudinary from "../lib/cloudinary.js";

// const storage = new CloudinaryStorage({
//     cloudinary,
//     folders: "resume",
//     allowedFormats: ['pdf']
// });

const storage = multer.memoryStorage()

export const upload = multer({
    storage,
    limits: { fieldSize: 5 * 1024 * 1024 }
})