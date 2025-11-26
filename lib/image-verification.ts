export interface VerificationResult {
  verified: boolean;
  confidence: number;
  detectedAction: string;
  feedback: string;
  pointsAwarded: number;
}

const POINTS_BY_CONFIDENCE: Record<string, number> = {
  high: 50,    // 80-100% confidence
  medium: 30,  // 60-79% confidence
  low: 10,     // 40-59% confidence
  none: 0,     // Below 40%
};

export function calculatePointsFromVerification(
  verified: boolean,
  confidence: number
): number {
  if (!verified) return 0;
  
  if (confidence >= 80) return POINTS_BY_CONFIDENCE.high;
  if (confidence >= 60) return POINTS_BY_CONFIDENCE.medium;
  if (confidence >= 40) return POINTS_BY_CONFIDENCE.low;
  return POINTS_BY_CONFIDENCE.none;
}

export function getVerificationMessage(verified: boolean, confidence: number): string {
  if (!verified) {
    return "We couldn't verify this image as an eco-action. Please try again with a clearer photo!";
  }
  
  if (confidence >= 80) {
    return "🌟 Excellent! Your eco-action has been verified with high confidence!";
  }
  if (confidence >= 60) {
    return "✨ Great job! Your eco-action has been verified!";
  }
  if (confidence >= 40) {
    return "👍 Your action has been partially verified. Keep up the good work!";
  }
  
  return "We've recorded your action, but please try to capture clearer photos next time!";
}

export function getActionCategoryFromImage(detectedAction: string): string {
  const actionLower = detectedAction.toLowerCase();
  
  if (actionLower.includes('recycl') || actionLower.includes('bin') || actionLower.includes('sort')) {
    return 'recycling';
  }
  if (actionLower.includes('plant') || actionLower.includes('tree') || actionLower.includes('garden')) {
    return 'planting';
  }
  if (actionLower.includes('clean') || actionLower.includes('litter') || actionLower.includes('trash')) {
    return 'cleanup';
  }
  if (actionLower.includes('bike') || actionLower.includes('walk') || actionLower.includes('bus') || actionLower.includes('train')) {
    return 'transport';
  }
  if (actionLower.includes('solar') || actionLower.includes('led') || actionLower.includes('energy')) {
    return 'energy';
  }
  if (actionLower.includes('water') || actionLower.includes('rain') || actionLower.includes('conserv')) {
    return 'water';
  }
  
  return 'other';
}
