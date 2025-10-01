'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight, User, ShieldAlert, Info } from 'lucide-react';
import { Logo } from '@/components/logo';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function Home() {
  const [studentName, setStudentName] = useState('');
  const [showQuizForm, setShowQuizForm] = useState(false);
  const router = useRouter();

  const handleStartQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentName.trim()) {
      sessionStorage.setItem('studentName', studentName.trim());
      router.push('/quiz');
    } else {
      // Optional: Show an error if the name is empty
      alert('Please enter your name to start the quiz.');
    }
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
        <div 
          className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20200%20200%22%3E%3Ctext%20x=%2250%25%22%20y=%2250%25%22%20dy=%22.35em%22%20text-anchor=%22middle%22%20font-family=%22monospace%22%20font-size=%2220%22%20fill=%22hsl(215%2028%25%2065%25%20/%200.1)%22%20transform=%22rotate(-20%20100%20100)%22%3Ehtml%3C/text%3E%3C/svg%3E')] bg-repeat opacity-60">
        </div>
      </div>
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        <div className="container mx-auto max-w-2xl text-center">
            <div className="flex flex-col items-center">
                <Logo />
                <h1 className="mt-6 text-4xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl">
                Become an HTML Ace
                </h1>
                <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                Ready to test your skills? Enter your name and take our quiz to see how well you really know HTML. From basic tags to advanced concepts, we've got you covered.
                </p>
                
                {!showQuizForm ? (
                    <Button 
                        size="lg" 
                        className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-7 px-10 animate-in fade-in zoom-in-95 duration-500"
                        onClick={() => setShowQuizForm(true)}
                    >
                        Are you excited to start the quiz?
                    </Button>
                ) : (
                    <div className="mt-8 w-full max-w-sm space-y-4 animate-in fade-in zoom-in-95 duration-500">
                        <div className="flex justify-center gap-4">
                            <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="outline">
                                            <Info className="mr-2 h-4 w-4"/>
                                            Info
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                        <DialogTitle className="flex items-center gap-2"><Info />Quiz Information</DialogTitle>
                                        <DialogDescription asChild>
                                        <div className="pt-4">
                                            <div>Here's what you need to know about the quiz:</div>
                                            <ul className="list-disc pl-5 mt-2 space-y-2">
                                                <li>The quiz tests your knowledge of HTML.</li>
                                                <li>All questions are multiple-choice.</li>
                                                <li>You must select an answer for every question to proceed.</li>
                                                <li>Your progress is timed, so answer efficiently!</li>
                                                <li>You can use number keys (1-4) to select options and Enter for the next question.</li>
                                            </ul>
                                        </div>
                                        </DialogDescription>
                                        </DialogHeader>
                                    </DialogContent>
                                </Dialog>
                            <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="outline">
                                            <ShieldAlert className="mr-2 h-4 w-4"/>
                                            Rules & Restrictions
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                        <DialogTitle className="flex items-center gap-2"><ShieldAlert />Anti-Cheating Rules</DialogTitle>
                                        <DialogDescription asChild>
                                        <div className="pt-4">
                                            <div>To ensure a fair and accurate assessment of your knowledge, please adhere to the following rules:</div>
                                            <ul className="list-disc pl-5 mt-2 space-y-2">
                                                <li>Do not switch to other browser tabs or applications.</li>
                                                <li>You will receive one warning. A second tab switch will result in immediate disqualification.</li>
                                                <li>Copying and pasting is disabled.</li>
                                                <li>Once you switch the tab or close the tab then you are disqualified.</li>
                                            </ul>
                                            <div className="mt-4 font-semibold">Good luck!</div>
                                        </div>
                                        </DialogDescription>
                                        </DialogHeader>
                                    </DialogContent>
                                </Dialog>
                        </div>
                        <form onSubmit={handleStartQuiz} className="space-y-4">
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input 
                                type="text"
                                placeholder="Enter your name..."
                                value={studentName}
                                onChange={(e) => setStudentName(e.target.value)}
                                className="pl-10 text-lg h-14 bg-card/50 backdrop-blur-sm"
                                required
                                />
                            </div>
                            <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-7 px-10">
                                Start Quiz
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </form>
                    </div>
                )}
            </div>
        </div>
      </div>
    </main>
  );
}
