'use client';

import { motion } from 'framer-motion';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { useUserStore } from '@/stores/user-store';
import { EVOLUTION_PATHS } from '@/types/ecomon';
import { calculateEvolutionProgress } from '@/lib/evolution-calculator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Lock, Check, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function EvolutionTree() {
  const { ecomon } = useEcoMonStore();
  const { user } = useUserStore();

  if (!ecomon || !user) return null;

  const evolutionPath = EVOLUTION_PATHS.find((p) => p.type === ecomon.type);
  const evolutionProgress = calculateEvolutionProgress(
    ecomon,
    user.points,
    user.stats.currentStreak,
    user.stats.proofsSubmitted
  );

  if (!evolutionPath) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">✨</span>
          Evolution Path
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Evolution Stages */}
        <div className="flex items-center justify-between mb-8">
          {evolutionPath.stages.map((stage, index) => {
            const isCurrentStage = stage.stage === ecomon.stage;
            const isCompleted = stage.stage < ecomon.stage;
            const isLocked = stage.stage > ecomon.stage;

            return (
              <div key={stage.stage} className="flex items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className="flex flex-col items-center"
                >
                  <div
                    className={cn(
                      'w-20 h-20 rounded-full flex items-center justify-center text-4xl relative transition-all',
                      isCurrentStage && 'bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 ring-2 ring-emerald-500',
                      isCompleted && 'bg-emerald-500/20',
                      isLocked && 'bg-white/5 opacity-50'
                    )}
                  >
                    {isCompleted && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                    {isLocked && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                        <Lock className="w-3 h-3 text-white/60" />
                      </div>
                    )}
                    <span className={isLocked ? 'grayscale' : ''}>
                      {stage.emoji}
                    </span>
                  </div>
                  <p className={cn(
                    'mt-2 text-sm font-medium text-center',
                    isCurrentStage ? 'text-emerald-400' : isLocked ? 'text-white/40' : 'text-white/80'
                  )}>
                    {stage.name}
                  </p>
                  {isCurrentStage && (
                    <Badge variant="default" className="mt-1">Current</Badge>
                  )}
                </motion.div>
                
                {index < evolutionPath.stages.length - 1 && (
                  <ArrowRight className={cn(
                    'w-6 h-6 mx-4',
                    isCompleted ? 'text-emerald-500' : 'text-white/20'
                  )} />
                )}
              </div>
            );
          })}
        </div>

        {/* Evolution Progress */}
        {evolutionProgress.progress && evolutionProgress.nextStage && (
          <div className="space-y-4 p-4 rounded-xl bg-white/5">
            <h4 className="text-white font-medium">
              Progress to Stage {evolutionProgress.nextStage}
            </h4>
            
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">⭐ Points</span>
                  <span className="text-white">
                    {evolutionProgress.progress.points.current} / {evolutionProgress.progress.points.required}
                  </span>
                </div>
                <Progress value={evolutionProgress.progress.points.percentage} />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">🔥 Streak Days</span>
                  <span className="text-white">
                    {evolutionProgress.progress.streak.current} / {evolutionProgress.progress.streak.required}
                  </span>
                </div>
                <Progress value={evolutionProgress.progress.streak.percentage} />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">📸 Proofs Submitted</span>
                  <span className="text-white">
                    {evolutionProgress.progress.proofs.current} / {evolutionProgress.progress.proofs.required}
                  </span>
                </div>
                <Progress value={evolutionProgress.progress.proofs.percentage} />
              </div>
            </div>

            {evolutionProgress.canEvolve && (
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="mt-4 p-3 rounded-lg bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30"
              >
                <p className="text-center text-emerald-400 font-medium">
                  🎉 Ready to evolve! Visit the Evolution page to transform!
                </p>
              </motion.div>
            )}
          </div>
        )}

        {!evolutionProgress.nextStage && (
          <div className="text-center p-4 rounded-xl bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
            <p className="text-yellow-400 font-medium">
              🏆 Maximum evolution reached! You are a true Eco Guardian!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
