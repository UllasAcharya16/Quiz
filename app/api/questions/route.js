import connectDB from '@/lib/mongodb';
import Question from '@/models/Question';

export async function POST(req) {
  try {
    await connectDB();
    
    const body = await req.json();
    const { question, options, answer, difficulty } = body;

    // Basic validation
    if (!question || !options || !answer || !difficulty) {
      return Response.json({ 
        success: false, 
        message: 'Missing required fields: question, options, answer, and difficulty are all required.' 
      }, { status: 400 });
    }

    if (!Array.isArray(options) || options.length !== 4) {
      return Response.json({ 
        success: false, 
        message: 'Options must be an array of exactly 4 strings.' 
      }, { status: 400 });
    }

    // Create new question
    const newQuestion = await Question.create({
      question,
      options,
      answer,
      difficulty,
    });

    return Response.json({ 
      success: true, 
      message: 'Question created successfully!',
      data: newQuestion 
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating question:', error);
    
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return Response.json({ success: false, message: messages.join(', ') }, { status: 400 });
    }

    return Response.json({ 
      success: false, 
      message: 'Internal Server Error', 
      error: error.message 
    }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const questions = await Question.find({}).sort({ createdAt: -1 });
    return Response.json({ success: true, data: questions });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}
