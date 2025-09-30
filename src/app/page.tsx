import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Logo } from '@/components/logo';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg text-center">
        <Card className="shadow-2xl animate-in fade-in zoom-in-95 duration-500">
          <CardHeader className="items-center space-y-4">
            <Logo />
            <CardTitle className="text-4xl font-bold">
              Test Your HTML Knowledge
            </CardTitle>
            <CardDescription className="text-lg">
              Ready to challenge yourself? Take our quiz and see how well you know HTML.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-muted-foreground space-y-2">
                <p>You will be presented with <strong>30 random multiple-choice questions</strong>.</p>
                <p>Once you answer, you can't go back. Choose wisely!</p>
                <p>Good luck, and may your tags be ever well-formed!</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button asChild size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-7">
              <Link href="/quiz">
                Start Quiz
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
