'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trophy, Star, Zap, RotateCcw, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeTaken: number;
  pointsEarned: number;
  streak: number;
  onRetry?: () => void;
}

export function QuizResults({
  score,
  totalQuestions,
  correctAnswers,
  timeTaken,
  pointsEarned,
  streak,
  onRetry,
}: QuizResultsProps) {
  const percentage = (correctAnswers / totalQuestions) * 100;
  const isPerfect = correctAnswers === totalQuestions;
  const isGood = percentage >= 60;

  const getMessage = () => {
    if (isPerfect) return { text: 'Perfect Score! 🎉', color: 'text-yellow-400' };
    if (percentage >= 80) return { text: 'Excellent! 🌟', color: 'text-emerald-400' };
    if (percentage >= 60) return { text: 'Good Job! 👍', color: 'text-blue-400' };
    if (percentage >= 40) return { text: 'Keep Learning! 📚', color: 'text-purple-400' };
    return { text: 'Try Again Tomorrow! 💪', color: 'text-orange-400' };
  };

  const message = getMessage();

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="mx-auto"
        >
          {isPerfect ? (
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-4 mx-auto">
              <Trophy className="w-12 h-12 text-white" />
            </div>
          ) : (
            <div className={`w-24 h-24 rounded-full ${isGood ? 'bg-gradient-to-br from-emerald-500 to-cyan-500' : 'bg-gradient-to-br from-purple-500 to-pink-500'} flex items-center justify-center mb-4 mx-auto`}>
              <Star className="w-12 h-12 text-white" />
            </div>
          )}
        </motion.div>
        <CardTitle className={message.color}>{message.text}</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Score Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <div className="text-5xl font-bold text-white mb-2">
            {correctAnswers}/{totalQuestions}
          </div>
          <p className="text-white/60">Questions Correct</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="bg-white/5 rounded-xl p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-white font-bold">+{pointsEarned}</span>
            </div>
            <p className="text-white/60 text-sm">Points Earned</p>
          </div>
          
          <div className="bg-white/5 rounded-xl p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-orange-400" />
              <span className="text-white font-bold">{streak} days</span>
            </div>
            <p className="text-white/60 text-sm">Quiz Streak</p>
          </div>
        </motion.div>

        {/* Time Taken */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <Badge variant="secondary">
            Completed in {Math.floor(timeTaken / 60)}:{(timeTaken % 60).toString().padStart(2, '0')}
          </Badge>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col gap-3"
        >
          <Link href="/dashboard" className="w-full">
            <Button className="w-full" size="lg">
              <ArrowRight className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          
          {onRetry && (
            <Button variant="outline" onClick={onRetry} className="w-full">
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again Tomorrow
            </Button>
          )}
        </motion.div>
      </CardContent>
    </Card>
  );
}
