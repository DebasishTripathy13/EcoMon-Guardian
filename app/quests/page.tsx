'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { useUserStore } from '@/stores/user-store';
import { useQuestStore } from '@/stores/quest-store';
import { QUEST_CATEGORIES } from '@/types/quest';
import { Target, Clock, Camera, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function QuestsPage() {
  const router = useRouter();
  const { isHatched, updateAffection } = useEcoMonStore();
  const { addPoints, addExperience, updateStats } = useUserStore();
  const { quests, refreshDailyQuests, completeQuest } = useQuestStore();

  useEffect(() => {
    if (!isHatched) {
      router.push('/dashboard');
      return;
    }
    refreshDailyQuests();
  }, [isHatched, router, refreshDailyQuests]);

  if (!isHatched) {
    return null;
  }

  const activeQuests = quests.filter((q) => q.status === 'active');
  const completedQuests = quests.filter((q) => q.status === 'completed');

  const handleCompleteQuest = (questId: string) => {
    const quest = quests.find((q) => q.id === questId);
    if (!quest) return;

    completeQuest(questId);
    addPoints(quest.points);
    addExperience(quest.experienceReward);
    updateAffection(quest.affectionReward);
    updateStats({ questsCompleted: 1 });
  };

  return (
    <div className="min-h-screen pt-16">
      <Sidebar />
      
      <div className="lg:pl-64 p-4 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <Target className="w-8 h-8 text-orange-400" />
                  Daily Quests
                </h1>
                <p className="text-white/60 mt-1">
                  Complete eco-quests to earn points and affection
                </p>
              </div>
              <div className="flex gap-4">
                <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-emerald-400 font-bold">{activeQuests.length}</span>
                  <span className="text-white/60"> Active</span>
                </div>
                <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-blue-400 font-bold">{completedQuests.length}</span>
                  <span className="text-white/60"> Done</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quest Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex flex-wrap gap-2">
              {QUEST_CATEGORIES.map((cat) => (
                <Badge key={cat.id} variant="secondary" className="text-sm px-3 py-1">
                  {cat.icon} {cat.name}
                </Badge>
              ))}
            </div>
          </motion.div>

          {/* Active Quests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-xl font-semibold text-white mb-4">Active Quests</h2>
            
            {activeQuests.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                  <h3 className="text-white font-semibold mb-2">All caught up!</h3>
                  <p className="text-white/60">Check back tomorrow for new quests.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {activeQuests.map((quest, index) => {
                  const category = QUEST_CATEGORIES.find((c) => c.id === quest.category);
                  const progressPercent = (quest.progress / quest.targetProgress) * 100;

                  return (
                    <motion.div
                      key={quest.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="hover:border-white/20 transition-all">
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:items-start gap-4">
                            <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-3xl flex-shrink-0">
                              {category?.icon || '📋'}
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-start justify-between gap-4 mb-2">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <h3 className="text-white font-semibold">{quest.title}</h3>
                                    {quest.requiresProof && (
                                      <Badge variant="info" className="text-xs">
                                        <Camera className="w-3 h-3 mr-1" />
                                        Proof
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-white/60 text-sm mt-1">{quest.description}</p>
                                </div>
                                <Badge
                                  variant={
                                    quest.difficulty === 'easy' ? 'success' :
                                    quest.difficulty === 'medium' ? 'warning' : 'destructive'
                                  }
                                  className="capitalize"
                                >
                                  {quest.difficulty}
                                </Badge>
                              </div>

                              <div className="flex items-center gap-4 mb-4">
                                <Progress value={progressPercent} className="flex-1" />
                                <span className="text-white/60 text-sm whitespace-nowrap">
                                  {quest.progress}/{quest.targetProgress}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="flex gap-4">
                                  <div className="flex items-center gap-1 text-yellow-400">
                                    <span className="text-sm font-bold">+{quest.points}</span>
                                    <span className="text-xs">pts</span>
                                  </div>
                                  <div className="flex items-center gap-1 text-purple-400">
                                    <span className="text-sm font-bold">+{quest.experienceReward}</span>
                                    <span className="text-xs">XP</span>
                                  </div>
                                  <div className="flex items-center gap-1 text-pink-400">
                                    <span className="text-sm font-bold">+{quest.affectionReward}</span>
                                    <span className="text-xs">💚</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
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
                                      onClick={() => handleCompleteQuest(quest.id)}
                                      disabled={quest.progress < quest.targetProgress}
                                    >
                                      <CheckCircle className="w-4 h-4 mr-1" />
                                      Complete
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Completed Quests */}
          {completedQuests.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-xl font-semibold text-white mb-4">Completed Today</h2>
              <div className="space-y-2">
                {completedQuests.slice(0, 5).map((quest) => {
                  const category = QUEST_CATEGORIES.find((c) => c.id === quest.category);
                  
                  return (
                    <Card key={quest.id} className="bg-emerald-500/5 border-emerald-500/20">
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="text-2xl">{category?.icon}</div>
                        <div className="flex-1">
                          <h4 className="text-white font-medium">{quest.title}</h4>
                        </div>
                        <Badge variant="success">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          +{quest.points} pts
                        </Badge>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}