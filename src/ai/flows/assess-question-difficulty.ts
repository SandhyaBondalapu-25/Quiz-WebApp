'use server';

/**
 * @fileOverview Classifies a given question by difficulty level (easy, medium, hard).
 *
 * - assessQuestionDifficulty - A function that assesses the difficulty of a question.
 * - AssessQuestionDifficultyInput - The input type for the assessQuestionDifficulty function.
 * - AssessQuestionDifficultyOutput - The return type for the assessQuestionDifficulty function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessQuestionDifficultyInputSchema = z.object({
  question: z.string().describe('The question to assess.'),
  answerChoices: z.array(z.string()).describe('The possible answer choices for the question.'),
  correctAnswer: z.string().describe('The correct answer to the question.'),
});
export type AssessQuestionDifficultyInput = z.infer<typeof AssessQuestionDifficultyInputSchema>;

const AssessQuestionDifficultyOutputSchema = z.object({
  difficulty: z
    .enum(['easy', 'medium', 'hard'])
    .describe('The difficulty level of the question.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the assigned difficulty level.'),
});
export type AssessQuestionDifficultyOutput = z.infer<typeof AssessQuestionDifficultyOutputSchema>;

export async function assessQuestionDifficulty(
  input: AssessQuestionDifficultyInput
): Promise<AssessQuestionDifficultyOutput> {
  return assessQuestionDifficultyFlow(input);
}

const assessQuestionDifficultyPrompt = ai.definePrompt({
  name: 'assessQuestionDifficultyPrompt',
  input: {schema: AssessQuestionDifficultyInputSchema},
  output: {schema: AssessQuestionDifficultyOutputSchema},
  prompt: `You are an expert at assessing the difficulty of multiple-choice questions.

  Given the following question, answer choices, and correct answer, classify the question's difficulty as either "easy", "medium", or "hard". Also, provide a brief explanation of your reasoning for the assigned difficulty level.

  Question: {{{question}}}
  Answer Choices:
  {{#each answerChoices}}
    - {{{this}}}
  {{/each}}
  Correct Answer: {{{correctAnswer}}}

  Ensure your response is formatted as a JSON object matching the AssessQuestionDifficultyOutputSchema schema.
  `,
});

const assessQuestionDifficultyFlow = ai.defineFlow(
  {
    name: 'assessQuestionDifficultyFlow',
    inputSchema: AssessQuestionDifficultyInputSchema,
    outputSchema: AssessQuestionDifficultyOutputSchema,
  },
  async input => {
    const {output} = await assessQuestionDifficultyPrompt(input);
    return output!;
  }
);
