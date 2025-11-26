'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QuizCard } from '@/components/quiz/quiz-card';
import { QuizTimer } from '@/components/quiz/quiz-timer';
import { QuizResults } from '@/components/quiz/quiz-results';
import { DailyLimitModal } from '@/components/quiz/daily-limit-modal';
import { LoadingSpinner } from '@/components/common/loading-spinner';
import { useQuizStore } from '@/stores/quiz-store';
import { useUserStore } from '@/stores/user-store';
import { useEcoMonStore } from '@/stores/ecomon-store';
import type { Quiz, QuizQuestion } from '@/types/quiz';
import { QUIZ_TIME_LIMIT, POINTS_PER_QUIZ_QUESTION } from '@/lib/constants';
import { Brain, Zap } from 'lucide-react';

export default function QuizPage() {
  const router = useRouter();
  const { isHatched, updateAffection } = useEcoMonStore();
  const { addPoints, addExperience, updateStats } = useUserStore();
  const {
    currentQuiz,
    currentQuestionIndex,
    answers,
    timeRemaining,
    isCompleted,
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

  const [isLoading, setIsLoading] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [quizResult, setQuizResult] = useState<{
    score: number;
    correctCount: number;
    totalQuestions: number;
    timeTaken: number;
  } | null>(null);

  useEffect(() => {
    if (!isHatched) {
      router.push('/dashboard');
      return;
    }

    // Check if user already took quiz today
    const canTake = checkDailyLimit();
    if (!canTake && !isCompleted) {
      setShowLimitModal(true);
    }
  }, [isHatched, router, checkDailyLimit, isCompleted]);

  const fetchQuiz = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/quiz/generate');
      const data = await response.json();

      const quiz: Quiz = {
        id: `quiz-${Date.now()}`,
        questions: data.questions,
        timeLimit: QUIZ_TIME_LIMIT,
        createdAt: new Date(),
      };

      setQuiz(quiz);
    } catch (error) {
      console.error('Failed to fetch quiz:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTimeUp = useCallback(() => {
    finishQuiz();
  }, []);

  const finishQuiz = () => {
    if (!currentQuiz) return;

    let correctCount = 0;
    for (let i = 0; i < currentQuiz.questions.length; i++) {
      if (answers[i] === currentQuiz.questions[i].correctIndex) {
        correctCount++;
      }
    }

    const score = correctCount * POINTS_PER_QUIZ_QUESTION;
    const timeTaken = QUIZ_TIME_LIMIT - timeRemaining;

    // Update stores
    addPoints(score);
    addExperience(score);
    updateStats({ quizzesCompleted: 1 });
    updateAffection(10);

    // Complete the quiz in store
    completeQuiz(score);

    setQuizResult({
      score,
      correctCount,
      totalQuestions: currentQuiz.questions.length,
      timeTaken,
    });
  };

  const handleAnswer = (optionIndex: number) => {
    answerQuestion(optionIndex);
  };

  const handleNext = () => {
    if (currentQuiz && currentQuestionIndex === currentQuiz.questions.length - 1) {
      finishQuiz();
    } else {
      nextQuestion();
    }
  };

  const currentQuestion: QuizQuestion | undefined = currentQuiz?.questions[currentQuestionIndex];

  if (!isHatched) {
    return null;
  }

  // Show results if completed
  if (isCompleted && quizResult) {
    return (
      <div className="min-h-screen pt-16">
        <Sidebar />
        <div className="lg:pl-64 p-4 lg:p-8">
          <div className="max-w-2xl mx-auto">
            <QuizResults
              score={quizResult.score}
              totalQuestions={quizResult.totalQuestions}
              correctAnswers={quizResult.correctCount}
              timeTaken={quizResult.timeTaken}
              pointsEarned={quizResult.score}
              streak={streak}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      <Sidebar />
      
      <div className="lg:pl-64 p-4 lg:p-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Brain className="w-8 h-8 text-purple-400" />
              Daily Eco Quiz
            </h1>
            <p className="text-white/60 mt-1">
              Test your eco-knowledge and earn points!
            </p>
          </motion.div>

          {/* Quiz Content */}
          {!currentQuiz ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardContent className="p-8 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-6xl mb-6"
                  >
                    🧠
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    Ready for Today&apos;s Challenge?
                  </h2>
                  <p className="text-white/60 mb-6">
                    Answer 5 eco-questions in 60 seconds. 
                    Earn up to 100 points and build your streak!
                  </p>
                  
                  <div className="flex items-center justify-center gap-4 mb-8">
                    <div className="px-4 py-2 rounded-lg bg-white/5">
                      <span className="text-white/60 text-sm">Questions</span>
                      <p className="text-white font-bold">5</p>
                    </div>
                    <div className="px-4 py-2 rounded-lg bg-white/5">
                      <span className="text-white/60 text-sm">Time</span>
                      <p className="text-white font-bold">60s</p>
                    </div>
                    <div className="px-4 py-2 rounded-lg bg-white/5">
                      <span className="text-white/60 text-sm">Max Points</span>
                      <p className="text-white font-bold">100</p>
                    </div>
                  </div>

                  {streak > 0 && (
                    <div className="mb-6 p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
                      <div className="flex items-center justify-center gap-2">
                        <Zap className="w-5 h-5 text-orange-400" />
                        <span className="text-orange-400 font-medium">
                          {streak} day streak! Keep it going!
                        </span>
                      </div>
                    </div>
                  )}

                  <Button
                    onClick={fetchQuiz}
                    disabled={isLoading}
                    size="lg"
                    variant="glow"
                  >
                    {isLoading ? (
                      <>
                        <LoadingSpinner size="sm" className="mr-2" />
                        Generating Quiz...
                      </>
                    ) : (
                      'Start Quiz'
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Timer */}
              <div className="flex justify-between items-center">
                <QuizTimer
                  initialTime={QUIZ_TIME_LIMIT}
                  onTimeUp={handleTimeUp}
                />
                <div className="text-white/60">
                  Question {currentQuestionIndex + 1} of {currentQuiz.questions.length}
                </div>
              </div>

              {/* Question Card */}
              {currentQuestion && (
                <QuizCard
                  question={currentQuestion}
                  questionNumber={currentQuestionIndex + 1}
                  totalQuestions={currentQuiz.questions.length}
                  selectedAnswer={answers[currentQuestionIndex] ?? null}
                  onSelectAnswer={handleAnswer}
                />
              )}

              {/* Next Button */}
              <Button
                onClick={handleNext}
                disabled={answers[currentQuestionIndex] === undefined}
                className="w-full"
                size="lg"
              >
                {currentQuestionIndex === currentQuiz.questions.length - 1
                  ? 'Finish Quiz'
                  : 'Next Question'}
              </Button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Daily Limit Modal */}
      <DailyLimitModal
        isOpen={showLimitModal}
        onClose={() => {
          setShowLimitModal(false);
          router.push('/dashboard');
        }}
        streak={streak}
      />
    </div>
  );
}