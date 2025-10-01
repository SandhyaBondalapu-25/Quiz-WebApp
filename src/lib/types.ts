export type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  category: "HTML Basics" | "Forms & Input" | "Semantic Tags" | "Media & Attributes" | "Structure & Document";
  difficulty?: "easy" | "medium" | "hard";
  reasoning?: string;
  explanation?: string;
};

export type QuizResult = {
  id: string;
  name: string;
  date: string;
  score: number;
  totalQuestions: number;
  questions: Question[];
  userAnswers: (string | null)[];
  questionTimes: number[];
  disqualificationReason?: string;
};
