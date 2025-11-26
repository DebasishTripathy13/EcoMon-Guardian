'use client';

import { motion } from 'framer-motion';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Zap, Brain, Leaf } from 'lucide-react';

export function EcoMonStats() {
  const { ecomon } = useEcoMonStore();

  if (!ecomon) return null;

  const stats = [
    { name: 'Vitality', value: ecomon.stats.vitality, icon: Heart, color: 'from-red-500 to-pink-500' },
    { name: 'Energy', value: ecomon.stats.energy, icon: Zap, color: 'from-yellow-500 to-orange-500' },
    { name: 'Wisdom', value: ecomon.stats.wisdom, icon: Brain, color: 'from-purple-500 to-indigo-500' },
    { name: 'Nature', value: ecomon.stats.nature, icon: Leaf, color: 'from-emerald-500 to-green-500' },
  ];

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Stats</h3>
        <div className="space-y-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/80 text-sm">{stat.name}</span>
                </div>
                <span className="text-white font-medium">{stat.value}</span>
              </div>
              <Progress value={stat.value} indicatorClassName={`bg-gradient-to-r ${stat.color}`} />
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
