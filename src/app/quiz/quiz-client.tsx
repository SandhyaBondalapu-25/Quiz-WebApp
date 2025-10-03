"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { questions as allQuestions } from '@/lib/questions';
import type { Question } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Logo } from '@/components/logo';
import { ArrowRight, LoaderCircle, ShieldAlert, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const TOTAL_QUESTIONS = 30;
const QUIZ_DURATION_SECONDS = 30 * 60; // 30 minutes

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
  const [isDisqualified, setIsDisqualified] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const tabSwitchCount = useRef(0);
  const quizEndedRef = useRef(false);
  const [studentName, setStudentName] = useState('');
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION_SECONDS);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);


  const endQuiz = useCallback((disqualificationReason?: string) => {
    if (quizEndedRef.current) return;
    quizEndedRef.current = true;
    
    // Stop timer
    if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
    }
   
    const finalAnswers = [...userAnswers];
    const finalTimes = [...questionTimes];
    
    if (finalAnswers.length < quizQuestions.length) {
      if(finalAnswers.length < currentQuestionIndex) {
        while(finalAnswers.length < currentQuestionIndex) {
          finalAnswers.push(null);
          finalTimes.push(0);
        }
      }
      if (selectedOption) {
        finalAnswers[currentQuestionIndex] = selectedOption;
        finalTimes[currentQuestionIndex] = (Date.now() - questionStartTime) / 1000;
      } else {
         finalAnswers[currentQuestionIndex] = null;
         finalTimes[currentQuestionIndex] = 0;
      }
    }

    const score = finalAnswers.reduce((acc, answer, index) => {
      if (index < quizQuestions.length && answer === quizQuestions[index].correctAnswer) {
        return acc + 1;
      }
      return acc;
    }, 0);

    const resultId = `quiz-${Date.now()}`;
    const newResult = {
      id: resultId,
      name: studentName,
      date: new Date().toISOString(),
      score,
      totalQuestions: TOTAL_QUESTIONS,
      questions: quizQuestions,
      userAnswers: finalAnswers,
      questionTimes: finalTimes,
      disqualificationReason,
    };

    try {
      const history = JSON.parse(sessionStorage.getItem('quizHistory') || '[]');
      history.push(newResult);
      sessionStorage.setItem('quizHistory', JSON.stringify(history));
      sessionStorage.setItem('latestQuizId', resultId);
      
      const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
      leaderboard.push({ name: studentName, score, date: newResult.date, totalQuestions: TOTAL_QUESTIONS });
      leaderboard.sort((a: { score: number; }, b: { score: number; }) => b.score - a.score);
      localStorage.setItem('leaderboard', JSON.stringify(leaderboard.slice(0, 10)));

      router.push('/score');
    } catch (error) {
      console.error("Could not save results", error);
      toast({
          title: "Error",
          description: "Could not save quiz results. Please try again.",
          variant: "destructive",
      })
    }
  }, [userAnswers, questionTimes, selectedOption, quizQuestions, questionStartTime, currentQuestionIndex, router, toast, studentName]);


  useEffect(() => {
    const name = sessionStorage.getItem('studentName');
    if (!name) {
      router.replace('/');
    } else {
      setStudentName(name);
    }
    setIsClient(true);
    
    const shuffled = shuffleArray([...allQuestions]);
    const questionsWithExplanations = shuffled.slice(0, TOTAL_QUESTIONS).map(q => ({...q, explanation: q.explanation || 'No explanation available.'}));
    setQuizQuestions(questionsWithExplanations);
    setQuestionStartTime(Date.now());
    setUserAnswers([]);
    setQuestionTimes([]);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);

  }, [router, toast]);

    useEffect(() => {
    if (isClient && !isDisqualified) {
      timerIntervalRef.current = setInterval(() => {
        setTimeLeft(prevTime => {
          if (prevTime <= 1) {
            if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
            endQuiz("Time ran out.");
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient, isDisqualified]);
  
  const currentQuestion = useMemo(() => quizQuestions[currentQuestionIndex], [quizQuestions, currentQuestionIndex]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && !quizEndedRef.current) {
        tabSwitchCount.current += 1;
        if(tabSwitchCount.current === 1) {
            setShowWarning(true);
        } else if (tabSwitchCount.current > 1) {
            setIsDisqualified(true);
             endQuiz('Switched tabs during the quiz.');
        }
      }
    };
    
    const handleKeyDown = (e: KeyboardEvent) => {
        if(isDisqualified || !quizQuestions[currentQuestionIndex]) return;
        
        if (e.key === 'Enter') {
            e.preventDefault();
            document.getElementById('next-btn')?.click();
        } else if (['1', '2', '3', '4'].includes(e.key)) {
            e.preventDefault();
            const optionIndex = parseInt(e.key) - 1;
            if (optionIndex < quizQuestions[currentQuestionIndex].options.length) {
                setSelectedOption(quizQuestions[currentQuestionIndex].options[optionIndex]);
            }
        }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [endQuiz, isDisqualified, currentQuestionIndex, quizQuestions]);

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
    const nextUserAnswers = [...userAnswers, selectedOption];
    const nextQuestionTimes = [...questionTimes, timeTaken];
    
    setUserAnswers(nextUserAnswers);
    setQuestionTimes(nextQuestionTimes);
    setSelectedOption(null);

    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      setQuestionStartTime(Date.now());
    } else {
      endQuiz();
    }
  };

  const progressValue = useMemo(() => ((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100, [currentQuestionIndex]);
  const formattedTime = useMemo(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }, [timeLeft]);
  
  if (!isClient || quizQuestions.length === 0 || !studentName) {
    return (
        <div className="flex h-screen w-full flex-col items-center justify-center gap-4">
            <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">Preparing your quiz...</p>
        </div>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-muted/40" onCopy={(e) => e.preventDefault()}>
       <AlertDialog open={showWarning} onOpenChange={setShowWarning}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2"><ShieldAlert className="h-6 w-6 text-amber-500" />Tab Switch Warning</AlertDialogTitle>
            <AlertDialogDescription>
              If you switch tabs again during the quiz, you will be immediately disqualified.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowWarning(false)}>I Understand</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={isDisqualified}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2"><ShieldAlert className="h-6 w-6 text-destructive" />Quiz Disqualified</AlertDialogTitle>
            <AlertDialogDescription>
              You have been disqualified. Your current progress will be saved, and you will be redirected to the score page.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => endQuiz('Disqualified by user action.')}>View Results</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Card className="w-full max-w-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-500 select-none">
        <CardHeader>
          <div className="flex justify-between items-center mb-4">
            <Logo />
            <div className="flex items-center gap-4">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline" size="sm">Rules & Restrictions</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                        <DialogTitle className="flex items-center gap-2"><ShieldAlert />Anti-Cheating Rules</DialogTitle>
                        <DialogDescription asChild>
                          <div className="pt-4">
                            <div>To ensure a fair and accurate assessment of your knowledge, please adhere to the following rules:</div>
                            <ul className="list-disc pl-5 mt-2 space-y-2">
                                <li>Remain in the browser tab for the entire duration of the quiz.</li>
                                <li>You will receive one warning. A second tab switch will result in immediate disqualification.</li>
                                <li>Copying and pasting is disabled.</li>
                            </ul>
                            <div className="mt-4 font-semibold">Good luck!</div>
                          </div>
                        </DialogDescription>
                        </DialogHeader>
                    </DialogContent>
                </Dialog>
                 <div className="flex items-center gap-2 font-mono text-lg font-bold text-destructive tabular-nums">
                    <Clock className="h-5 w-5" />
                    <span>{formattedTime}</span>
                </div>
                <div className="text-right">
                <p className="text-lg font-bold text-primary">Question {currentQuestionIndex + 1}/{TOTAL_QUESTIONS}</p>
                </div>
            </div>
          </div>
          <Progress value={progressValue} className="w-full" />
        </CardHeader>
        <CardContent key={currentQuestion.id}>
          <div className="space-y-6">
             <div className="text-sm font-medium text-muted-foreground bg-secondary/50 border border-border rounded-full px-3 py-1 w-fit">{currentQuestion.category}</div>
            <h2 className="text-2xl font-bold leading-relaxed">{currentQuestion.question}</h2>
            <RadioGroup
              value={selectedOption ?? ""}
              onValueChange={setSelectedOption}
              className="space-y-4"
              disabled={isDisqualified}
            >
              {currentQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <RadioGroupItem value={option} id={`option-${index}`} className="h-5 w-5"/>
                  <Label htmlFor={`option-${index}`} className="text-lg cursor-pointer flex-1">
                    <span className="font-mono mr-2 bg-muted text-muted-foreground rounded px-1.5 py-0.5">{index + 1}</span>
                    {option}
                    </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            id="next-btn"
            onClick={handleNextQuestion}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6"
            disabled={selectedOption === null || isDisqualified}
          >
            {currentQuestionIndex < TOTAL_QUESTIONS - 1 ? 'Next Question' : 'Finish Quiz'}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
