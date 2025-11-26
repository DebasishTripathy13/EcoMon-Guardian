import { NextRequest, NextResponse } from 'next/server';
import { POINTS_PER_QUIZ_QUESTION } from '@/lib/constants';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { answers, questions, userId } = body;

    if (!answers || !questions) {
      return NextResponse.json(
        { error: 'Answers and questions are required' },
        { status: 400 }
      );
    }

    // Calculate score
    let correctCount = 0;
    const results = questions.map((question: { correctIndex: number }, index: number) => {
      const isCorrect = answers[index] === question.correctIndex;
      if (isCorrect) correctCount++;
      return {
        questionIndex: index,
        selectedAnswer: answers[index],
        correctAnswer: question.correctIndex,
        isCorrect,
      };
    });

    const score = correctCount * POINTS_PER_QUIZ_QUESTION;
    const totalQuestions = questions.length;

    return NextResponse.json({
      success: true,
      results,
      score,
      correctCount,
      totalQuestions,
      pointsEarned: score,
    });
  } catch (error) {
    console.error('Quiz submission error:', error);
    return NextResponse.json(
      { error: 'Failed to submit quiz' },
      { status: 500 }
    );
  }
}
