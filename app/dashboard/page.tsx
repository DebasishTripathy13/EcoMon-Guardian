'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { EcoMonDisplay } from '@/components/ecomon/ecomon-display';
import { EcoMonStats } from '@/components/ecomon/ecomon-stats';
import { EcoMonMood } from '@/components/ecomon/ecomon-mood';
import { StatsGrid } from '@/components/dashboard/stats-grid';
import { QuestList } from '@/components/dashboard/quest-list';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { Sidebar } from '@/components/layout/sidebar';
import { useUserStore } from '@/stores/user-store';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { useQuestStore } from '@/stores/quest-store';
import type { EcoMonType } from '@/types/ecomon';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isInitialized, initializeUser } = useUserStore();
  const { ecomon, isHatched, hatchEcoMon } = useEcoMonStore();
  const { refreshDailyQuests } = useQuestStore();

  const [showOnboarding, setShowOnboarding] = useState(false);
  const [ecoMonName, setEcoMonName] = useState('');
  const [selectedType, setSelectedType] = useState<EcoMonType>('plant');

  useEffect(() => {
    if (!isInitialized || !isHatched) {
      setShowOnboarding(true);
    } else {
      refreshDailyQuests();
    }
  }, [isInitialized, isHatched, refreshDailyQuests]);

  const handleStartJourney = () => {
    if (ecoMonName.trim()) {
      initializeUser(selectedType);
      hatchEcoMon(ecoMonName, selectedType);
      refreshDailyQuests();
      setShowOnboarding(false);
    }
  };

  const ecomonTypes: { type: EcoMonType; emoji: string; name: string; description: string }[] = [
    { type: 'plant', emoji: '🌱', name: 'Plant Type', description: 'Nurturing and growth-focused' },
    { type: 'water', emoji: '💧', name: 'Water Type', description: 'Flowing and adaptable' },
    { type: 'tech', emoji: '⚡', name: 'Tech Type', description: 'Innovative and efficient' },
  ];

  if (showOnboarding) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full"
        >
          <Card>
            <CardHeader className="text-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl mb-4"
              >
                🥚
              </motion.div>
              <CardTitle className="text-3xl">Welcome to EcoMon Guardian!</CardTitle>
              <p className="text-white/60 mt-2">
                Create your first EcoMon companion to begin your eco-journey
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Name Input */}
              <div>
                <label className="text-white/80 text-sm mb-2 block">
                  Name your EcoMon
                </label>
                <Input
                  value={ecoMonName}
                  onChange={(e) => setEcoMonName(e.target.value)}
                  placeholder="Enter a name..."
                  className="text-lg"
                />
              </div>

              {/* Type Selection */}
              <div>
                <label className="text-white/80 text-sm mb-3 block">
                  Choose your EcoMon type
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {ecomonTypes.map((type) => (
                    <motion.button
                      key={type.type}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedType(type.type)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedType === type.type
                          ? 'border-emerald-500 bg-emerald-500/20'
                          : 'border-white/10 bg-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className="text-4xl mb-2">{type.emoji}</div>
                      <div className="text-white font-medium text-sm">{type.name}</div>
                      <div className="text-white/60 text-xs mt-1">{type.description}</div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Start Button */}
              <Button
                onClick={handleStartJourney}
                disabled={!ecoMonName.trim()}
                className="w-full"
                size="lg"
                variant="glow"
              >
                Hatch Your EcoMon! 🎉
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      <Sidebar />
      
      <div className="lg:pl-64 p-4 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white">
              Welcome back, Guardian! 👋
            </h1>
            <p className="text-white/60 mt-1">
              Here&apos;s how you and {ecomon?.name} are doing today
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="mb-8">
            <StatsGrid />
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - EcoMon */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardContent className="p-6">
                  <EcoMonDisplay size="xl" />
                </CardContent>
              </Card>
              <EcoMonStats />
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-xl">💚</span>
                    Mood & Affection
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <EcoMonMood />
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Quests & Activity */}
            <div className="lg:col-span-2 space-y-6">
              <QuickActions />
              <QuestList />
              <RecentActivity />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}