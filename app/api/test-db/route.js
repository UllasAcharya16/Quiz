import connectDB from '@/lib/mongodb';
import User from '@/models/User';

export async function GET() {
  try {
    await connectDB();
    
    // We can try to fetch a user or just return success
    // Since the database might be empty, we just check if connection is active
    return Response.json({ 
      success: true, 
      message: 'MongoDB Connected successfully!',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Database connection error:', error);
    return Response.json({ 
      success: false, 
      message: 'Database connection failed', 
      error: error.message 
    }, { status: 500 });
  }
}
