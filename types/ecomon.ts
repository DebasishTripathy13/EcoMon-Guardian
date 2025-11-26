export type EcoMonType = 'plant' | 'water' | 'tech';

export type EvolutionStage = 1 | 2 | 3;

export type MoodType = 'happy' | 'neutral' | 'sad' | 'excited' | 'sleepy';

export interface EcoMonStats {
  vitality: number;
  wisdom: number;
  nature: number;
  energy: number;
}

export interface EvolutionRequirements {
  points: number;
  streakDays: number;
  proofsSubmitted: number;
}

export interface EcoMon {
  id: string;
  name: string;
  type: EcoMonType;
  stage: EvolutionStage;
  affection: number;
  mood: MoodType;
  stats: EcoMonStats;
  createdAt: Date;
  lastInteraction: Date;
}

export interface EvolutionPath {
  type: EcoMonType;
  stages: {
    stage: EvolutionStage;
    name: string;
    emoji: string;
    description: string;
    requirements: EvolutionRequirements | null;
  }[];
}

export const EVOLUTION_PATHS: EvolutionPath[] = [
  {
    type: 'plant',
    stages: [
      { stage: 1, name: 'Sproutling', emoji: '🌱', description: 'A tiny seed of potential', requirements: null },
      { stage: 2, name: 'Florakin', emoji: '🌿', description: 'Growing strong and green', requirements: { points: 500, streakDays: 7, proofsSubmitted: 10 } },
      { stage: 3, name: 'Forest Guardian', emoji: '🌳', description: 'Protector of nature', requirements: { points: 2000, streakDays: 30, proofsSubmitted: 50 } },
    ],
  },
  {
    type: 'water',
    stages: [
      { stage: 1, name: 'Droplet', emoji: '💧', description: 'A precious water drop', requirements: null },
      { stage: 2, name: 'Tidalin', emoji: '🌊', description: 'Flowing with purpose', requirements: { points: 500, streakDays: 7, proofsSubmitted: 10 } },
      { stage: 3, name: 'Ocean Keeper', emoji: '🐋', description: 'Guardian of the seas', requirements: { points: 2000, streakDays: 30, proofsSubmitted: 50 } },
    ],
  },
  {
    type: 'tech',
    stages: [
      { stage: 1, name: 'Sparkbit', emoji: '⚡', description: 'A spark of innovation', requirements: null },
      { stage: 2, name: 'Voltakin', emoji: '🔋', description: 'Powered by clean energy', requirements: { points: 500, streakDays: 7, proofsSubmitted: 10 } },
      { stage: 3, name: 'Urban Sage', emoji: '🤖', description: 'Master of sustainable tech', requirements: { points: 2000, streakDays: 30, proofsSubmitted: 50 } },
    ],
  },
];
