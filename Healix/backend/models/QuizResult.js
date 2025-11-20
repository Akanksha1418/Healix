import mongoose from "mongoose";

const quizResultSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    score: { type: Number, required: true },
    status: { type: String, enum: ["Low", "Moderate", "High"], required: true },
    answers: { type: Object, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model("QuizResult", quizResultSchema);
