import { NextRequest, NextResponse } from 'next/server';
import { generateChatResponse } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, ecoMonType, conversationHistory } = body;

    if (!message || !ecoMonType) {
      return NextResponse.json(
        { error: 'Message and EcoMon type are required' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      // Return a mock response if no API key
      const mockResponses: Record<string, string[]> = {
        plant: [
          "🌱 Great question! Plants are amazing at cleaning the air. Did you know one tree can absorb about 48 pounds of CO2 per year?",
          "🌿 I love that you're interested in nature! Every small action helps our planet bloom!",
          "🌳 Remember to water your plants today! They're working hard to keep our air clean.",
        ],
        water: [
          "💧 Water is precious! A 5-minute shower saves up to 30 gallons compared to a bath.",
          "🌊 Did you know that only 1% of Earth's water is accessible freshwater? Let's protect it!",
          "🐋 The ocean absorbs about 30% of CO2 produced by humans. We must keep it healthy!",
        ],
        tech: [
          "⚡ Energy-saving tip: Unplugging devices when not in use can save up to 10% on your energy bill!",
          "🔋 Renewable energy is the future! Solar and wind are getting more efficient every year.",
          "🤖 Smart home devices can help reduce energy consumption by 30%!",
        ],
      };

      const responses = mockResponses[ecoMonType] || mockResponses.plant;
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      return NextResponse.json({ response: randomResponse });
    }

    const response = await generateChatResponse(
      message,
      ecoMonType,
      conversationHistory || []
    );

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate response', response: "I'm having a moment. Let's try again! 💚" },
      { status: 500 }
    );
  }
}
