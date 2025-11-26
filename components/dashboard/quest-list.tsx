'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useQuestStore } from '@/stores/quest-store';
import { QUEST_CATEGORIES } from '@/types/quest';
import { CheckCircle, Clock, Camera } from 'lucide-react';
import Link from 'next/link';

export function QuestList() {
  const { quests, completeQuest } = useQuestStore();
  const activeQuests = quests.filter((q) => q.status === 'active').slice(0, 5);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <span className="text-xl">🎯</span>
          Today&apos;s Quests
        </CardTitle>
        <Link href="/quests">
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </Link>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeQuests.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-white/60">No active quests. Check back tomorrow!</p>
          </div>
        ) : (
          activeQuests.map((quest, index) => {
            const category = QUEST_CATEGORIES.find((c) => c.id === quest.category);
            const progressPercent = (quest.progress / quest.targetProgress) * 100;

            return (
              <motion.div
                key={quest.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{category?.icon || '📋'}</span>
                      <h4 className="text-white font-medium">{quest.title}</h4>
                      {quest.requiresProof && (
                        <Camera className="w-4 h-4 text-white/40" />
                      )}
                    </div>
                    <p className="text-white/60 text-sm mb-3">{quest.description}</p>
                    
                    <div className="flex items-center gap-4">
                      <Progress value={progressPercent} className="flex-1" />
                      <span className="text-white/60 text-sm">
                        {quest.progress}/{quest.targetProgress}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right flex flex-col items-end gap-2">
                    <Badge variant={quest.difficulty === 'easy' ? 'success' : quest.difficulty === 'medium' ? 'warning' : 'destructive'}>
                      {quest.difficulty}
                    </Badge>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <span className="text-sm font-bold">+{quest.points}</span>
                      <span className="text-xs">pts</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-white/40 text-xs">
                    <Clock className="w-3 h-3" />
                    <span>Expires at midnight</span>
                  </div>
                  
                  {quest.requiresProof ? (
                    <Link href="/upload">
                      <Button size="sm" variant="outline">
                        <Camera className="w-4 h-4 mr-1" />
                        Upload Proof
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => completeQuest(quest.id)}
                      disabled={quest.progress < quest.targetProgress}
                    >
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Complete
                    </Button>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
