'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserStats, UserBadge } from '@/types/user';

interface UserState {
  user: User | null;
  isInitialized: boolean;
  
  // Actions
  initializeUser: (ecoMonType: string) => void;
  addPoints: (amount: number) => void;
  addExperience: (amount: number) => void;
  updateStats: (stats: Partial<UserStats>) => void;
  addBadge: (badge: UserBadge) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  updateLastActive: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

const initialStats: UserStats = {
  totalPoints: 0,
  currentStreak: 0,
  longestStreak: 0,
  proofsSubmitted: 0,
  quizzesCompleted: 0,
  questsCompleted: 0,
  rank: 9999,
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isInitialized: false,

      initializeUser: (ecoMonType: string) => {
        const userId = generateId();
        set({
          user: {
            id: userId,
            username: `EcoGuardian_${userId.substring(0, 6)}`,
            email: '',
            level: 1,
            experience: 0,
            points: 0,
            stats: initialStats,
            badges: [],
            ecoMonId: generateId(),
            createdAt: new Date(),
            lastActive: new Date(),
          },
          isInitialized: true,
        });
      },

      addPoints: (amount: number) => {
        const { user } = get();
        if (!user) return;
        
        set({
          user: {
            ...user,
            points: user.points + amount,
            stats: {
              ...user.stats,
              totalPoints: user.stats.totalPoints + amount,
            },
          },
        });
      },

      addExperience: (amount: number) => {
        const { user } = get();
        if (!user) return;
        
        const newExperience = user.experience + amount;
        const newLevel = Math.floor(Math.sqrt(newExperience / 100)) + 1;
        
        set({
          user: {
            ...user,
            experience: newExperience,
            level: newLevel,
          },
        });
      },

      updateStats: (stats: Partial<UserStats>) => {
        const { user } = get();
        if (!user) return;
        
        set({
          user: {
            ...user,
            stats: {
              ...user.stats,
              ...stats,
            },
          },
        });
      },

      addBadge: (badge: UserBadge) => {
        const { user } = get();
        if (!user) return;
        
        set({
          user: {
            ...user,
            badges: [...user.badges, badge],
          },
        });
      },

      incrementStreak: () => {
        const { user } = get();
        if (!user) return;
        
        const newStreak = user.stats.currentStreak + 1;
        set({
          user: {
            ...user,
            stats: {
              ...user.stats,
              currentStreak: newStreak,
              longestStreak: Math.max(user.stats.longestStreak, newStreak),
            },
          },
        });
      },

      resetStreak: () => {
        const { user } = get();
        if (!user) return;
        
        set({
          user: {
            ...user,
            stats: {
              ...user.stats,
              currentStreak: 0,
            },
          },
        });
      },

      updateLastActive: () => {
        const { user } = get();
        if (!user) return;
        
        set({
          user: {
            ...user,
            lastActive: new Date(),
          },
        });
      },
    }),
    {
      name: 'ecomon-user-store',
    }
  )
);
