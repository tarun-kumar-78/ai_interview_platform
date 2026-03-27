import express from 'express';
import { PORT } from './src/config/env.js';
import connectDb from './src/db/db.js';
import authRoutes from '../backend/src/routes/auth.route.js'
import userRoutes from '../backend/src/routes/user.route.js';
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors({
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    origin: "http://localhost:5173",
    allowedHeaders: ["Content-Type", "Authorization"],

}))

// Routes
app.use("/auth/", authRoutes);
app.use("/user", userRoutes)


app.listen(PORT, (error) => {
    if (!error) {
        console.log("Server is running at port", PORT);
        connectDb();
    } else {
        console.log("Failed to run server", error);
    }
});