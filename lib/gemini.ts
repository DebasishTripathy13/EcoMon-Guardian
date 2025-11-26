import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const geminiModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export const geminiVisionModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export async function generateChatResponse(
  userMessage: string,
  ecoMonType: string,
  conversationHistory: { role: string; content: string }[]
): Promise<string> {
  const systemPrompt = `You are an AI-powered EcoMon companion of type ${ecoMonType}. 
Your personality is playful, encouraging, and passionate about environmental sustainability.
You help users learn about eco-friendly practices and motivate them to complete eco-quests.
Keep responses concise (2-3 sentences) but warm and educational.
Include relevant emojis to match your ${ecoMonType} type.
Always end with encouragement or a fun eco-fact.`;

  const chat = geminiModel.startChat({
    history: [
      { role: 'user', parts: [{ text: systemPrompt }] },
      { role: 'model', parts: [{ text: `I understand! I'm ready to be a ${ecoMonType}-type EcoMon companion!` }] },
      ...conversationHistory.map((msg) => ({
        role: msg.role as 'user' | 'model',
        parts: [{ text: msg.content }],
      })),
    ],
  });

  const result = await chat.sendMessage(userMessage);
  return result.response.text();
}

export async function verifyEcoProof(
  imageBase64: string,
  category: string
): Promise<{
  verified: boolean;
  confidence: number;
  detectedAction: string;
  feedback: string;
}> {
  const prompt = `Analyze this image to verify if it shows a genuine eco-friendly action in the category: ${category}.

Categories and what to look for:
- recycling: Sorting waste, recycling bins, recyclable materials being processed
- planting: Planting trees, seeds, gardening activities
- cleanup: Beach/park cleanup, picking up litter, cleaning public spaces
- transport: Biking, walking, using public transit, electric vehicles
- energy: Solar panels, energy-saving devices, LED bulbs
- water: Rainwater harvesting, fixing leaks, water-saving devices

Respond in this exact JSON format:
{
  "verified": true or false,
  "confidence": 0-100,
  "detectedAction": "brief description of what you see",
  "feedback": "encouraging message to the user"
}`;

  const result = await geminiVisionModel.generateContent([
    { text: prompt },
    {
      inlineData: {
        mimeType: 'image/jpeg',
        data: imageBase64,
      },
    },
  ]);

  const responseText = result.response.text();
  try {
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch {
    // Fallback response if JSON parsing fails
  }

  return {
    verified: false,
    confidence: 0,
    detectedAction: 'Unable to analyze image',
    feedback: 'Please try uploading a clearer image of your eco-action.',
  };
}
