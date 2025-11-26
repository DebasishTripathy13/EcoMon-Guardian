'use client';

import { motion } from 'framer-motion';
import type { MoodType } from '@/types/ecomon';

interface EcoMonAnimationsProps {
  emoji: string;
  mood: MoodType;
  size?: 'sm' | 'md' | 'lg';
}

export function EcoMonAnimations({ emoji, mood, size = 'lg' }: EcoMonAnimationsProps) {
  const sizeClasses = {
    sm: 'text-6xl',
    md: 'text-8xl',
    lg: 'text-[120px]',
  };

  const getAnimationVariants = (mood: MoodType) => {
    switch (mood) {
      case 'happy':
        return {
          animate: {
            y: [0, -15, 0],
            rotate: [-3, 3, -3],
            scale: [1, 1.05, 1],
          },
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        };
      case 'excited':
        return {
          animate: {
            y: [0, -25, 0],
            rotate: [-8, 8, -8],
            scale: [1, 1.15, 1],
          },
          transition: {
            duration: 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        };
      case 'sad':
        return {
          animate: {
            y: [0, 3, 0],
            scale: [1, 0.95, 1],
          },
          transition: {
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        };
      case 'sleepy':
        return {
          animate: {
            y: [0, -5, 0],
            rotate: [-1, 1, -1],
            opacity: [1, 0.7, 1],
          },
          transition: {
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        };
      default:
        return {
          animate: {
            y: [0, -8, 0],
            scale: [1, 1.02, 1],
          },
          transition: {
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        };
    }
  };

  const animation = getAnimationVariants(mood);

  return (
    <div className="relative">
      {/* Shadow */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-black/30 rounded-full blur-md"
        animate={{
          scale: mood === 'excited' ? [1, 0.7, 1] : [1, 0.85, 1],
        }}
        transition={{
          duration: mood === 'excited' ? 0.8 : 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Main EcoMon */}
      <motion.div
        className={sizeClasses[size]}
        {...animation}
      >
        {emoji}
      </motion.div>

      {/* Mood-specific particles */}
      {mood === 'happy' && <HappyParticles />}
      {mood === 'excited' && <ExcitedParticles />}
      {mood === 'sleepy' && <SleepyParticles />}
    </div>
  );
}

function HappyParticles() {
  return (
    <>
      {[...Array(3)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-lg"
          initial={{ opacity: 0, y: 0 }}
          animate={{
            y: [-20, -60],
            opacity: [0, 1, 0],
            x: [(i - 1) * 20, (i - 1) * 30],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          style={{ top: '20%', left: '50%' }}
        >
          ✨
        </motion.span>
      ))}
    </>
  );
}

function ExcitedParticles() {
  const particles = ['⭐', '💚', '🎉', '✨', '🌟'];
  
  return (
    <>
      {particles.map((particle, i) => (
        <motion.span
          key={i}
          className="absolute text-xl"
          animate={{
            y: [0, -80, 0],
            x: [0, (i - 2) * 40, 0],
            opacity: [0, 1, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.2,
          }}
          style={{ top: '30%', left: '50%' }}
        >
          {particle}
        </motion.span>
      ))}
    </>
  );
}

function SleepyParticles() {
  return (
    <>
      {[...Array(3)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl text-white/60"
          animate={{
            y: [0, -40],
            x: [0, 20],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 1,
          }}
          style={{ top: '-10%', right: `${20 + i * 15}%` }}
        >
          Z
        </motion.span>
      ))}
    </>
  );
}
