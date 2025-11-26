'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { EVOLUTION_PATHS } from '@/types/ecomon';
import { ChatBubble } from './chat-bubble';
import { ChatInput } from './chat-input';
import { TypingIndicator } from './typing-indicator';
import { Card } from '@/components/ui/card';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function ChatInterface() {
  const { ecomon, updateAffection } = useEcoMonStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const evolutionPath = EVOLUTION_PATHS.find((p) => p.type === ecomon?.type);
  const stageInfo = evolutionPath?.stages.find((s) => s.stage === ecomon?.stage);

  useEffect(() => {
    // Add welcome message on first load
    if (messages.length === 0 && ecomon) {
      const welcomeMessage: Message = {
        id: 'welcome',
        role: 'assistant',
        content: `Hello! I'm ${ecomon.name}, your ${stageInfo?.name || 'EcoMon'} companion! ${stageInfo?.emoji} How can I help you on your eco-journey today?`,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [ecomon, stageInfo]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading || !ecomon) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: content,
          ecoMonType: ecomon.type,
          conversationHistory: messages.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            content: m.content,
          })),
        }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.response || "I'm having trouble thinking right now. Let's chat again soon!",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      
      // Increase affection for chatting
      updateAffection(2);
    } catch {
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: "Oops! Something went wrong. Don't worry, I'm still here for you! 💚",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!ecomon) return null;

  return (
    <Card className="flex flex-col h-[calc(100vh-12rem)] max-h-[800px]">
      {/* Chat Header */}
      <div className="p-4 border-b border-white/10 flex items-center gap-3">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-4xl"
        >
          {stageInfo?.emoji || '🌱'}
        </motion.div>
        <div>
          <h2 className="text-white font-semibold">{ecomon.name}</h2>
          <p className="text-white/60 text-sm">
            {ecomon.mood === 'happy' ? 'Feeling great!' : ecomon.mood === 'excited' ? 'Super excited!' : 'Ready to chat'}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message.content}
              isUser={message.role === 'user'}
              timestamp={message.timestamp}
              ecoMonEmoji={stageInfo?.emoji || '🌱'}
            />
          ))}
        </AnimatePresence>

        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-white/10">
        <ChatInput onSend={sendMessage} disabled={isLoading} />
      </div>
    </Card>
  );
}
