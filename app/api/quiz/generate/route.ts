import { NextRequest, NextResponse } from 'next/server';
import { generateQuizQuestions } from '@/lib/quiz-generator';

export async function GET(request: NextRequest) {
  try {
    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      // Return default questions if no API key
      const defaultQuestions = [
        {
          id: 'q1',
          question: "What percentage of the Earth's water is fresh water that we can use?",
          options: ['1%', '3%', '10%', '25%'],
          correctIndex: 0,
          explanation: "Only about 1% of Earth's water is accessible fresh water. Most fresh water is locked in glaciers and ice caps.",
          category: 'water',
        },
        {
          id: 'q2',
          question: 'Which of these items takes the longest to decompose in a landfill?',
          options: ['Newspaper', 'Plastic bottle', 'Apple core', 'Cotton cloth'],
          correctIndex: 1,
          explanation: 'Plastic bottles can take up to 450 years to decompose, making recycling crucial!',
          category: 'recycling',
        },
        {
          id: 'q3',
          question: 'What is the most effective way to reduce your carbon footprint?',
          options: ['Using LED bulbs', 'Taking shorter showers', 'Eating less meat', 'Recycling paper'],
          correctIndex: 2,
          explanation: 'Reducing meat consumption, especially beef, significantly lowers your carbon footprint due to methane emissions from livestock.',
          category: 'climate',
        },
        {
          id: 'q4',
          question: 'How many trees are cut down each year globally?',
          options: ['1 million', '15 billion', '15 million', '150 billion'],
          correctIndex: 1,
          explanation: 'Approximately 15 billion trees are cut down each year. Planting trees and reducing paper waste helps combat deforestation.',
          category: 'nature',
        },
        {
          id: 'q5',
          question: 'Which renewable energy source currently generates the most electricity worldwide?',
          options: ['Solar power', 'Wind power', 'Hydroelectric power', 'Geothermal power'],
          correctIndex: 2,
          explanation: 'Hydroelectric power is still the largest source of renewable electricity, though solar and wind are growing rapidly.',
          category: 'energy',
        },
      ];

      return NextResponse.json({ questions: defaultQuestions });
    }

    const questions = await generateQuizQuestions(5);
    return NextResponse.json({ questions });
  } catch (error) {
    console.error('Quiz generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate quiz' },
      { status: 500 }
    );
  }
}
