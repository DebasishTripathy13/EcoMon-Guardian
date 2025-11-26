export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
}

export interface Quiz {
  id: string;
  questions: QuizQuestion[];
  timeLimit: number; // in seconds
  createdAt: Date;
}

export interface QuizAttempt {
  quizId: string;
  userId: string;
  answers: number[];
  score: number;
  maxScore: number;
  timeTaken: number;
  completedAt: Date;
}

export interface QuizState {
  currentQuiz: Quiz | null;
  currentQuestionIndex: number;
  answers: number[];
  timeRemaining: number;
  isCompleted: boolean;
  lastAttemptDate: string | null;
  todayCompleted: boolean;
  streak: number;
}

export interface DailyQuizResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  pointsEarned: number;
  newStreak: number;
  nextQuizAvailable: Date;
}
