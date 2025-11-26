'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';

interface Activity {
  id: string;
  type: 'quiz' | 'quest' | 'proof' | 'chat' | 'evolution';
  title: string;
  description: string;
  points?: number;
  timestamp: Date;
  icon: string;
}

// Mock activities for demonstration
const recentActivities: Activity[] = [
  {
    id: '1',
    type: 'quiz',
    title: 'Daily Quiz Completed',
    description: 'Scored 80/100 on eco-knowledge quiz',
    points: 80,
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    icon: '🧠',
  },
  {
    id: '2',
    type: 'proof',
    title: 'Proof Verified',
    description: 'Recycling action verified successfully',
    points: 50,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    icon: '📸',
  },
  {
    id: '3',
    type: 'quest',
    title: 'Quest Completed',
    description: 'Morning Green Walk completed',
    points: 30,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    icon: '🎯',
  },
  {
    id: '4',
    type: 'chat',
    title: 'Chat Session',
    description: 'Learned about water conservation',
    points: 10,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
    icon: '💬',
  },
];

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-xl">⚡</span>
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentActivities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl flex-shrink-0">
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-medium truncate">{activity.title}</h4>
              <p className="text-white/60 text-sm truncate">{activity.description}</p>
              <p className="text-white/40 text-xs mt-1">
                {formatDate(activity.timestamp)}
              </p>
            </div>
            {activity.points && (
              <div className="text-right flex-shrink-0">
                <span className="text-yellow-400 font-bold">+{activity.points}</span>
                <p className="text-white/40 text-xs">points</p>
              </div>
            )}
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}
