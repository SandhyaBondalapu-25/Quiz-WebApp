import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Logo } from '@/components/logo';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_hsl(var(--primary))_0%,_transparent_50%)]"></div>
        <div 
          className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22none%22%20fill-rule=%22evenodd%22%3E%3Cg%20fill=%22%239C92AC%22%20fill-opacity=%220.12%22%3E%3Cpath%20d=%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]">
        </div>
      </div>
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Logo />
            <h1 className="mt-6 text-4xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl">
              Become an HTML Ace
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Ready to test your skills? Take our quiz and see how well you really know HTML. From basic tags to advanced concepts, we've got you covered.
            </p>
             <div className="mt-8 space-y-2 text-left bg-card p-6 rounded-lg border">
                <p>✓ <strong>30 random multiple-choice questions</strong></p>
                <p>✓ Instant feedback and score analysis</p>
                <p>✓ Review your answers and track your progress</p>
                <p>✓ Good luck, and may your tags be ever well-formed!</p>
            </div>
            <Button asChild size="lg" className="mt-8 w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-7 px-10">
              <Link href="/quiz">
                Start Quiz
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="hidden lg:block">
            <Image
              src="https://picsum.photos/seed/codequiz/600/500"
              alt="Code illustration"
              width={600}
              height={500}
              className="rounded-xl shadow-2xl"
              data-ai-hint="code computer"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
