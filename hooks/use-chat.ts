'use client';

import { useState, useCallback } from 'react';
import { useEcoMonStore } from '@/stores/ecomon-store';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { ecomon, updateAffection } = useEcoMonStore();

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading || !ecomon) return;

      const userMessage: Message = {
        id: `user-${Date.now()}`,
        role: 'user',
        content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setError(null);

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

        if (!response.ok) {
          throw new Error('Failed to get response');
        }

        const data = await response.json();

        const assistantMessage: Message = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.response || "I'm having trouble right now. Let's chat again soon!",
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
        updateAffection(2);
      } catch (err) {
        setError('Failed to send message. Please try again.');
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
    },
    [ecomon, messages, isLoading, updateAffection]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
  };
}
