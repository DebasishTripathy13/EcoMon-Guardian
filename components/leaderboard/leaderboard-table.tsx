'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { LeaderboardEntry } from '@/types/user';
import { Trophy, Medal, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  currentUserId: string;
}

export function LeaderboardTable({ entries, currentUserId }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-400" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Award className="w-5 h-5 text-orange-400" />;
      default:
        return <span className="text-white/40 font-bold">#{rank}</span>;
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'gold';
    if (rank === 2) return 'secondary';
    if (rank === 3) return 'warning';
    return 'outline';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-400" />
          Global Rankings
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {entries.map((entry, index) => {
            const isCurrentUser = entry.userId === currentUserId;
            
            return (
              <motion.div
                key={entry.userId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  'flex items-center gap-4 p-4 rounded-xl transition-colors',
                  isCurrentUser
                    ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30'
                    : 'bg-white/5 hover:bg-white/10',
                  entry.rank <= 3 && 'border border-white/10'
                )}
              >
                {/* Rank */}
                <div className="w-10 flex items-center justify-center">
                  {getRankIcon(entry.rank)}
                </div>

                {/* User Info */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                  {entry.username.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-white font-medium">{entry.username}</h4>
                    {isCurrentUser && (
                      <Badge variant="default" className="text-xs">You</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <span>Level {entry.level}</span>
                    <span>•</span>
                    <span className="capitalize">{entry.ecoMonType}</span>
                    <span>Stage {entry.ecoMonStage}</span>
                  </div>
                </div>

                {/* Points */}
                <div className="text-right">
                  <p className="text-white font-bold text-lg">
                    {entry.points.toLocaleString()}
                  </p>
                  <p className="text-white/60 text-sm">points</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
