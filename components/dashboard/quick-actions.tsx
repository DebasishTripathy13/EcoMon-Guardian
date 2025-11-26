'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { MessageCircle, Brain, Camera, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

const actions = [
  {
    name: 'Chat',
    icon: MessageCircle,
    href: '/chat',
    color: 'from-blue-500 to-purple-500',
    description: 'Talk to your EcoMon',
  },
  {
    name: 'Quiz',
    icon: Brain,
    href: '/quiz',
    color: 'from-emerald-500 to-cyan-500',
    description: 'Daily eco-quiz',
  },
  {
    name: 'Upload',
    icon: Camera,
    href: '/upload',
    color: 'from-orange-500 to-red-500',
    description: 'Verify eco-actions',
  },
  {
    name: 'Store',
    icon: ShoppingBag,
    href: '/store',
    color: 'from-pink-500 to-purple-500',
    description: 'Redeem rewards',
  },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {actions.map((action, index) => (
        <motion.div
          key={action.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            href={action.href}
            className={cn(
              'block p-4 rounded-xl bg-gradient-to-br border border-white/10 hover:border-white/20 transition-all',
              action.color.replace('from-', 'from-').replace('to-', 'to-').replace('-500', '-500/10')
            )}
          >
            <div className={cn('w-12 h-12 rounded-lg bg-gradient-to-br flex items-center justify-center mb-3', action.color)}>
              <action.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-white font-semibold">{action.name}</h3>
            <p className="text-white/60 text-sm">{action.description}</p>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
