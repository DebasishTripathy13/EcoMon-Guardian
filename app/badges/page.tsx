'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { useUserStore } from '@/stores/user-store';
import { Award, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BadgeData {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  requirement: string;
  progress: number;
  maxProgress: number;
  earned: boolean;
}

export default function BadgesPage() {
  const router = useRouter();
  const { isHatched, ecomon } = useEcoMonStore();
  const { user } = useUserStore();

  useEffect(() => {
    if (!isHatched) {
      router.push('/dashboard');
    }
  }, [isHatched, router]);

  if (!isHatched || !user) {
    return null;
  }

  const badges: BadgeData[] = [
    {
      id: '1',
      name: 'First Steps',
      description: 'Hatch your first EcoMon',
      icon: '🥚',
      rarity: 'common',
      requirement: 'Hatch 1 EcoMon',
      progress: 1,
      maxProgress: 1,
      earned: true,
    },
    {
      id: '2',
      name: 'Quiz Master',
      description: 'Complete 10 daily quizzes',
      icon: '🧠',
      rarity: 'common',
      requirement: 'Complete 10 quizzes',
      progress: user.stats.quizzesCompleted,
      maxProgress: 10,
      earned: user.stats.quizzesCompleted >= 10,
    },
    {
      id: '3',
      name: 'Streak Starter',
      description: 'Achieve a 7-day streak',
      icon: '🔥',
      rarity: 'rare',
      requirement: '7-day streak',
      progress: user.stats.currentStreak,
      maxProgress: 7,
      earned: user.stats.longestStreak >= 7,
    },
    {
      id: '4',
      name: 'Proof Pro',
      description: 'Submit 10 verified proofs',
      icon: '📸',
      rarity: 'rare',
      requirement: 'Submit 10 proofs',
      progress: user.stats.proofsSubmitted,
      maxProgress: 10,
      earned: user.stats.proofsSubmitted >= 10,
    },
    {
      id: '5',
      name: 'Quest Champion',
      description: 'Complete 25 quests',
      icon: '🎯',
      rarity: 'rare',
      requirement: 'Complete 25 quests',
      progress: user.stats.questsCompleted,
      maxProgress: 25,
      earned: user.stats.questsCompleted >= 25,
    },
    {
      id: '6',
      name: 'Point Collector',
      description: 'Earn 1000 total points',
      icon: '⭐',
      rarity: 'common',
      requirement: 'Earn 1000 points',
      progress: user.stats.totalPoints,
      maxProgress: 1000,
      earned: user.stats.totalPoints >= 1000,
    },
    {
      id: '7',
      name: 'Evolution Expert',
      description: 'Evolve your EcoMon to stage 2',
      icon: '✨',
      rarity: 'epic',
      requirement: 'Reach stage 2',
      progress: ecomon?.stage || 1,
      maxProgress: 2,
      earned: (ecomon?.stage || 1) >= 2,
    },
    {
      id: '8',
      name: 'Ultimate Guardian',
      description: 'Evolve your EcoMon to final form',
      icon: '🏆',
      rarity: 'legendary',
      requirement: 'Reach stage 3',
      progress: ecomon?.stage || 1,
      maxProgress: 3,
      earned: (ecomon?.stage || 1) >= 3,
    },
    {
      id: '9',
      name: 'Streak Legend',
      description: 'Achieve a 30-day streak',
      icon: '🌟',
      rarity: 'legendary',
      requirement: '30-day streak',
      progress: user.stats.longestStreak,
      maxProgress: 30,
      earned: user.stats.longestStreak >= 30,
    },
    {
      id: '10',
      name: 'Eco Ambassador',
      description: 'Reach the top 100 on leaderboard',
      icon: '🌍',
      rarity: 'epic',
      requirement: 'Top 100 rank',
      progress: Math.max(0, 101 - user.stats.rank),
      maxProgress: 100,
      earned: user.stats.rank <= 100,
    },
  ];

  const earnedCount = badges.filter((b) => b.earned).length;

  const rarityColors = {
    common: 'border-gray-500/50 bg-gray-500/10',
    rare: 'border-blue-500/50 bg-blue-500/10',
    epic: 'border-purple-500/50 bg-purple-500/10',
    legendary: 'border-yellow-500/50 bg-yellow-500/10',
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
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <Award className="w-8 h-8 text-purple-400" />
                  Badges & Achievements
                </h1>
                <p className="text-white/60 mt-1">
                  Collect badges by completing eco-challenges
                </p>
              </div>
              <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                <span className="text-white font-bold">{earnedCount}</span>
                <span className="text-white/60"> / {badges.length} Earned</span>
              </div>
            </div>
          </motion.div>

          {/* Badges Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {badges.map((badge, index) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className={cn(
                  'transition-all',
                  badge.earned
                    ? rarityColors[badge.rarity]
                    : 'opacity-60 grayscale'
                )}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={cn(
                        'w-16 h-16 rounded-xl flex items-center justify-center text-3xl',
                        badge.earned ? 'bg-white/10' : 'bg-white/5'
                      )}>
                        {badge.earned ? badge.icon : <Lock className="w-6 h-6 text-white/40" />}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-white font-semibold">{badge.name}</h3>
                          <Badge
                            variant={
                              badge.rarity === 'legendary' ? 'gold' :
                              badge.rarity === 'epic' ? 'purple' :
                              badge.rarity === 'rare' ? 'info' : 'secondary'
                            }
                            className="capitalize text-xs"
                          >
                            {badge.rarity}
                          </Badge>
                        </div>
                        <p className="text-white/60 text-sm mb-3">{badge.description}</p>
                        
                        {!badge.earned && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-white/60">{badge.requirement}</span>
                              <span className="text-white">
                                {Math.min(badge.progress, badge.maxProgress)} / {badge.maxProgress}
                              </span>
                            </div>
                            <Progress
                              value={(badge.progress / badge.maxProgress) * 100}
                              className="h-2"
                            />
                          </div>
                        )}
                        
                        {badge.earned && (
                          <Badge variant="success">✓ Earned</Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}