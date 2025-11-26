'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Quest, QuestStatus } from '@/types/quest';

interface QuestState {
  quests: Quest[];
  dailyQuestsLastRefresh: string | null;
  
  // Actions
  setQuests: (quests: Quest[]) => void;
  addQuest: (quest: Quest) => void;
  updateQuestProgress: (questId: string, progress: number) => void;
  completeQuest: (questId: string) => void;
  expireQuest: (questId: string) => void;
  refreshDailyQuests: () => void;
  getActiveQuests: () => Quest[];
  getCompletedQuests: () => Quest[];
}

const generateId = () => Math.random().toString(36).substring(2, 15);

const generateDailyQuests = (): Quest[] => {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);

  return [
    {
      id: generateId(),
      title: 'Morning Green Walk',
      description: 'Take a 15-minute walk instead of driving short distances',
      category: 'transport',
      difficulty: 'easy',
      points: 30,
      experienceReward: 15,
      affectionReward: 5,
      deadline: endOfDay,
      requiresProof: false,
      status: 'active',
      progress: 0,
      targetProgress: 1,
      createdAt: now,
    },
    {
      id: generateId(),
      title: 'Recycle Champion',
      description: 'Properly sort and recycle at least 5 items today',
      category: 'recycling',
      difficulty: 'easy',
      points: 40,
      experienceReward: 20,
      affectionReward: 5,
      deadline: endOfDay,
      requiresProof: true,
      status: 'active',
      progress: 0,
      targetProgress: 5,
      createdAt: now,
    },
    {
      id: generateId(),
      title: 'Energy Saver',
      description: 'Turn off all unnecessary lights and unplug devices when not in use',
      category: 'energy',
      difficulty: 'medium',
      points: 50,
      experienceReward: 25,
      affectionReward: 10,
      deadline: endOfDay,
      requiresProof: false,
      status: 'active',
      progress: 0,
      targetProgress: 1,
      createdAt: now,
    },
    {
      id: generateId(),
      title: 'Water Wisdom',
      description: 'Take a shorter shower (under 5 minutes) or collect rainwater',
      category: 'water',
      difficulty: 'medium',
      points: 45,
      experienceReward: 22,
      affectionReward: 8,
      deadline: endOfDay,
      requiresProof: true,
      status: 'active',
      progress: 0,
      targetProgress: 1,
      createdAt: now,
    },
    {
      id: generateId(),
      title: 'Nature Friend',
      description: 'Spend time caring for plants or spend 30 minutes in nature',
      category: 'nature',
      difficulty: 'easy',
      points: 35,
      experienceReward: 18,
      affectionReward: 10,
      deadline: endOfDay,
      requiresProof: true,
      status: 'active',
      progress: 0,
      targetProgress: 1,
      createdAt: now,
    },
  ];
};

export const useQuestStore = create<QuestState>()(
  persist(
    (set, get) => ({
      quests: [],
      dailyQuestsLastRefresh: null,

      setQuests: (quests: Quest[]) => {
        set({ quests });
      },

      addQuest: (quest: Quest) => {
        const { quests } = get();
        set({ quests: [...quests, quest] });
      },

      updateQuestProgress: (questId: string, progress: number) => {
        const { quests } = get();
        set({
          quests: quests.map((q) =>
            q.id === questId
              ? {
                  ...q,
                  progress,
                  status: progress >= q.targetProgress ? 'completed' : q.status,
                  completedAt: progress >= q.targetProgress ? new Date() : undefined,
                }
              : q
          ),
        });
      },

      completeQuest: (questId: string) => {
        const { quests } = get();
        set({
          quests: quests.map((q) =>
            q.id === questId
              ? { ...q, status: 'completed' as QuestStatus, progress: q.targetProgress, completedAt: new Date() }
              : q
          ),
        });
      },

      expireQuest: (questId: string) => {
        const { quests } = get();
        set({
          quests: quests.map((q) =>
            q.id === questId ? { ...q, status: 'expired' as QuestStatus } : q
          ),
        });
      },

      refreshDailyQuests: () => {
        const today = new Date().toISOString().split('T')[0];
        const { dailyQuestsLastRefresh, quests } = get();
        
        if (dailyQuestsLastRefresh === today) return;
        
        // Keep completed quests, replace active/expired with new daily quests
        const completedQuests = quests.filter((q) => q.status === 'completed');
        const newDailyQuests = generateDailyQuests();
        
        set({
          quests: [...completedQuests, ...newDailyQuests],
          dailyQuestsLastRefresh: today,
        });
      },

      getActiveQuests: () => {
        return get().quests.filter((q) => q.status === 'active');
      },

      getCompletedQuests: () => {
        return get().quests.filter((q) => q.status === 'completed');
      },
    }),
    {
      name: 'ecomon-quest-store',
    }
  )
);
