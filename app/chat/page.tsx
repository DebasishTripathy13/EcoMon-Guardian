'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ChatInterface } from '@/components/chat/chat-interface';
import { Sidebar } from '@/components/layout/sidebar';
import { useEcoMonStore } from '@/stores/ecomon-store';

export default function ChatPage() {
  const router = useRouter();
  const { ecomon, isHatched } = useEcoMonStore();

  useEffect(() => {
    if (!isHatched) {
      router.push('/dashboard');
    }
  }, [isHatched, router]);

  if (!isHatched || !ecomon) {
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
              Chat with {ecomon.name} 💬
            </h1>
            <p className="text-white/60 mt-1">
              Ask questions, get eco-tips, and bond with your companion
            </p>
          </motion.div>

          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <ChatInterface />
          </motion.div>
        </div>
      </div>
    </div>
  );
}