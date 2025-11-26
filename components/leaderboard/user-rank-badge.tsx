'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UserRankBadgeProps {
  rank: number;
  previousRank?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function UserRankBadge({ rank, previousRank, size = 'md' }: UserRankBadgeProps) {
  const rankChange = previousRank ? previousRank - rank : 0;
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="inline-flex items-center gap-2"
    >
      <div className={cn(
        'bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full flex items-center gap-2 font-bold text-white border border-purple-500/30',
        sizeClasses[size]
      )}>
        🏆 Rank #{rank}
      </div>
      
      {previousRank !== undefined && rankChange !== 0 && (
        <Badge
          variant={rankChange > 0 ? 'success' : 'destructive'}
          className="gap-1"
        >
          {rankChange > 0 ? (
            <>
              <TrendingUp className="w-3 h-3" />
              +{rankChange}
            </>
          ) : (
            <>
              <TrendingDown className="w-3 h-3" />
              {rankChange}
            </>
          )}
        </Badge>
      )}
    </motion.div>
  );
}
