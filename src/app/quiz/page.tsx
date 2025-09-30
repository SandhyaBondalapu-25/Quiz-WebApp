import QuizClient from './quiz-client';
import { Suspense } from 'react';

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="flex h-screen w-full items-center justify-center">Loading Quiz...</div>}>
      <QuizClient />
    </Suspense>
  );
}
