export type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  difficulty?: "easy" | "medium" | "hard";
  reasoning?: string;
};

export type QuizResult = {
  id: string;
  date: string;
  score: number;
  questions: Question[];
  userAnswers: (string | null)[];
  questionTimes: number[];
};
