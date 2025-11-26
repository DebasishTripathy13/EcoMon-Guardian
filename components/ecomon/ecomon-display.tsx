'use client';

import { motion } from 'framer-motion';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { EVOLUTION_PATHS } from '@/types/ecomon';
import { cn } from '@/lib/utils';

interface EcoMonDisplayProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showName?: boolean;
  className?: string;
}

export function EcoMonDisplay({
  size = 'lg',
  showName = true,
  className,
}: EcoMonDisplayProps) {
  const { ecomon } = useEcoMonStore();

  if (!ecomon) return null;

  const evolutionPath = EVOLUTION_PATHS.find((p) => p.type === ecomon.type);
  const stageInfo = evolutionPath?.stages.find((s) => s.stage === ecomon.stage);

  const sizeClasses = {
    sm: 'text-4xl',
    md: 'text-6xl',
    lg: 'text-8xl',
    xl: 'text-[120px]',
  };

  const containerSizes = {
    sm: 'w-20 h-20',
    md: 'w-32 h-32',
    lg: 'w-48 h-48',
    xl: 'w-64 h-64',
  };

  const moodAnimations = {
    happy: {
      y: [0, -10, 0],
      rotate: [-5, 5, -5],
      scale: [1, 1.05, 1],
    },
    excited: {
      y: [0, -20, 0],
      rotate: [-10, 10, -10],
      scale: [1, 1.1, 1],
    },
    neutral: {
      y: [0, -5, 0],
      scale: [1, 1.02, 1],
    },
    sad: {
      y: [0, 2, 0],
      scale: [1, 0.98, 1],
    },
    sleepy: {
      y: [0, -3, 0],
      rotate: [-2, 2, -2],
    },
  };

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      <motion.div
        className={cn(
          'relative rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 backdrop-blur-xl flex items-center justify-center',
          containerSizes[size]
        )}
        animate={moodAnimations[ecomon.mood]}
        transition={{
          duration: ecomon.mood === 'excited' ? 0.5 : 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 opacity-30 blur-xl"
          animate={{ scale: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        {/* EcoMon Emoji */}
        <span className={cn('relative z-10', sizeClasses[size])}>
          {stageInfo?.emoji || '🌱'}
        </span>

        {/* Mood indicator particles */}
        {ecomon.mood === 'happy' && (
          <>
            <motion.span
              className="absolute text-xl"
              animate={{
                y: [-20, -40],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 0 }}
              style={{ left: '20%', top: '-10%' }}
            >
              ✨
            </motion.span>
            <motion.span
              className="absolute text-xl"
              animate={{
                y: [-20, -40],
                opacity: [0, 1, 0],
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              style={{ right: '20%', top: '-10%' }}
            >
              💚
            </motion.span>
          </>
        )}
      </motion.div>

      {showName && (
        <div className="text-center">
          <h3 className="text-xl font-bold text-white">{ecomon.name}</h3>
          <p className="text-white/60 text-sm">{stageInfo?.name}</p>
        </div>
      )}
    </div>
  );
}
