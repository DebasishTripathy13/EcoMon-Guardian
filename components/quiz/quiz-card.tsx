'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { QuizQuestion } from '@/types/quiz';
import { cn } from '@/lib/utils';

interface QuizCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onSelectAnswer: (index: number) => void;
  showResult?: boolean;
}

export function QuizCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  showResult = false,
}: QuizCardProps) {
  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/60 text-sm">
              Question {questionNumber} of {totalQuestions}
            </span>
            <span className="text-emerald-400 text-sm font-medium">
              {question.category}
            </span>
          </div>
          <Progress value={(questionNumber / totalQuestions) * 100} />
        </div>

        {/* Question */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-xl text-white font-medium leading-relaxed">
            {question.question}
          </h2>
        </motion.div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correctIndex;
            const showCorrectness = showResult && (isSelected || isCorrect);

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Button
                  variant="secondary"
                  className={cn(
                    'w-full justify-start text-left h-auto py-4 px-4 transition-all',
                    isSelected && !showResult && 'ring-2 ring-emerald-500 bg-emerald-500/20',
                    showResult && isCorrect && 'bg-green-500/20 ring-2 ring-green-500',
                    showResult && isSelected && !isCorrect && 'bg-red-500/20 ring-2 ring-red-500'
                  )}
                  onClick={() => !showResult && onSelectAnswer(index)}
                  disabled={showResult}
                >
                  <span
                    className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0',
                      isSelected && !showResult && 'bg-emerald-500 text-white',
                      !isSelected && !showResult && 'bg-white/10 text-white/60',
                      showResult && isCorrect && 'bg-green-500 text-white',
                      showResult && isSelected && !isCorrect && 'bg-red-500 text-white'
                    )}
                  >
                    {optionLabels[index]}
                  </span>
                  <span className="text-white">{option}</span>
                  {showCorrectness && (
                    <span className="ml-auto text-xl">
                      {isCorrect ? '✅' : isSelected ? '❌' : ''}
                    </span>
                  )}
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Explanation (shown after answering) */}
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20"
          >
            <p className="text-blue-400 text-sm font-medium mb-1">Explanation:</p>
            <p className="text-white/80 text-sm">{question.explanation}</p>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
