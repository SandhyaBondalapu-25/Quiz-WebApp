

"use client";

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import type { QuizResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle, XCircle, RefreshCw, Home, Clock, History, Trophy, Award, BookOpen, Target, User, Trash2, Crown, Download, FileText, ShieldAlert } from 'lucide-react';
import { PieChart, Pie, Cell } from 'recharts';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Certificate } from '@/components/certificate';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const TOTAL_QUESTIONS = 30;

type LeaderboardEntry = {
  name: string;
  score: number;
  totalQuestions: number;
  date: string;
}

export default function ScoreClient() {
  const router = useRouter();
  const [latestResult, setLatestResult] = useState<QuizResult | null>(null);
  const [history, setHistory] = useState<QuizResult[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [studentName, setStudentName] = useState('');
  const certificateRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);


  useEffect(() => {
    setIsClient(true);
    try {
      const savedHistory = sessionStorage.getItem('quizHistory');
      const latestQuizId = sessionStorage.getItem('latestQuizId');
      const name = sessionStorage.getItem('studentName');
      const savedLeaderboard = localStorage.getItem('leaderboard');
      
      if(name) {
        setStudentName(name);
      }
      
      if(savedLeaderboard) {
        setLeaderboard(JSON.parse(savedLeaderboard));
      }

      if (savedHistory && latestQuizId) {
        const parsedHistory: QuizResult[] = JSON.parse(savedHistory);
        const latest = parsedHistory.find(r => r.id === latestQuizId);
        setHistory(parsedHistory.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
        if (latest) {
          setLatestResult(latest);
        } else {
           router.replace('/'); 
        }
      } else {
        router.replace('/');
      }
    } catch (error) {
      console.error("Could not parse quiz results", error);
      router.replace('/');
    }
  }, [router]);
  
  const handleClearHistory = () => {
      sessionStorage.removeItem('quizHistory');
      sessionStorage.removeItem('latestQuizId');
      setHistory([]);
      setLatestResult(null);
      router.push('/');
  }

  const handleDownloadCertificate = async () => {
    if (!certificateRef.current) return;
    setIsDownloading(true);
    const canvas = await html2canvas(certificateRef.current, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    
    // Create a new jsPDF instance with landscape orientation
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });
    
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`CodeQuest_Certificate_${studentName}.pdf`);
    setIsDownloading(false);
  };


  const scorePercentage = useMemo(() => latestResult ? (latestResult.score / latestResult.questions.length) * 100 : 0, [latestResult]);
  
  const { grade, feedback, badge } = useMemo(() => {
    if (scorePercentage >= 80) return { grade: 'A', feedback: "Excellent! You're an HTML master!", badge: { name: 'Pro', icon: <Award className="h-5 w-5" /> }};
    if (scorePercentage >= 70) return { grade: 'B', feedback: "Great job! You have a solid understanding.", badge: { name: 'Intermediate', icon: <BookOpen className="h-5 w-5" /> }};
    if (scorePercentage >= 60) return { grade: 'C', feedback: "Good effort! Keep practicing.", badge: { name: 'Beginner', icon: <Target className="h-5 w-5" /> }};
    if (scorePercentage >= 50) return { grade: 'D', feedback: "You passed. A little more study will help!", badge: { name: 'Novice', icon: <Target className="h-5 w-5" /> }};
    if (scorePercentage >= 40) return { grade: 'E', feedback: "You made it! Keep reviewing the basics.", badge: { name: 'Novice', icon: <Target className="h-5 w-5" /> }};
    return { grade: 'F', feedback: "Don't give up! Review the explanations and try again.", badge: { name: 'Learner', icon: <Target className="h-5 w-5" /> }};
  }, [scorePercentage]);
  
  const isPass = scorePercentage >= 40;

  const circularChartData = useMemo(() => [
    { name: 'Score', value: scorePercentage },
    { name: 'Remaining', value: 100 - scorePercentage },
  ], [scorePercentage]);


  if (!isClient || !latestResult) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading results...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background/80 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            {latestResult.disqualificationReason && (
              <Alert variant="destructive">
                <ShieldAlert className="h-4 w-4" />
                <AlertTitle>Quiz Disqualified</AlertTitle>
                <AlertDescription>
                  {latestResult.disqualificationReason}
                </AlertDescription>
              </Alert>
            )}
            <Card className="w-full shadow-2xl animate-in fade-in zoom-in-95 duration-500 bg-card/80 backdrop-blur-sm">
                <CardHeader className="text-center items-center space-y-4">
                  <Logo />
                  <CardTitle className="text-4xl font-bold">Quiz Complete, {studentName}!</CardTitle>
                  <CardDescription className="text-lg">{feedback}</CardDescription>
                  <div className="flex items-center gap-4">
                    <Badge variant="secondary" className="text-base py-2 px-4 rounded-full">
                        {badge.icon}
                        <span>{badge.name} Badge</span>
                    </Badge>
                    <Badge variant={isPass ? "default" : "destructive"} className="text-base py-2 px-4 rounded-full">
                        Grade: {grade}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                    <div className="relative mx-auto h-64 w-64">
                      <PieChart width={256} height={256}>
                        <Pie
                          data={circularChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={100}
                          dataKey="value"
                          startAngle={90}
                          endAngle={450}
                          stroke="none"
                        >
                           <Cell
                              key="score"
                              fill="hsl(var(--primary))"
                              className="drop-shadow-[0_0_6px_hsl(var(--primary))]"
                            />
                            <Cell
                              key="remaining"
                              fill="hsl(var(--secondary))"
                            />
                        </Pie>
                      </PieChart>
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <p className="text-muted-foreground text-lg">Your Score</p>
                        <p className="text-6xl font-bold text-primary [text-shadow:0_0_12px_hsl(var(--primary))]">
                          {scorePercentage.toFixed(0)}%
                        </p>
                        <p className="text-xl text-muted-foreground mt-1">
                          {latestResult.score}/{latestResult.questions.length}
                        </p>
                      </div>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col sm:flex-row gap-4 p-6 bg-secondary/50 border-t">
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

            {isPass && !latestResult.disqualificationReason && (
              <Card className="w-full shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader className="flex-row items-center justify-between">
                  <div className='space-y-1'>
                    <CardTitle className="text-2xl flex items-center gap-2"><FileText /> Certificate of Achievement</CardTitle>
                    <CardDescription>Congratulations on passing the quiz!</CardDescription>
                  </div>
                  <Button onClick={handleDownloadCertificate} disabled={isDownloading}>
                    <Download className="mr-2 h-4 w-4" />
                    {isDownloading ? 'Downloading...' : 'Download PDF'}
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="max-w-4xl mx-auto">
                     <Certificate ref={certificateRef} studentName={studentName} grade={grade} date={latestResult.date} scorePercentage={scorePercentage} />
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="w-full shadow-lg bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-2xl">Review Your Answers</CardTitle>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                    {latestResult.questions.map((question, index) => {
                        const userAnswer = latestResult.userAnswers[index];
                        const isCorrect = userAnswer === question.correctAnswer;
                        const timeTaken = latestResult.questionTimes[index] || 0;
                        return (
                        <AccordionItem value={`item-${index}`} key={question.id}>
                            <AccordionTrigger className="text-left hover:no-underline text-base">
                            <div className="flex items-center gap-3 w-full">
                                {userAnswer === null ? <XCircle className="h-5 w-5 text-muted-foreground flex-shrink-0" /> : isCorrect ? <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> : <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />}
                                <span className="flex-1">{index + 1}. {question.question}</span>
                                <div className="flex items-center gap-1.5 text-sm text-muted-foreground ml-4">
                                    <Clock className="h-4 w-4" />
                                    <span>{timeTaken.toFixed(1)}s</span>
                                </div>
                            </div>
                            </AccordionTrigger>
                            <AccordionContent className="space-y-3 pl-10">
                                <p className={cn("p-2 rounded-md text-sm", userAnswer === null ? "bg-muted/50" : isCorrect ? "bg-green-900/50" : "bg-red-900/50")}>
                                    Your answer: <span className="font-semibold">{userAnswer || 'Not answered'}</span>
                                </p>
                                {!isCorrect && (
                                    <>
                                        <p className="p-2 rounded-md bg-blue-900/50 text-sm">
                                            Correct answer: <span className="font-semibold">{question.correctAnswer}</span>
                                        </p>
                                        <p className="p-2 rounded-md bg-secondary text-sm text-muted-foreground">
                                            <span className="font-semibold">Explanation: </span>{question.explanation}
                                        </p>
                                    </>
                                )}
                            </AccordionContent>
                        </AccordionItem>
                        );
                    })}
                    </Accordion>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card className="shadow-lg animate-in fade-in-left duration-500 sticky top-8 bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <History className="h-6 w-6 text-primary"/>
                            <CardTitle className="text-2xl">Quiz History</CardTitle>
                        </div>
                        <Button variant="destructive" size="sm" onClick={handleClearHistory} disabled={history.length === 0}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Clear
                        </Button>
                    </div>
                    <CardDescription>Your attempts in this session.</CardDescription>
                </CardHeader>
                <CardContent>
                    {history.length > 0 ? (
                        <ul className="space-y-4 max-h-96 overflow-y-auto">
                            {history.map((result) => (
                                <li key={result.id} className={cn(
                                    "flex justify-between items-center p-4 rounded-lg border",
                                    result.id === latestResult.id ? "bg-accent/20 border-accent" : "bg-card"
                                )}>
                                    <div>
                                        <p className="font-semibold">{format(new Date(result.date), "PPP p")}</p>
                                        <p className="text-sm text-muted-foreground">Score: {result.score} / {result.questions.length}</p>
                                    </div>
                                     <div className="text-right">
                                        <div className="flex items-center gap-2 justify-end">
                                            <User className="h-4 w-4 text-muted-foreground"/>
                                            <span className="font-semibold">{result.name}</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{(result.score / result.questions.length * 100).toFixed(0)}%</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-muted-foreground text-center">No history yet. Complete a quiz to see your results here!</p>
                    )}
                </CardContent>
            </Card>
             <Card className="shadow-lg animate-in fade-in-left duration-500 sticky top-8 bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <Crown className="h-6 w-6 text-yellow-500"/>
                        <CardTitle className="text-2xl">Leaderboard</CardTitle>
                    </div>
                    <CardDescription>Top 10 scores across all sessions.</CardDescription>
                </CardHeader>
                <CardContent>
                    {leaderboard.length > 0 ? (
                        <ul className="space-y-3">
                            {leaderboard.map((entry, index) => (
                                <li key={index} className="flex justify-between items-center p-3 rounded-lg bg-secondary/50">
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-lg w-6 text-center">{index + 1}</span>
                                        <span className="font-semibold">{entry.name}</span>
                                    </div>
                                    <Badge variant={index === 0 ? "default" : "secondary"}>{entry.score} / {entry.totalQuestions || TOTAL_QUESTIONS}</Badge>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-muted-foreground text-center">The leaderboard is empty. Be the first to set a high score!</p>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </main>
  );
}

    