'use server';
/**
 * @fileOverview Summarizes Buddhist texts in either simplified Chinese or English.
 *
 * - summarizeBuddhistText - A function that handles the summarization process.
 * - SummarizeBuddhistTextInput - The input type for the summarizeBuddhistText function.
 * - SummarizeBuddhistTextOutput - The return type for the summarizeBuddhistText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeBuddhistTextInputSchema = z.object({
  text: z
    .string()
    .describe('The Buddhist text to summarize.'),
  language: z.enum(['en', 'zh-CN']).describe('The language to use for the summary (English or Simplified Chinese).'),
});
export type SummarizeBuddhistTextInput = z.infer<typeof SummarizeBuddhistTextInputSchema>;

const SummarizeBuddhistTextOutputSchema = z.object({
  summary: z.string().describe('The summarized Buddhist text.'),
});
export type SummarizeBuddhistTextOutput = z.infer<typeof SummarizeBuddhistTextOutputSchema>;

export async function summarizeBuddhistText(input: SummarizeBuddhistTextInput): Promise<SummarizeBuddhistTextOutput> {
  return summarizeBuddhistTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeBuddhistTextPrompt',
  input: {schema: SummarizeBuddhistTextInputSchema},
  output: {schema: SummarizeBuddhistTextOutputSchema},
  prompt: `You are a Buddhist scholar who specializes in summarizing Buddhist texts.

  Summarize the following text in the specified language. Ensure the summary captures the key concepts and teachings.

  Language: {{{language}}}
  Text: {{{text}}}`,
});

const summarizeBuddhistTextFlow = ai.defineFlow(
  {
    name: 'summarizeBuddhistTextFlow',
    inputSchema: SummarizeBuddhistTextInputSchema,
    outputSchema: SummarizeBuddhistTextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
