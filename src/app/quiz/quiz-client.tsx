"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { questions as allQuestions } from '@/lib/questions';
import type { Question } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Logo } from '@/components/logo';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const TOTAL_QUESTIONS = 30;

// Fisher-Yates shuffle algorithm
const shuffleArray = (array: any[]) => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
};

export default function QuizClient() {
  const router = useRouter();
  const { toast } = useToast();
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(0);
  const [questionTimes, setQuestionTimes] = useState<number[]>([]);

  useEffect(() => {
    setIsClient(true);
    const shuffled = shuffleArray([...allQuestions]);
    setQuizQuestions(shuffled.slice(0, TOTAL_QUESTIONS));
    setQuestionStartTime(Date.now());
  }, []);

  const handleNextQuestion = () => {
    if (selectedOption === null) {
      toast({
        title: "No option selected",
        description: "Please select an answer before proceeding.",
        variant: "destructive",
      });
      return;
    }

    const timeTaken = (Date.now() - questionStartTime) / 1000; // in seconds
    const updatedQuestionTimes = [...questionTimes, timeTaken];
    setQuestionTimes(updatedQuestionTimes);

    const updatedAnswers = [...userAnswers, selectedOption];
    setUserAnswers(updatedAnswers);
    setSelectedOption(null);

    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      setQuestionStartTime(Date.now());
    } else {
      // End of quiz
      const score = updatedAnswers.reduce((acc, answer, index) => {
        if (answer === quizQuestions[index].correctAnswer) {
          return acc + 1;
        }
        return acc;
      }, 0);

      const resultId = `quiz-${Date.now()}`;
      const newResult = {
        id: resultId,
        date: new Date().toISOString(),
        score,
        questions: quizQuestions,
        userAnswers: updatedAnswers,
        questionTimes: updatedQuestionTimes,
      };

      try {
        const history = JSON.parse(sessionStorage.getItem('quizHistory') || '[]');
        history.push(newResult);
        sessionStorage.setItem('quizHistory', JSON.stringify(history));
        sessionStorage.setItem('latestQuizId', resultId);
        router.push('/score');
      } catch (error) {
        console.error("Could not save results to session storage", error);
        toast({
            title: "Error",
            description: "Could not save quiz results. Please try again.",
            variant: "destructive",
        })
      }
    }
  };

  const currentQuestion = useMemo(() => quizQuestions[currentQuestionIndex], [quizQuestions, currentQuestionIndex]);
  const progressValue = useMemo(() => ((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100, [currentQuestionIndex]);
  
  if (!isClient || quizQuestions.length === 0) {
    return (
        <div className="flex h-screen w-full flex-col items-center justify-center gap-4">
            <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">Preparing your quiz...</p>
        </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-500">
        <CardHeader>
          <div className="flex justify-between items-center mb-4">
            <Logo />
            <div className="text-right">
              <p className="text-lg font-bold text-primary">Question {currentQuestionIndex + 1}/{TOTAL_QUESTIONS}</p>
            </div>
          </div>
          <Progress value={progressValue} className="w-full" />
        </CardHeader>
        <CardContent key={currentQuestion.id}>
          <div className="space-y-6">
            <CardTitle className="text-2xl leading-relaxed">{currentQuestion.question}</CardTitle>
            <RadioGroup
              value={selectedOption ?? ""}
              onValueChange={setSelectedOption}
              className="space-y-4"
            >
              {currentQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <RadioGroupItem value={option} id={`option-${index}`} className="h-5 w-5"/>
                  <Label htmlFor={`option-${index}`} className="text-lg cursor-pointer flex-1">{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleNextQuestion}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6"
            disabled={selectedOption === null}
          >
            {currentQuestionIndex < TOTAL_QUESTIONS - 1 ? 'Next Question' : 'Finish Quiz'}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
