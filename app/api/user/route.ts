import { NextRequest, NextResponse } from 'next/server';

// GET user data
export async function GET(request: NextRequest) {
  // In a real app, this would fetch from a database
  // For now, we rely on client-side state
  return NextResponse.json({
    message: 'User data is managed client-side with Zustand persistence',
  });
}

// POST to update user data
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, data } = body;

    // In a real app, this would update the database
    // For now, we acknowledge the action
    switch (action) {
      case 'addPoints':
        return NextResponse.json({
          success: true,
          message: `Added ${data.points} points`,
        });
      case 'updateStreak':
        return NextResponse.json({
          success: true,
          message: 'Streak updated',
        });
      case 'addBadge':
        return NextResponse.json({
          success: true,
          message: `Badge "${data.badgeName}" added`,
        });
      default:
        return NextResponse.json({
          success: true,
          message: 'Action processed',
        });
    }
  } catch (error) {
    console.error('User API error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
