import { GoogleGenerativeAI } from '@google/generative-ai';
import type { QuizQuestion } from '@/types/quiz';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export async function generateQuizQuestions(count: number = 5): Promise<QuizQuestion[]> {
  const prompt = `Generate ${count} multiple-choice quiz questions about environmental sustainability, eco-friendly practices, and climate awareness.

Topics can include:
- Recycling and waste management
- Renewable energy
- Water conservation
- Biodiversity and ecosystems
- Carbon footprint reduction
- Sustainable living practices
- Climate change facts
- Green transportation

For each question, provide:
- A clear, educational question
- 4 answer options (A, B, C, D)
- The correct answer index (0-3)
- A brief educational explanation

Respond ONLY with a valid JSON array in this exact format:
[
  {
    "id": "q1",
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 0,
    "explanation": "Brief explanation of why this is correct",
    "category": "recycling"
  }
]

Generate exactly ${count} questions. Make them educational but engaging.`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text();
  
  try {
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const questions = JSON.parse(jsonMatch[0]);
      return questions.map((q: QuizQuestion, index: number) => ({
        ...q,
        id: `q${index + 1}_${Date.now()}`,
      }));
    }
  } catch (error) {
    console.error('Failed to parse quiz questions:', error);
  }

  // Fallback questions if generation fails
  return getDefaultQuestions(count);
}

function getDefaultQuestions(count: number): QuizQuestion[] {
  const defaultQuestions: QuizQuestion[] = [
    {
      id: 'default_1',
      question: 'What percentage of the Earth\'s water is fresh water that we can use?',
      options: ['1%', '3%', '10%', '25%'],
      correctIndex: 0,
      explanation: 'Only about 1% of Earth\'s water is accessible fresh water. Most fresh water is locked in glaciers and ice caps.',
      category: 'water',
    },
    {
      id: 'default_2',
      question: 'Which of these items takes the longest to decompose in a landfill?',
      options: ['Newspaper', 'Plastic bottle', 'Apple core', 'Cotton cloth'],
      correctIndex: 1,
      explanation: 'Plastic bottles can take up to 450 years to decompose, making recycling crucial!',
      category: 'recycling',
    },
    {
      id: 'default_3',
      question: 'What is the most effective way to reduce your carbon footprint?',
      options: ['Using LED bulbs', 'Taking shorter showers', 'Eating less meat', 'Recycling paper'],
      correctIndex: 2,
      explanation: 'Reducing meat consumption, especially beef, significantly lowers your carbon footprint due to methane emissions from livestock.',
      category: 'climate',
    },
    {
      id: 'default_4',
      question: 'How many trees are cut down each year globally?',
      options: ['1 million', '15 billion', '15 million', '150 billion'],
      correctIndex: 1,
      explanation: 'Approximately 15 billion trees are cut down each year. Planting trees and reducing paper waste helps combat deforestation.',
      category: 'nature',
    },
    {
      id: 'default_5',
      question: 'Which renewable energy source currently generates the most electricity worldwide?',
      options: ['Solar power', 'Wind power', 'Hydroelectric power', 'Geothermal power'],
      correctIndex: 2,
      explanation: 'Hydroelectric power is still the largest source of renewable electricity, though solar and wind are growing rapidly.',
      category: 'energy',
    },
  ];

  return defaultQuestions.slice(0, count);
}

export function calculateQuizScore(answers: number[], questions: QuizQuestion[]): {
  score: number;
  correctCount: number;
  totalQuestions: number;
} {
  let correctCount = 0;
  
  for (let i = 0; i < questions.length; i++) {
    if (answers[i] === questions[i].correctIndex) {
      correctCount++;
    }
  }

  return {
    score: correctCount * 20, // 20 points per correct answer
    correctCount,
    totalQuestions: questions.length,
  };
}
