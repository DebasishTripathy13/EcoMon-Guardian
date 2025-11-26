'use client';

import { useState, useEffect, useCallback } from 'react';
import { useQuizStore } from '@/stores/quiz-store';
import { useUserStore } from '@/stores/user-store';
import { useEcoMonStore } from '@/stores/ecomon-store';
import type { Quiz, QuizQuestion } from '@/types/quiz';
import { QUIZ_TIME_LIMIT, POINTS_PER_QUIZ_QUESTION } from '@/lib/constants';

export function useQuiz() {
  const {
    currentQuiz,
    currentQuestionIndex,
    answers,
    timeRemaining,
    isCompleted,
    lastAttemptDate,
    todayCompleted,
    streak,
    setQuiz,
    answerQuestion,
    nextQuestion,
    setTimeRemaining,
    completeQuiz,
    resetQuiz,
    checkDailyLimit,
  } = useQuizStore();

  const { addPoints, addExperience, updateStats } = useUserStore();
  const { updateAffection } = useEcoMonStore();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canTakeQuiz = checkDailyLimit();

  const fetchQuiz = useCallback(async () => {
    if (!canTakeQuiz) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/quiz/generate');
      
      if (!response.ok) {
        throw new Error('Failed to generate quiz');
      }

      const data = await response.json();
      
      const quiz: Quiz = {
        id: `quiz-${Date.now()}`,
        questions: data.questions,
        timeLimit: QUIZ_TIME_LIMIT,
        createdAt: new Date(),
      };

      setQuiz(quiz);
    } catch (err) {
      setError('Failed to load quiz. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [canTakeQuiz, setQuiz]);

  const submitAnswer = useCallback(
    (optionIndex: number) => {
      answerQuestion(optionIndex);
    },
    [answerQuestion]
  );

  const goToNextQuestion = useCallback(() => {
    if (currentQuiz && currentQuestionIndex < currentQuiz.questions.length - 1) {
      nextQuestion();
    }
  }, [currentQuiz, currentQuestionIndex, nextQuestion]);

  const finishQuiz = useCallback(() => {
    if (!currentQuiz) return;

    // Calculate score
    let correctCount = 0;
    for (let i = 0; i < currentQuiz.questions.length; i++) {
      if (answers[i] === currentQuiz.questions[i].correctIndex) {
        correctCount++;
      }
    }

    const score = correctCount * POINTS_PER_QUIZ_QUESTION;

    // Update stores
    addPoints(score);
    addExperience(score);
    updateStats({ quizzesCompleted: 1 });
    updateAffection(10);

    // Complete the quiz
    completeQuiz(score);

    return {
      score,
      correctCount,
      totalQuestions: currentQuiz.questions.length,
      timeTaken: QUIZ_TIME_LIMIT - timeRemaining,
    };
  }, [currentQuiz, answers, timeRemaining, addPoints, addExperience, updateStats, updateAffection, completeQuiz]);

  const getCurrentQuestion = useCallback((): QuizQuestion | null => {
    if (!currentQuiz || currentQuestionIndex >= currentQuiz.questions.length) {
      return null;
    }
    return currentQuiz.questions[currentQuestionIndex];
  }, [currentQuiz, currentQuestionIndex]);

  const isLastQuestion = currentQuiz
    ? currentQuestionIndex === currentQuiz.questions.length - 1
    : false;

  return {
    currentQuiz,
    currentQuestionIndex,
    answers,
    timeRemaining,
    isCompleted,
    todayCompleted,
    streak,
    isLoading,
    error,
    canTakeQuiz,
    isLastQuestion,
    fetchQuiz,
    submitAnswer,
    goToNextQuestion,
    finishQuiz,
    getCurrentQuestion,
    setTimeRemaining,
    resetQuiz,
  };
}
