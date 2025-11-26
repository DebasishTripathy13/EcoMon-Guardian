'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Quiz, QuizQuestion, QuizAttempt } from '@/types/quiz';

interface QuizState {
  currentQuiz: Quiz | null;
  currentQuestionIndex: number;
  answers: number[];
  timeRemaining: number;
  isCompleted: boolean;
  lastAttemptDate: string | null;
  todayCompleted: boolean;
  streak: number;
  attempts: QuizAttempt[];
  
  // Actions
  setQuiz: (quiz: Quiz) => void;
  answerQuestion: (optionIndex: number) => void;
  nextQuestion: () => void;
  setTimeRemaining: (time: number) => void;
  completeQuiz: (score: number) => void;
  resetQuiz: () => void;
  checkDailyLimit: () => boolean;
  incrementStreak: () => void;
  resetStreak: () => void;
}

const getToday = () => new Date().toISOString().split('T')[0];

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      currentQuiz: null,
      currentQuestionIndex: 0,
      answers: [],
      timeRemaining: 60,
      isCompleted: false,
      lastAttemptDate: null,
      todayCompleted: false,
      streak: 0,
      attempts: [],

      setQuiz: (quiz: Quiz) => {
        set({
          currentQuiz: quiz,
          currentQuestionIndex: 0,
          answers: [],
          timeRemaining: quiz.timeLimit,
          isCompleted: false,
        });
      },

      answerQuestion: (optionIndex: number) => {
        const { answers, currentQuestionIndex } = get();
        const newAnswers = [...answers];
        newAnswers[currentQuestionIndex] = optionIndex;
        set({ answers: newAnswers });
      },

      nextQuestion: () => {
        const { currentQuestionIndex, currentQuiz } = get();
        if (currentQuiz && currentQuestionIndex < currentQuiz.questions.length - 1) {
          set({ currentQuestionIndex: currentQuestionIndex + 1 });
        }
      },

      setTimeRemaining: (time: number) => {
        set({ timeRemaining: time });
      },

      completeQuiz: (score: number) => {
        const { currentQuiz, answers, timeRemaining, streak } = get();
        const today = getToday();
        
        if (currentQuiz) {
          const attempt: QuizAttempt = {
            quizId: currentQuiz.id,
            userId: 'current-user',
            answers,
            score,
            maxScore: currentQuiz.questions.length * 20,
            timeTaken: currentQuiz.timeLimit - timeRemaining,
            completedAt: new Date(),
          };

          set({
            isCompleted: true,
            lastAttemptDate: today,
            todayCompleted: true,
            streak: streak + 1,
            attempts: [...get().attempts, attempt],
          });
        }
      },

      resetQuiz: () => {
        set({
          currentQuiz: null,
          currentQuestionIndex: 0,
          answers: [],
          timeRemaining: 60,
          isCompleted: false,
        });
      },

      checkDailyLimit: () => {
        const { lastAttemptDate } = get();
        const today = getToday();
        
        if (lastAttemptDate === today) {
          return false; // Already completed today
        }
        
        // Reset todayCompleted if it's a new day
        if (lastAttemptDate !== today) {
          set({ todayCompleted: false });
        }
        
        return true; // Can take quiz
      },

      incrementStreak: () => {
        const { streak } = get();
        set({ streak: streak + 1 });
      },

      resetStreak: () => {
        set({ streak: 0 });
      },
    }),
    {
      name: 'ecomon-quiz-store',
    }
  )
);
