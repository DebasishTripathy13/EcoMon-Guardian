'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RankCardProps {
  rank: number;
  username: string;
  points: number;
  ecoMonEmoji: string;
  previousRank?: number;
}

export function RankCard({ rank, username, points, ecoMonEmoji, previousRank }: RankCardProps) {
  const rankChange = previousRank ? previousRank - rank : 0;
  
  const getRankGradient = (rank: number) => {
    if (rank === 1) return 'from-yellow-500/20 to-orange-500/20';
    if (rank === 2) return 'from-gray-400/20 to-slate-500/20';
    if (rank === 3) return 'from-orange-600/20 to-amber-500/20';
    return 'from-white/5 to-white/5';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className={cn('bg-gradient-to-br', getRankGradient(rank))}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={cn(
                'w-14 h-14 rounded-full flex items-center justify-center text-3xl',
                rank === 1 && 'bg-yellow-500/20 ring-2 ring-yellow-500',
                rank === 2 && 'bg-gray-400/20 ring-2 ring-gray-400',
                rank === 3 && 'bg-orange-500/20 ring-2 ring-orange-500',
                rank > 3 && 'bg-white/10'
              )}>
                {rank <= 3 ? <Trophy className={cn(
                  'w-7 h-7',
                  rank === 1 && 'text-yellow-400',
                  rank === 2 && 'text-gray-400',
                  rank === 3 && 'text-orange-400'
                )} /> : <span className="text-2xl font-bold text-white/60">#{rank}</span>}
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">{username}</h3>
                <p className="text-white/60 text-sm">{points.toLocaleString()} points</p>
              </div>
            </div>
            <span className="text-4xl">{ecoMonEmoji}</span>
          </div>
          
          {previousRank !== undefined && (
            <div className="flex items-center gap-2">
              {rankChange > 0 && (
                <Badge variant="success" className="gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +{rankChange}
                </Badge>
              )}
              {rankChange < 0 && (
                <Badge variant="destructive" className="gap-1">
                  <TrendingDown className="w-3 h-3" />
                  {rankChange}
                </Badge>
              )}
              {rankChange === 0 && (
                <Badge variant="secondary" className="gap-1">
                  <Minus className="w-3 h-3" />
                  Same
                </Badge>
              )}
              <span className="text-white/40 text-xs">from last week</span>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
