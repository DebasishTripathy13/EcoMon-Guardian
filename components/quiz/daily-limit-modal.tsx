'use client';

import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { getTimeUntilMidnight } from '@/lib/utils';
import { useEffect, useState } from 'react';

interface DailyLimitModalProps {
  isOpen: boolean;
  onClose: () => void;
  streak: number;
}

export function DailyLimitModal({ isOpen, onClose, streak }: DailyLimitModalProps) {
  const [timeUntil, setTimeUntil] = useState(getTimeUntilMidnight());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeUntil(getTimeUntilMidnight());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
            className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-4"
          >
            <Calendar className="w-10 h-10 text-white" />
          </motion.div>
          <DialogTitle>Quiz Already Completed!</DialogTitle>
          <DialogDescription>
            Great job finishing today&apos;s quiz! Come back tomorrow for more eco-learning.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 rounded-xl p-6 text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <Clock className="w-5 h-5 text-emerald-400" />
              <span className="text-white/60">Next quiz available in</span>
            </div>
            <div className="text-4xl font-bold text-white tabular-nums">
              {timeUntil.hours.toString().padStart(2, '0')}:
              {timeUntil.minutes.toString().padStart(2, '0')}:
              {timeUntil.seconds.toString().padStart(2, '0')}
            </div>
          </motion.div>

          {/* Streak Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl p-4 text-center border border-orange-500/20"
          >
            <p className="text-orange-400 font-medium mb-1">🔥 Current Streak</p>
            <p className="text-2xl font-bold text-white">{streak} days</p>
            <p className="text-white/60 text-sm mt-1">
              Keep it going! Come back tomorrow.
            </p>
          </motion.div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <Link href="/dashboard" className="w-full">
              <Button className="w-full" size="lg">
                <ArrowRight className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <Link href="/chat" className="w-full">
              <Button variant="outline" className="w-full">
                Chat with your EcoMon 💬
              </Button>
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
