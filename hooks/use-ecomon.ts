'use client';

import { useEcoMonStore } from '@/stores/ecomon-store';
import { useUserStore } from '@/stores/user-store';
import { EVOLUTION_PATHS } from '@/types/ecomon';
import { calculateEvolutionProgress } from '@/lib/evolution-calculator';

export function useEcoMon() {
  const {
    ecomon,
    isHatched,
    hatchEcoMon,
    updateAffection,
    setMood,
    updateStats,
    evolve,
    updateLastInteraction,
  } = useEcoMonStore();

  const { user } = useUserStore();

  const evolutionPath = ecomon
    ? EVOLUTION_PATHS.find((p) => p.type === ecomon.type)
    : null;

  const currentStageInfo = evolutionPath?.stages.find(
    (s) => s.stage === ecomon?.stage
  );

  const evolutionProgress = ecomon && user
    ? calculateEvolutionProgress(
        ecomon,
        user.points,
        user.stats.currentStreak,
        user.stats.proofsSubmitted
      )
    : null;

  const canEvolve = evolutionProgress?.canEvolve || false;

  const interactWithEcoMon = () => {
    updateAffection(5);
    updateLastInteraction();
  };

  const completeActivity = (activityType: 'chat' | 'quiz' | 'proof' | 'quest') => {
    const affectionBonus = {
      chat: 5,
      quiz: 10,
      proof: 15,
      quest: 20,
    };
    updateAffection(affectionBonus[activityType]);
    updateLastInteraction();
  };

  return {
    ecomon,
    isHatched,
    evolutionPath,
    currentStageInfo,
    evolutionProgress,
    canEvolve,
    hatchEcoMon,
    updateAffection,
    setMood,
    updateStats,
    evolve,
    interactWithEcoMon,
    completeActivity,
  };
}
