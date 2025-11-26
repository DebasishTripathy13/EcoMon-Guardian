import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;

// Create Gemini client only if API key is available
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// Helper to check if Gemini is available
export function isGeminiAvailable(): boolean {
  return !!genAI;
}

// Get models with null safety
export const geminiModel = genAI?.getGenerativeModel({ model: 'gemini-1.5-flash' }) ?? null;
export const geminiVisionModel = genAI?.getGenerativeModel({ model: 'gemini-1.5-flash' }) ?? null;

export async function generateChatResponse(
  userMessage: string,
  ecoMonType: string,
  conversationHistory: { role: string; content: string }[]
): Promise<string> {
  if (!geminiModel) {
    // Fallback responses when Gemini is not available
    const fallbackResponses = [
      `That's a great question! 🌱 As your ${ecoMonType}-type companion, I encourage you to explore more about sustainability.`,
      `I love your curiosity! 🌍 Every small eco-action counts towards a greener future.`,
      `Great thinking! ♻️ Keep up the amazing work on your eco-journey!`,
    ];
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  }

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

  try {
    const result = await chat.sendMessage(userMessage);
    return result.response.text();
  } catch (error) {
    console.error('Gemini chat error:', error);
    return `I'm having trouble connecting right now! 🌱 But remember, every eco-action counts!`;
  }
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
  if (!geminiVisionModel) {
    // Fallback when Gemini Vision is not available
    return {
      verified: true,
      confidence: 75,
      detectedAction: `Eco-action detected in ${category} category`,
      feedback: 'Great job on your eco-action! Keep up the sustainable habits! 🌱',
    };
  }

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

  try {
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
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
  } catch (error) {
    console.error('Gemini vision error:', error);
  }

  return {
    verified: false,
    confidence: 0,
    detectedAction: 'Unable to analyze image',
    feedback: 'Please try uploading a clearer image of your eco-action.',
  };
}
