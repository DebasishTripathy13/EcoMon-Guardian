'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface ChatBubbleProps {
  message: string;
  isUser: boolean;
  timestamp: Date;
  ecoMonEmoji?: string;
}

export function ChatBubble({
  message,
  isUser,
  timestamp,
  ecoMonEmoji = '🌱',
}: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        'flex items-end gap-2',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {/* Avatar */}
      {!isUser && (
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 flex items-center justify-center text-xl flex-shrink-0"
        >
          {ecoMonEmoji}
        </motion.div>
      )}

      {/* Bubble */}
      <div
        className={cn(
          'max-w-[75%] rounded-2xl px-4 py-3',
          isUser
            ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-br-sm'
            : 'bg-white/10 text-white rounded-bl-sm'
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
        <p
          className={cn(
            'text-xs mt-1',
            isUser ? 'text-white/70' : 'text-white/50'
          )}
        >
          {format(timestamp, 'h:mm a')}
        </p>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-medium flex-shrink-0">
          You
        </div>
      )}
    </motion.div>
  );
}
