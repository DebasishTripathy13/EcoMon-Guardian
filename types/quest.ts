export type QuestCategory = 'recycling' | 'energy' | 'transport' | 'nature' | 'water' | 'community';

export type QuestDifficulty = 'easy' | 'medium' | 'hard';

export type QuestStatus = 'active' | 'completed' | 'expired';

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  points: number;
  experienceReward: number;
  affectionReward: number;
  deadline?: Date;
  requiresProof: boolean;
  status: QuestStatus;
  progress: number;
  targetProgress: number;
  createdAt: Date;
  completedAt?: Date;
}

export interface DailyQuestSet {
  date: string;
  quests: Quest[];
  bonusQuest?: Quest;
}

export const QUEST_CATEGORIES: { id: QuestCategory; name: string; icon: string; color: string }[] = [
  { id: 'recycling', name: 'Recycling', icon: '♻️', color: '#10B981' },
  { id: 'energy', name: 'Energy Saving', icon: '💡', color: '#F59E0B' },
  { id: 'transport', name: 'Green Transport', icon: '🚲', color: '#3B82F6' },
  { id: 'nature', name: 'Nature Care', icon: '🌳', color: '#22C55E' },
  { id: 'water', name: 'Water Conservation', icon: '💧', color: '#06B6D4' },
  { id: 'community', name: 'Community', icon: '🤝', color: '#8B5CF6' },
];
