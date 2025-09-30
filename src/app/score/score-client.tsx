"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import type { QuizResults } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle, XCircle, RefreshCw, Home, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';

export default function ScoreClient() {
  const router = useRouter();
  const [results, setResults] = useState<QuizResults | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    try {
      const savedResults = sessionStorage.getItem('quizResults');
      if (savedResults) {
        setResults(JSON.parse(savedResults));
      } else {
        router.replace('/'); // No results, go home
      }
    } catch (error) {
      console.error("Could not parse quiz results", error);
      router.replace('/');
    }
  }, [router]);

  const scorePercentage = results ? (results.score / results.questions.length) * 100 : 0;
  
  const getFeedback = () => {
    if (scorePercentage === 100) return "Perfect Score! You're an HTML master!";
    if (scorePercentage >= 80) return "Excellent work! You really know your stuff.";
    if (scorePercentage >= 60) return "Good job! A little more practice and you'll be an expert.";
    if (scorePercentage >= 40) return "Not bad, but there's room for improvement. Keep studying!";
    return "Keep trying! Practice makes perfect.";
  };

  const chartData = useMemo(() => {
    if (!results) return [];
    return results.questions.map((q, i) => ({
      name: `Q${i + 1}`,
      time: results.questionTimes[i],
    }));
  }, [results]);

  if (!isClient || !results) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading results...</p>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4 sm:p-8">
      <Card className="w-full max-w-4xl shadow-2xl animate-in fade-in zoom-in-95 duration-500">
        <CardHeader className="text-center items-center space-y-4">
          <Logo />
          <CardTitle className="text-4xl font-bold">Quiz Complete!</CardTitle>
          <CardDescription className="text-lg">{getFeedback()}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="text-center">
              <p className="text-muted-foreground text-lg">Your Score</p>
              <p className="text-8xl font-bold text-primary">
                {results.score}<span className="text-5xl text-muted-foreground">/{results.questions.length}</span>
              </p>
              <p className="text-4xl font-semibold mt-2">{scorePercentage.toFixed(0)}%</p>
            </div>
            <div className="h-64">
                <h3 className="text-xl font-semibold text-center mb-4">Time per Question (seconds)</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="name" stroke="hsl(var(--foreground))" fontSize={12} />
                        <YAxis stroke="hsl(var(--foreground))" fontSize={12} />
                        <Tooltip
                            contentStyle={{
                                background: "hsl(var(--background))",
                                border: "1px solid hsl(var(--border))",
                                color: "hsl(var(--foreground))"
                            }}
                            cursor={{ fill: 'hsl(var(--accent))', opacity: 0.2 }}
                        />
                        <Legend wrapperStyle={{fontSize: "14px"}}/>
                        <Bar dataKey="time" fill="hsl(var(--primary))" name="Time (s)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
          </div>


          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-center">Review Your Answers</h3>
            <Accordion type="single" collapsible className="w-full">
              {results.questions.map((question, index) => {
                const userAnswer = results.userAnswers[index];
                const isCorrect = userAnswer === question.correctAnswer;
                const timeTaken = results.questionTimes[index];
                return (
                  <AccordionItem value={`item-${index}`} key={question.id}>
                    <AccordionTrigger className="text-left hover:no-underline text-base">
                      <div className="flex items-center gap-3 w-full">
                        {isCorrect ? <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> : <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />}
                        <span className="flex-1">{index + 1}. {question.question}</span>
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground ml-4">
                            <Clock className="h-4 w-4" />
                            <span>{timeTaken.toFixed(1)}s</span>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-2 pl-10">
                      <p className={cn("p-2 rounded-md text-sm", isCorrect ? "bg-green-100 dark:bg-green-900/50" : "bg-red-100 dark:bg-red-900/50")}>
                        Your answer: <span className="font-semibold">{userAnswer || 'Not answered'}</span>
                      </p>
                      {!isCorrect && (
                        <p className="p-2 rounded-md bg-blue-100 dark:bg-blue-900/50 text-sm">
                          Correct answer: <span className="font-semibold">{question.correctAnswer}</span>
                        </p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4 p-6 bg-muted/50 border-t">
            <Button size="lg" className="w-full" variant="outline" onClick={() => router.push('/')}>
              <Home className="mr-2 h-5 w-5"/>
              Back to Home
            </Button>
            <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => router.push('/quiz')}>
                <RefreshCw className="mr-2 h-5 w-5" />
                Try Again
            </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
