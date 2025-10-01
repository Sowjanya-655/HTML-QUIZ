import { Suspense } from 'react';
import { quizQuestions } from '@/lib/questions';
import { QuizClient } from './quiz-client';
import { Skeleton } from '@/components/ui/skeleton';

function QuizLoading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-8">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={<QuizLoading />}>
      <QuizClient questions={quizQuestions} />
    </Suspense>
  );
}
