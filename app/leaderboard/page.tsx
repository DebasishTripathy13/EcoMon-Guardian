'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LeaderboardTable } from '@/components/leaderboard/leaderboard-table';
import { RankCard } from '@/components/leaderboard/rank-card';
import { UserRankBadge } from '@/components/leaderboard/user-rank-badge';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { useUserStore } from '@/stores/user-store';
import type { LeaderboardEntry } from '@/types/user';
import { Trophy } from 'lucide-react';

// Mock leaderboard data
const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, userId: 'user1', username: 'EcoMaster123', points: 15420, level: 25, ecoMonType: 'plant', ecoMonStage: 3 },
  { rank: 2, userId: 'user2', username: 'GreenWarrior', points: 12850, level: 22, ecoMonType: 'water', ecoMonStage: 3 },
  { rank: 3, userId: 'user3', username: 'NatureNinja', points: 11200, level: 20, ecoMonType: 'tech', ecoMonStage: 3 },
  { rank: 4, userId: 'user4', username: 'EcoHero99', points: 9800, level: 18, ecoMonType: 'plant', ecoMonStage: 2 },
  { rank: 5, userId: 'user5', username: 'PlanetSaver', points: 8500, level: 16, ecoMonType: 'water', ecoMonStage: 2 },
  { rank: 6, userId: 'user6', username: 'GreenThumb42', points: 7200, level: 14, ecoMonType: 'plant', ecoMonStage: 2 },
  { rank: 7, userId: 'user7', username: 'EcoExplorer', points: 6100, level: 12, ecoMonType: 'tech', ecoMonStage: 2 },
  { rank: 8, userId: 'user8', username: 'SustainableSam', points: 5400, level: 11, ecoMonType: 'water', ecoMonStage: 2 },
  { rank: 9, userId: 'user9', username: 'RecycleKing', points: 4800, level: 10, ecoMonType: 'plant', ecoMonStage: 1 },
  { rank: 10, userId: 'user10', username: 'EarthGuardian', points: 4200, level: 9, ecoMonType: 'tech', ecoMonStage: 1 },
];

export default function LeaderboardPage() {
  const router = useRouter();
  const { ecomon, isHatched } = useEcoMonStore();
  const { user } = useUserStore();

  useEffect(() => {
    if (!isHatched) {
      router.push('/dashboard');
    }
  }, [isHatched, router]);

  if (!isHatched || !ecomon || !user) {
    return null;
  }

  // Add current user to leaderboard if not present
  const leaderboardWithUser = [...mockLeaderboard];
  const userEntry: LeaderboardEntry = {
    rank: user.stats.rank,
    userId: user.id,
    username: user.username,
    points: user.points,
    level: user.level,
    ecoMonType: ecomon.type,
    ecoMonStage: ecomon.stage,
  };

  // Insert user at their rank position
  if (!leaderboardWithUser.find((e) => e.userId === user.id)) {
    leaderboardWithUser.push(userEntry);
    leaderboardWithUser.sort((a, b) => b.points - a.points);
    leaderboardWithUser.forEach((entry, index) => {
      entry.rank = index + 1;
    });
  }

  const top3 = leaderboardWithUser.slice(0, 3);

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
                  <Trophy className="w-8 h-8 text-yellow-400" />
                  Leaderboard
                </h1>
                <p className="text-white/60 mt-1">
                  See how you rank among eco-guardians worldwide
                </p>
              </div>
              <UserRankBadge rank={user.stats.rank} previousRank={user.stats.rank + 2} />
            </div>
          </motion.div>

          {/* Top 3 Podium */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <h2 className="text-xl font-semibold text-white mb-4">🏆 Top 3 Guardians</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {top3.map((entry, index) => (
                <RankCard
                  key={entry.userId}
                  rank={entry.rank}
                  username={entry.username}
                  points={entry.points}
                  ecoMonEmoji={
                    entry.ecoMonType === 'plant' ? '🌱' :
                    entry.ecoMonType === 'water' ? '💧' : '⚡'
                  }
                  previousRank={entry.rank}
                />
              ))}
            </div>
          </motion.div>

          {/* Full Leaderboard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Tabs defaultValue="all-time">
              <TabsList className="mb-6">
                <TabsTrigger value="weekly">This Week</TabsTrigger>
                <TabsTrigger value="monthly">This Month</TabsTrigger>
                <TabsTrigger value="all-time">All Time</TabsTrigger>
              </TabsList>

              <TabsContent value="weekly">
                <LeaderboardTable
                  entries={leaderboardWithUser.slice(0, 20)}
                  currentUserId={user.id}
                />
              </TabsContent>

              <TabsContent value="monthly">
                <LeaderboardTable
                  entries={leaderboardWithUser.slice(0, 20)}
                  currentUserId={user.id}
                />
              </TabsContent>

              <TabsContent value="all-time">
                <LeaderboardTable
                  entries={leaderboardWithUser.slice(0, 20)}
                  currentUserId={user.id}
                />
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </div>
  );
}