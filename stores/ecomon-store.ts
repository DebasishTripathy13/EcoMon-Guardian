'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { EcoMon, EcoMonType, EvolutionStage, MoodType, EcoMonStats } from '@/types/ecomon';

interface EcoMonState {
  ecomon: EcoMon | null;
  isHatched: boolean;
  
  // Actions
  hatchEcoMon: (name: string, type: EcoMonType) => void;
  updateAffection: (amount: number) => void;
  setMood: (mood: MoodType) => void;
  updateStats: (stats: Partial<EcoMonStats>) => void;
  evolve: () => void;
  updateLastInteraction: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

const initialStats: EcoMonStats = {
  vitality: 50,
  wisdom: 50,
  nature: 50,
  energy: 50,
};

export const useEcoMonStore = create<EcoMonState>()(
  persist(
    (set, get) => ({
      ecomon: null,
      isHatched: false,

      hatchEcoMon: (name: string, type: EcoMonType) => {
        set({
          ecomon: {
            id: generateId(),
            name,
            type,
            stage: 1,
            affection: 50,
            mood: 'happy',
            stats: initialStats,
            createdAt: new Date(),
            lastInteraction: new Date(),
          },
          isHatched: true,
        });
      },

      updateAffection: (amount: number) => {
        const { ecomon } = get();
        if (!ecomon) return;
        
        const newAffection = Math.min(100, Math.max(0, ecomon.affection + amount));
        let newMood: MoodType = ecomon.mood;
        
        if (newAffection >= 80) newMood = 'happy';
        else if (newAffection >= 50) newMood = 'neutral';
        else if (newAffection >= 20) newMood = 'sad';
        else newMood = 'sad';
        
        set({
          ecomon: {
            ...ecomon,
            affection: newAffection,
            mood: newMood,
            lastInteraction: new Date(),
          },
        });
      },

      setMood: (mood: MoodType) => {
        const { ecomon } = get();
        if (!ecomon) return;
        
        set({
          ecomon: {
            ...ecomon,
            mood,
          },
        });
      },

      updateStats: (stats: Partial<EcoMonStats>) => {
        const { ecomon } = get();
        if (!ecomon) return;
        
        set({
          ecomon: {
            ...ecomon,
            stats: {
              ...ecomon.stats,
              ...stats,
            },
          },
        });
      },

      evolve: () => {
        const { ecomon } = get();
        if (!ecomon || ecomon.stage >= 3) return;
        
        set({
          ecomon: {
            ...ecomon,
            stage: (ecomon.stage + 1) as EvolutionStage,
            affection: 100,
            mood: 'excited',
          },
        });
      },

      updateLastInteraction: () => {
        const { ecomon } = get();
        if (!ecomon) return;
        
        set({
          ecomon: {
            ...ecomon,
            lastInteraction: new Date(),
          },
        });
      },
    }),
    {
      name: 'ecomon-store',
    }
  )
);
