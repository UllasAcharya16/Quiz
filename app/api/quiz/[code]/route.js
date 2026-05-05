import connectDB from '@/lib/mongodb';
import Quiz from '@/models/Quiz';

export async function GET(req, { params }) {
  try {
    await connectDB();
    
    // params is an async object in Next.js 15+
    const { code } = await params;

    if (!code) {
      return Response.json({ success: false, message: 'Quiz code is required' }, { status: 400 });
    }

    const quiz = await Quiz.findOne({ code });

    if (!quiz) {
      return Response.json({ 
        success: false, 
        message: 'Quiz not found. Please check the code and try again.' 
      }, { status: 404 });
    }

    return Response.json({ 
      success: true, 
      data: quiz 
    });

  } catch (error) {
    console.error('Error fetching quiz:', error);
    return Response.json({ 
      success: false, 
      message: 'Internal Server Error', 
      error: error.message 
    }, { status: 500 });
  }
}
