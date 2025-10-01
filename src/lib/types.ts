export type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

export type UserAnswer = {
  questionId: number;
  answer: string;
  isCorrect: boolean;
  timeTaken: number; // in seconds
};

export type QuizResult = {
  id: string; // Unique ID for this quiz attempt
  studentName: string;
  score: number;
  totalQuestions: number;
  answers: UserAnswer[];
  questions: Question[];
  date: string;
};
