'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageUploader } from '@/components/upload/image-uploader';
import { VerificationStatus } from '@/components/upload/verification-status';
import { ProofHistory } from '@/components/upload/proof-history';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { useUserStore } from '@/stores/user-store';
import { PROOF_CATEGORIES } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function UploadPage() {
  const router = useRouter();
  const { isHatched, updateAffection } = useEcoMonStore();
  const { addPoints, addExperience, updateStats } = useUserStore();
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [verificationStatus, setVerificationStatus] = useState<{
    status: 'pending' | 'verifying' | 'verified' | 'failed';
    confidence?: number;
    detectedAction?: string;
    feedback?: string;
    pointsAwarded?: number;
  }>({ status: 'pending' });

  useEffect(() => {
    if (!isHatched) {
      router.push('/dashboard');
    }
  }, [isHatched, router]);

  const handleUpload = async (file: File) => {
    if (!selectedCategory) {
      return;
    }

    setVerificationStatus({ status: 'verifying' });

    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64 = (e.target?.result as string)?.split(',')[1];
        
        const response = await fetch('/api/verify-proof', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: base64,
            category: selectedCategory,
          }),
        });

        const result = await response.json();
        
        setVerificationStatus({
          status: result.verified ? 'verified' : 'failed',
          confidence: result.confidence,
          detectedAction: result.detectedAction,
          feedback: result.feedback,
          pointsAwarded: result.pointsAwarded,
        });

        if (result.verified) {
          addPoints(result.pointsAwarded);
          addExperience(result.pointsAwarded);
          updateStats({ proofsSubmitted: 1 });
          updateAffection(15);
        }
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setVerificationStatus({
        status: 'failed',
        feedback: 'Failed to verify image. Please try again.',
      });
    }
  };

  if (!isHatched) {
    return null;
  }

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
            <h1 className="text-3xl font-bold text-white">
              Upload Eco-Action Proof 📸
            </h1>
            <p className="text-white/60 mt-1">
              Verify your real-world eco-actions and earn bonus points
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Upload Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Category Selection */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Select Action Category</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {PROOF_CATEGORIES.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={cn(
                            'p-4 rounded-xl border-2 transition-all text-left',
                            selectedCategory === category.id
                              ? 'border-emerald-500 bg-emerald-500/20'
                              : 'border-white/10 bg-white/5 hover:border-white/20'
                          )}
                        >
                          <div className="text-2xl mb-2">
                            {category.id === 'recycling' && '♻️'}
                            {category.id === 'planting' && '🌱'}
                            {category.id === 'cleanup' && '🧹'}
                            {category.id === 'transport' && '🚲'}
                            {category.id === 'energy' && '💡'}
                            {category.id === 'water' && '💧'}
                          </div>
                          <div className="text-white font-medium text-sm">{category.label}</div>
                          <div className="text-white/60 text-xs mt-1">{category.description}</div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Image Upload */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Upload Photo</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!selectedCategory ? (
                      <div className="text-center py-8 text-white/60">
                        Please select a category first
                      </div>
                    ) : (
                      <ImageUploader
                        onUpload={handleUpload}
                        isLoading={verificationStatus.status === 'verifying'}
                      />
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Verification Status */}
              {verificationStatus.status !== 'pending' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <VerificationStatus
                    status={verificationStatus.status}
                    confidence={verificationStatus.confidence}
                    detectedAction={verificationStatus.detectedAction}
                    feedback={verificationStatus.feedback}
                    pointsAwarded={verificationStatus.pointsAwarded}
                  />
                </motion.div>
              )}
            </div>

            {/* Sidebar - History */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <ProofHistory />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}