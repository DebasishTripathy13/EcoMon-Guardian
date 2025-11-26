'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import { CheckCircle, XCircle, Image as ImageIcon } from 'lucide-react';

interface ProofEntry {
  id: string;
  imageUrl: string;
  category: string;
  verified: boolean;
  confidence: number;
  pointsEarned: number;
  submittedAt: Date;
}

// Mock data for demonstration
const mockHistory: ProofEntry[] = [
  {
    id: '1',
    imageUrl: '/placeholder.jpg',
    category: 'recycling',
    verified: true,
    confidence: 92,
    pointsEarned: 50,
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: '2',
    imageUrl: '/placeholder.jpg',
    category: 'transport',
    verified: true,
    confidence: 85,
    pointsEarned: 50,
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
  {
    id: '3',
    imageUrl: '/placeholder.jpg',
    category: 'planting',
    verified: false,
    confidence: 35,
    pointsEarned: 0,
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 72),
  },
];

const categoryEmoji: Record<string, string> = {
  recycling: '♻️',
  planting: '🌱',
  cleanup: '🧹',
  transport: '🚲',
  energy: '💡',
  water: '💧',
};

export function ProofHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-xl">📸</span>
          Proof History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {mockHistory.length === 0 ? (
          <div className="text-center py-8">
            <ImageIcon className="w-12 h-12 text-white/20 mx-auto mb-3" />
            <p className="text-white/60">No proofs submitted yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {mockHistory.map((proof, index) => (
              <motion.div
                key={proof.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-3 rounded-xl bg-white/5"
              >
                {/* Category Icon */}
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-2xl flex-shrink-0">
                  {categoryEmoji[proof.category] || '📷'}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium capitalize">
                      {proof.category}
                    </span>
                    {proof.verified ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-400" />
                    )}
                  </div>
                  <p className="text-white/60 text-sm">
                    {formatDate(proof.submittedAt)} • {proof.confidence}% confidence
                  </p>
                </div>

                {/* Points */}
                {proof.verified && (
                  <Badge variant="success">
                    +{proof.pointsEarned} pts
                  </Badge>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
