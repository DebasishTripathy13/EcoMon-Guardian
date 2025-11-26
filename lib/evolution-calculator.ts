import type { EcoMon, EvolutionStage, EvolutionRequirements } from '@/types/ecomon';
import { EVOLUTION_PATHS } from '@/types/ecomon';

export interface EvolutionProgress {
  currentStage: EvolutionStage;
  nextStage: EvolutionStage | null;
  requirements: EvolutionRequirements | null;
  progress: {
    points: { current: number; required: number; percentage: number };
    streak: { current: number; required: number; percentage: number };
    proofs: { current: number; required: number; percentage: number };
  } | null;
  canEvolve: boolean;
}

export function calculateEvolutionProgress(
  ecomon: EcoMon,
  userPoints: number,
  currentStreak: number,
  proofsSubmitted: number
): EvolutionProgress {
  const evolutionPath = EVOLUTION_PATHS.find((p) => p.type === ecomon.type);
  
  if (!evolutionPath) {
    return {
      currentStage: ecomon.stage,
      nextStage: null,
      requirements: null,
      progress: null,
      canEvolve: false,
    };
  }

  const currentStageInfo = evolutionPath.stages.find((s) => s.stage === ecomon.stage);
  const nextStageInfo = evolutionPath.stages.find((s) => s.stage === (ecomon.stage + 1) as EvolutionStage);

  if (!nextStageInfo || !nextStageInfo.requirements) {
    return {
      currentStage: ecomon.stage,
      nextStage: null,
      requirements: null,
      progress: null,
      canEvolve: false,
    };
  }

  const req = nextStageInfo.requirements;
  const progress = {
    points: {
      current: userPoints,
      required: req.points,
      percentage: Math.min((userPoints / req.points) * 100, 100),
    },
    streak: {
      current: currentStreak,
      required: req.streakDays,
      percentage: Math.min((currentStreak / req.streakDays) * 100, 100),
    },
    proofs: {
      current: proofsSubmitted,
      required: req.proofsSubmitted,
      percentage: Math.min((proofsSubmitted / req.proofsSubmitted) * 100, 100),
    },
  };

  const canEvolve =
    userPoints >= req.points &&
    currentStreak >= req.streakDays &&
    proofsSubmitted >= req.proofsSubmitted;

  return {
    currentStage: ecomon.stage,
    nextStage: (ecomon.stage + 1) as EvolutionStage,
    requirements: req,
    progress,
    canEvolve,
  };
}

export function getEcoMonStageInfo(type: string, stage: EvolutionStage) {
  const evolutionPath = EVOLUTION_PATHS.find((p) => p.type === type);
  if (!evolutionPath) return null;
  return evolutionPath.stages.find((s) => s.stage === stage);
}

export function getAllStagesForType(type: string) {
  const evolutionPath = EVOLUTION_PATHS.find((p) => p.type === type);
  if (!evolutionPath) return [];
  return evolutionPath.stages;
}
