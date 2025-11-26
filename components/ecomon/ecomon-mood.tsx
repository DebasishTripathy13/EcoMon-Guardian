'use client';

import { motion } from 'framer-motion';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Heart } from 'lucide-react';

export function EcoMonMood() {
  const { ecomon } = useEcoMonStore();

  if (!ecomon) return null;

  const moodEmojis = {
    happy: '😊',
    excited: '🤩',
    neutral: '😐',
    sad: '😢',
    sleepy: '😴',
  };

  const moodColors = {
    happy: 'success',
    excited: 'gold',
    neutral: 'secondary',
    sad: 'warning',
    sleepy: 'info',
  } as const;

  return (
    <div className="space-y-4">
      {/* Mood Badge */}
      <div className="flex items-center gap-3">
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-3xl"
        >
          {moodEmojis[ecomon.mood]}
        </motion.span>
        <Badge variant={moodColors[ecomon.mood]} className="capitalize">
          {ecomon.mood}
        </Badge>
      </div>

      {/* Affection Meter */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-pink-500" />
            <span className="text-white/80 text-sm">Affection</span>
          </div>
          <span className="text-white font-medium">{ecomon.affection}%</span>
        </div>
        <Progress
          value={ecomon.affection}
          indicatorClassName="bg-gradient-to-r from-pink-500 to-red-500"
        />
      </div>

      {/* Affection Level Description */}
      <p className="text-white/60 text-sm">
        {ecomon.affection >= 80 && "Your EcoMon adores you! Keep up the great work! 💕"}
        {ecomon.affection >= 50 && ecomon.affection < 80 && "Your bond is growing stronger each day! 🌟"}
        {ecomon.affection >= 20 && ecomon.affection < 50 && "Spend more time with your EcoMon to increase affection! 🤝"}
        {ecomon.affection < 20 && "Your EcoMon misses you! Chat or complete quests together! 💬"}
      </p>
    </div>
  );
}
