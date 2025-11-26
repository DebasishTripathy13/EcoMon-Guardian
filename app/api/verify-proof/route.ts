import { NextRequest, NextResponse } from 'next/server';
import { verifyEcoProof } from '@/lib/gemini';
import { calculatePointsFromVerification, getVerificationMessage } from '@/lib/image-verification';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imageBase64, category } = body;

    if (!imageBase64 || !category) {
      return NextResponse.json(
        { error: 'Image and category are required' },
        { status: 400 }
      );
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      // Return a mock verification result
      const mockVerified = Math.random() > 0.2; // 80% success rate for demo
      const mockConfidence = mockVerified ? Math.floor(Math.random() * 30) + 70 : Math.floor(Math.random() * 40);
      const mockPoints = calculatePointsFromVerification(mockVerified, mockConfidence);

      return NextResponse.json({
        verified: mockVerified,
        confidence: mockConfidence,
        detectedAction: mockVerified
          ? `${category} activity detected in the image`
          : 'Unable to clearly identify eco-action',
        feedback: getVerificationMessage(mockVerified, mockConfidence),
        pointsAwarded: mockPoints,
      });
    }

    const result = await verifyEcoProof(imageBase64, category);
    const pointsAwarded = calculatePointsFromVerification(result.verified, result.confidence);

    return NextResponse.json({
      ...result,
      pointsAwarded,
    });
  } catch (error) {
    console.error('Proof verification error:', error);
    return NextResponse.json(
      { error: 'Failed to verify proof' },
      { status: 500 }
    );
  }
}
