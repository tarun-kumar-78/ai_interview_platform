import mongoose, { model } from 'mongoose'

const interviewSchema = new mongoose.Schema({

    candidateId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    status: ["scheduled", "ongoing", "completed"],
    overallScore: {
        type: Number,
        required: true,
    },
    feedback: {
        technical: String,
        communication: String,
        confidence: Number
    },
    transcript: [
        {
            question: String,
            answer: String,
            score: Number, // Individual answer score
            latency: Number // Time taken to respond
        }
    ]

});

export const Interview = mongoose.model("Interview", interviewSchema);