'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VerificationStatusProps {
  status: 'pending' | 'verifying' | 'verified' | 'failed';
  confidence?: number;
  detectedAction?: string;
  feedback?: string;
  pointsAwarded?: number;
}

export function VerificationStatus({
  status,
  confidence,
  detectedAction,
  feedback,
  pointsAwarded,
}: VerificationStatusProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className={cn(
        'border-2',
        status === 'verified' && 'border-emerald-500/50 bg-emerald-500/5',
        status === 'failed' && 'border-red-500/50 bg-red-500/5',
        status === 'verifying' && 'border-blue-500/50 bg-blue-500/5',
        status === 'pending' && 'border-white/20'
      )}>
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            {/* Status Icon */}
            <div className={cn(
              'w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0',
              status === 'verified' && 'bg-emerald-500/20',
              status === 'failed' && 'bg-red-500/20',
              status === 'verifying' && 'bg-blue-500/20',
              status === 'pending' && 'bg-white/10'
            )}>
              {status === 'verified' && <CheckCircle className="w-6 h-6 text-emerald-400" />}
              {status === 'failed' && <XCircle className="w-6 h-6 text-red-400" />}
              {status === 'verifying' && (
                <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />
              )}
              {status === 'pending' && <div className="w-3 h-3 rounded-full bg-white/40" />}
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-semibold">
                  {status === 'verified' && 'Verification Successful!'}
                  {status === 'failed' && 'Verification Failed'}
                  {status === 'verifying' && 'Analyzing Image...'}
                  {status === 'pending' && 'Awaiting Verification'}
                </h3>
                {status === 'verified' && pointsAwarded && (
                  <Badge variant="gold" className="text-lg px-3 py-1">
                    +{pointsAwarded} pts
                  </Badge>
                )}
              </div>

              {status === 'verifying' && (
                <div className="space-y-2">
                  <p className="text-white/60 text-sm">
                    Our AI is analyzing your eco-action photo...
                  </p>
                  <Progress value={66} indicatorClassName="bg-blue-500" />
                </div>
              )}

              {(status === 'verified' || status === 'failed') && (
                <div className="space-y-3">
                  {detectedAction && (
                    <p className="text-white/80 text-sm">
                      <span className="text-white/60">Detected: </span>
                      {detectedAction}
                    </p>
                  )}
                  
                  {confidence !== undefined && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Confidence</span>
                        <span className="text-white">{confidence}%</span>
                      </div>
                      <Progress
                        value={confidence}
                        indicatorClassName={cn(
                          confidence >= 80 ? 'bg-emerald-500' :
                          confidence >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                        )}
                      />
                    </div>
                  )}

                  {feedback && (
                    <p className="text-white/60 text-sm mt-2">{feedback}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
