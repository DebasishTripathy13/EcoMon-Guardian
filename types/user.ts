export interface UserBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface UserStats {
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  proofsSubmitted: number;
  quizzesCompleted: number;
  questsCompleted: number;
  rank: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  level: number;
  experience: number;
  points: number;
  stats: UserStats;
  badges: UserBadge[];
  ecoMonId: string;
  createdAt: Date;
  lastActive: Date;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  avatarUrl?: string;
  points: number;
  level: number;
  ecoMonType: string;
  ecoMonStage: number;
}
