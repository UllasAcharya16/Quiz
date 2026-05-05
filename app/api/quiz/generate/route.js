import connectDB from '@/lib/mongodb';
import Quiz from '@/models/Quiz';
import Question from '@/models/Question';
import { generateMathQuestion } from '@/lib/mathGenerator';

import QRCode from 'qrcode';

export async function POST(req) {
  try {
    await connectDB();
    
    const body = await req.json();
    const { numberOfQuestions = 5, difficulty = 'medium' } = body;

    // 1. Fetch existing questions from DB
    let questions = await Question.find({ difficulty }).limit(numberOfQuestions);
    
    // 2. If not enough questions, generate math questions to fill the gap
    const questionsNeeded = numberOfQuestions - questions.length;
    
    if (questionsNeeded > 0) {
      for (let i = 0; i < questionsNeeded; i++) {
        const mathQ = generateMathQuestion(difficulty);
        questions.push(mathQ);
      }
    }

    // 3. Generate a unique quiz code
    let code;
    let codeExists = true;
    while (codeExists) {
      const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
      code = `QUIZ-${randomPart}`;
      const existing = await Quiz.findOne({ code });
      if (!existing) codeExists = false;
    }

    // 4. Create and Save the Quiz
    const newQuiz = await Quiz.create({
      code,
      questions: questions.map(q => ({
        question: q.question,
        options: q.options,
        answer: q.answer
      })),
      difficulty,
    });

    // 5. Generate QR Code
    const protocol = req.headers.get('x-forwarded-proto') || 'http';
    const host = req.headers.get('host');
    const origin = process.env.NEXT_PUBLIC_BASE_URL || `${protocol}://${host}`;
    
    const quizUrl = `${origin}/quiz/${code}`;
    const qrCodeImage = await QRCode.toDataURL(quizUrl);

    return Response.json({ 
      success: true, 
      message: 'Quiz generated successfully!',
      quizCode: newQuiz.code,
      qrCode: qrCodeImage,
      totalQuestions: questions.length
    }, { status: 201 });

  } catch (error) {
    console.error('Error generating quiz:', error);
    return Response.json({ 
      success: false, 
      message: 'Failed to generate quiz', 
      error: error.message 
    }, { status: 500 });
  }
}
