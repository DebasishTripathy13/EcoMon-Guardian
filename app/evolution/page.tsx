'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EvolutionTree } from '@/components/ecomon/evolution-tree';
import { EcoMonDisplay } from '@/components/ecomon/ecomon-display';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { useUserStore } from '@/stores/user-store';
import { calculateEvolutionProgress } from '@/lib/evolution-calculator';
import { EVOLUTION_PATHS } from '@/types/ecomon';
import { Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export default function EvolutionPage() {
  const router = useRouter();
  const { ecomon, isHatched, evolve } = useEcoMonStore();
  const { user } = useUserStore();

  useEffect(() => {
    if (!isHatched) {
      router.push('/dashboard');
    }
  }, [isHatched, router]);

  if (!isHatched || !ecomon || !user) {
    return null;
  }

  const evolutionProgress = calculateEvolutionProgress(
    ecomon,
    user.points,
    user.stats.currentStreak,
    user.stats.proofsSubmitted
  );

  const evolutionPath = EVOLUTION_PATHS.find((p) => p.type === ecomon.type);
  const currentStageInfo = evolutionPath?.stages.find((s) => s.stage === ecomon.stage);
  const nextStageInfo = evolutionPath?.stages.find((s) => s.stage === ecomon.stage + 1);

  const handleEvolve = () => {
    if (evolutionProgress.canEvolve) {
      evolve();
      toast.success(`${ecomon.name} evolved to ${nextStageInfo?.name}! 🎉`);
    }
  };

  return (
    <div className="min-h-screen pt-16">
      <Sidebar />
      
      <div className="lg:pl-64 p-4 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-yellow-400" />
              Evolution Center
            </h1>
            <p className="text-white/60 mt-1">
              Track your EcoMon&apos;s evolution progress and unlock new forms
            </p>
          </motion.div>

          {/* Current EcoMon Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border-emerald-500/30">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <EcoMonDisplay size="xl" showName={false} />
                  
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-3xl font-bold text-white mb-2">{ecomon.name}</h2>
                    <p className="text-emerald-400 text-xl mb-2">{currentStageInfo?.name}</p>
                    <p className="text-white/60 mb-4">{currentStageInfo?.description}</p>
                    
                    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                      <div className="px-4 py-2 rounded-lg bg-white/5">
                        <span className="text-white/60 text-sm">Type</span>
                        <p className="text-white font-bold capitalize">{ecomon.type}</p>
                      </div>
                      <div className="px-4 py-2 rounded-lg bg-white/5">
                        <span className="text-white/60 text-sm">Stage</span>
                        <p className="text-white font-bold">{ecomon.stage} / 3</p>
                      </div>
                      <div className="px-4 py-2 rounded-lg bg-white/5">
                        <span className="text-white/60 text-sm">Affection</span>
                        <p className="text-white font-bold">{ecomon.affection}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Evolution Tree */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <EvolutionTree />
          </motion.div>

          {/* Evolution Button */}
          {evolutionProgress.canEvolve && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/30">
                <CardContent className="p-8 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-6xl mb-4"
                  >
                    ✨
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Ready to Evolve!
                  </h3>
                  <p className="text-white/60 mb-6">
                    {ecomon.name} has met all requirements to evolve into {nextStageInfo?.name}!
                  </p>
                  <Button
                    onClick={handleEvolve}
                    size="xl"
                    variant="glow"
                    className="text-lg"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Evolve to {nextStageInfo?.emoji} {nextStageInfo?.name}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}