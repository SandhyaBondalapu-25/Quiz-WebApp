'use server';

/**
 * @fileOverview A flow to detect the number of human faces in an image.
 *
 * - detectFaces - A function that takes an image data URI and returns the number of faces detected.
 * - DetectFacesInput - The input type for the detectFaces function.
 * - DetectFacesOutput - The return type for the detectFaces function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectFacesInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectFacesInput = z.infer<typeof DetectFacesInputSchema>;

const DetectFacesOutputSchema = z.object({
  faceCount: z.number().describe('The number of human faces detected in the image.'),
});
export type DetectFacesOutput = z.infer<typeof DetectFacesOutputSchema>;

export async function detectFaces(input: DetectFacesInput): Promise<DetectFacesOutput> {
  return detectFacesFlow(input);
}

const detectFacesPrompt = ai.definePrompt({
  name: 'detectFacesPrompt',
  input: {schema: DetectFacesInputSchema},
  output: {schema: DetectFacesOutputSchema},
  prompt: `You are an AI assistant that counts human faces in an image.

  Analyze the following image and return the count of human faces you see.

  Image: {{media url=imageDataUri}}

  Return your answer as a JSON object matching the DetectFacesOutputSchema. Only count clearly visible human faces.`,
  model: 'googleai/gemini-1.5-flash-latest',
});

const detectFacesFlow = ai.defineFlow(
  {
    name: 'detectFacesFlow',
    inputSchema: DetectFacesInputSchema,
    outputSchema: DetectFacesOutputSchema,
  },
  async input => {
    const {output} = await detectFacesPrompt(input);
    return output!;
  }
);
