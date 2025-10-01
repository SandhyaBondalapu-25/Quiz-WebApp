'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowRight, User } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Input } from '@/components/ui/input';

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
                    <div className="mt-8 w-full max-w-md space-y-6 text-left animate-in fade-in zoom-in-95 duration-500 bg-card/50 backdrop-blur-sm p-8 rounded-lg border border-border">
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <div>
                                <h3 className="font-semibold text-primary">Quiz Information</h3>
                                <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-muted-foreground">
                                    <li>The quiz tests your knowledge of HTML.</li>
                                    <li>All questions are multiple-choice.</li>
                                    <li>You must select an answer for every question to proceed.</li>
                                    <li>Your progress is timed, so answer efficiently!</li>
                                    <li>Use number keys (1-4) to select options and Enter for the next question.</li>
                                </ul>
                            </div>
                             <div>
                                <h3 className="font-semibold text-destructive">Anti-Cheating Rules</h3>
                                <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-muted-foreground">
                                    <li>Do not switch to other browser tabs or applications.</li>
                                    <li>You get one warning. A second offense leads to disqualification.</li>
                                    <li>Copying and pasting is disabled during the quiz.</li>
                                </ul>
                            </div>
                        </div>

                        <form onSubmit={handleStartQuiz} className="space-y-4 pt-4 border-t border-border">
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input 
                                type="text"
                                placeholder="Enter your name..."
                                value={studentName}
                                onChange={(e) => setStudentName(e.target.value)}
                                className="pl-10 text-lg h-14 bg-background/70"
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
