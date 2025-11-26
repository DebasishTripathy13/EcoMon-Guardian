'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuizTimerProps {
  initialTime: number;
  onTimeUp: () => void;
  isPaused?: boolean;
}

export function QuizTimer({ initialTime, onTimeUp, isPaused = false }: QuizTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);

  useEffect(() => {
    if (isPaused || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, isPaused, onTimeUp]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const percentage = (timeRemaining / initialTime) * 100;

  const getColorClass = () => {
    if (percentage > 50) return 'text-emerald-400';
    if (percentage > 25) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="flex items-center gap-3">
      <motion.div
        animate={timeRemaining <= 10 ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5, repeat: timeRemaining <= 10 ? Infinity : 0 }}
      >
        <Clock className={cn('w-5 h-5', getColorClass())} />
      </motion.div>
      
      <div className="flex items-center gap-2">
        <motion.span
          className={cn('text-2xl font-bold tabular-nums', getColorClass())}
          animate={timeRemaining <= 10 ? { opacity: [1, 0.5, 1] } : {}}
          transition={{ duration: 0.5, repeat: timeRemaining <= 10 ? Infinity : 0 }}
        >
          {minutes}:{seconds.toString().padStart(2, '0')}
        </motion.span>
        
        {/* Progress Ring */}
        <div className="relative w-10 h-10">
          <svg className="transform -rotate-90" width="40" height="40">
            <circle
              className="text-white/10"
              strokeWidth="3"
              stroke="currentColor"
              fill="transparent"
              r="17"
              cx="20"
              cy="20"
            />
            <circle
              className={getColorClass()}
              strokeWidth="3"
              strokeDasharray={`${2 * Math.PI * 17}`}
              strokeDashoffset={`${2 * Math.PI * 17 * (1 - percentage / 100)}`}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="17"
              cx="20"
              cy="20"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
