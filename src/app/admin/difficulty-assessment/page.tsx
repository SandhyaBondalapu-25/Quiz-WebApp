'use client'

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { assessQuestionDifficulty, AssessQuestionDifficultyOutput } from '@/ai/flows/assess-question-difficulty';
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LoaderCircle, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const formSchema = z.object({
  question: z.string().min(10, 'Question must be at least 10 characters.'),
  answerChoices: z.string().min(1, 'Please provide answer choices, one per line.'),
  correctAnswer: z.string().min(1, 'Please provide the correct answer.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function DifficultyAssessmentPage() {
  const [result, setResult] = useState<AssessQuestionDifficultyOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: '',
      answerChoices: '',
      correctAnswer: '',
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    setResult(null);

    const answerChoices = data.answerChoices.split('\n').filter(line => line.trim() !== '');
    if(answerChoices.length < 2) {
        form.setError('answerChoices', { message: 'Please provide at least two answer choices.'});
        setIsLoading(false);
        return;
    }
    if(!answerChoices.includes(data.correctAnswer)) {
        form.setError('correctAnswer', { message: 'The correct answer must be one of the provided choices.'});
        setIsLoading(false);
        return;
    }

    try {
        const assessmentResult = await assessQuestionDifficulty({
            question: data.question,
            answerChoices: answerChoices,
            correctAnswer: data.correctAnswer,
        });
        setResult(assessmentResult);
    } catch (error) {
        console.error("AI assessment failed", error);
        toast({
            title: 'Assessment Failed',
            description: 'The AI model could not assess the question. Please try again later.',
            variant: 'destructive',
        })
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-muted/40 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
            <Button variant="outline" asChild><Link href="/">← Back to Quiz</Link></Button>
        </div>
        <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <Wand2 className="h-8 w-8 text-primary"/>
                    <CardTitle className="text-3xl">AI Difficulty Assessment Tool</CardTitle>
                </div>
                <CardDescription>
                    Use our GenAI tool to classify a question's difficulty. This helps in creating balanced quizzes.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                    control={form.control}
                    name="question"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="text-lg">Question</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., What does HTML stand for?" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="answerChoices"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="text-lg">Answer Choices</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Enter each choice on a new line..."
                            className="min-h-32"
                            {...field}
                            />
                        </FormControl>
                        <FormDescription>
                            Provide all possible options, one per line.
                        </FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="correctAnswer"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="text-lg">Correct Answer</FormLabel>
                        <FormControl>
                            <Input placeholder="Copy the correct choice exactly as it appears above" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" disabled={isLoading} size="lg">
                    {isLoading ? (
                        <>
                        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                        Assessing...
                        </>
                    ) : (
                       'Assess Difficulty'
                    )}
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>

        {result && (
            <Card className="mt-8 shadow-lg animate-in fade-in duration-500">
                <CardHeader>
                    <CardTitle className="text-2xl">Assessment Result</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold text-lg">Difficulty:</h3>
                        <Badge 
                            variant={result.difficulty === 'hard' ? 'destructive' : result.difficulty === 'medium' ? 'secondary' : 'default'}
                            className="capitalize text-base mt-1"
                        >
                            {result.difficulty}
                        </Badge>
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">Reasoning:</h3>
                        <p className="text-muted-foreground mt-1">{result.reasoning}</p>
                    </div>
                </CardContent>
            </Card>
        )}
      </div>
    </main>
  );
}
