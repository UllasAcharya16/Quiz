import mongoose from 'mongoose';

// Sub-schema for questions within a quiz
const QuizQuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },
  options: {
    type: [String],
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
});

const QuizSchema = new mongoose.Schema({
  code: {
    type: String,
    required: [true, 'Please provide a unique quiz code'],
    unique: true,
    trim: true,
  },
  questions: [QuizQuestionSchema],
  difficulty: {
    type: String,
    required: true,
  },
}, {
  timestamps: true, // This automatically handles createdAt and updatedAt
});

export default mongoose.models.Quiz || mongoose.model('Quiz', QuizSchema);
