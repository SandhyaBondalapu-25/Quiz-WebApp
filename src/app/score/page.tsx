import ScoreClient from './score-client';
import { Suspense } from 'react';

export default function ScorePage() {
  return (
    <Suspense fallback={<div className="flex h-screen w-full items-center justify-center">Loading Score...</div>}>
      <ScoreClient />
    </Suspense>
  );
}
