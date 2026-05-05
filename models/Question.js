import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Please provide the question text'],
    trim: true,
  },
  options: {
    type: [String],
    required: [true, 'Please provide 4 options'],
    validate: {
      validator: function(v) {
        return v.length === 4;
      },
      message: 'A question must have exactly 4 options',
    },
  },
  answer: {
    type: String,
    required: [true, 'Please provide the correct answer'],
    trim: true,
  },
  difficulty: {
    type: String,
    enum: {
      values: ['easy', 'medium', 'hard'],
      message: '{VALUE} is not a valid difficulty',
    },
    default: 'medium',
  },
}, {
  timestamps: true,
});

export default mongoose.models.Question || mongoose.model('Question', QuestionSchema);
