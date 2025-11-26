'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { AnimatedCounter } from '@/components/common/animated-counter';
import { useUserStore } from '@/stores/user-store';
import { Star, Zap, Trophy, Target } from 'lucide-react';

export function StatsGrid() {
  const { user } = useUserStore();

  if (!user) return null;

  const stats = [
    {
      label: 'Total Points',
      value: user.points,
      icon: Star,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'from-yellow-500/10 to-orange-500/10',
    },
    {
      label: 'Current Streak',
      value: user.stats.currentStreak,
      icon: Zap,
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-500/10 to-red-500/10',
      suffix: ' days',
    },
    {
      label: 'Global Rank',
      value: user.stats.rank,
      icon: Trophy,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-500/10 to-pink-500/10',
      prefix: '#',
    },
    {
      label: 'Quests Done',
      value: user.stats.questsCompleted,
      icon: Target,
      color: 'from-emerald-500 to-cyan-500',
      bgColor: 'from-emerald-500/10 to-cyan-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className={`bg-gradient-to-br ${stat.bgColor}`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-white">
                  {stat.prefix}
                  <AnimatedCounter value={stat.value} />
                  {stat.suffix}
                </p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
