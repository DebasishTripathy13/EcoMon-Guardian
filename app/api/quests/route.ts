import { NextRequest, NextResponse } from 'next/server';
import type { Quest } from '@/types/quest';

// Generate daily quests
function generateDailyQuests(): Quest[] {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);

  return [
    {
      id: `quest-${Date.now()}-1`,
      title: 'Morning Green Walk',
      description: 'Take a 15-minute walk instead of driving short distances',
      category: 'transport',
      difficulty: 'easy',
      points: 30,
      experienceReward: 15,
      affectionReward: 5,
      deadline: endOfDay,
      requiresProof: false,
      status: 'active',
      progress: 0,
      targetProgress: 1,
      createdAt: now,
    },
    {
      id: `quest-${Date.now()}-2`,
      title: 'Recycle Champion',
      description: 'Properly sort and recycle at least 5 items today',
      category: 'recycling',
      difficulty: 'easy',
      points: 40,
      experienceReward: 20,
      affectionReward: 5,
      deadline: endOfDay,
      requiresProof: true,
      status: 'active',
      progress: 0,
      targetProgress: 5,
      createdAt: now,
    },
    {
      id: `quest-${Date.now()}-3`,
      title: 'Energy Saver',
      description: 'Turn off all unnecessary lights and unplug devices when not in use',
      category: 'energy',
      difficulty: 'medium',
      points: 50,
      experienceReward: 25,
      affectionReward: 10,
      deadline: endOfDay,
      requiresProof: false,
      status: 'active',
      progress: 0,
      targetProgress: 1,
      createdAt: now,
    },
    {
      id: `quest-${Date.now()}-4`,
      title: 'Water Wisdom',
      description: 'Take a shorter shower (under 5 minutes) or collect rainwater',
      category: 'water',
      difficulty: 'medium',
      points: 45,
      experienceReward: 22,
      affectionReward: 8,
      deadline: endOfDay,
      requiresProof: true,
      status: 'active',
      progress: 0,
      targetProgress: 1,
      createdAt: now,
    },
    {
      id: `quest-${Date.now()}-5`,
      title: 'Nature Friend',
      description: 'Spend time caring for plants or spend 30 minutes in nature',
      category: 'nature',
      difficulty: 'easy',
      points: 35,
      experienceReward: 18,
      affectionReward: 10,
      deadline: endOfDay,
      requiresProof: true,
      status: 'active',
      progress: 0,
      targetProgress: 1,
      createdAt: now,
    },
  ];
}

// GET quests
export async function GET() {
  const quests = generateDailyQuests();
  return NextResponse.json({ quests });
}

// POST to complete a quest
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { questId, action } = body;

    if (!questId) {
      return NextResponse.json(
        { error: 'Quest ID is required' },
        { status: 400 }
      );
    }

    switch (action) {
      case 'complete':
        return NextResponse.json({
          success: true,
          message: 'Quest completed!',
        });
      case 'updateProgress':
        return NextResponse.json({
          success: true,
          message: 'Progress updated',
        });
      default:
        return NextResponse.json({
          success: true,
          message: 'Action processed',
        });
    }
  } catch (error) {
    console.error('Quest API error:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
