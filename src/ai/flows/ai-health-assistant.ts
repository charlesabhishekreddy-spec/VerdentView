'use server';

/**
 * @fileOverview A health assistant AI agent.
 *
 * - aiHealthAssistant - A function that handles the health assistant process.
 * - AIHealthAssistantInput - The input type for the aiHealthAssistant function.
 * - AIHealthAssistantOutput - The return type for the aiHealthAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIHealthAssistantInputSchema = z.object({
  query: z.string().describe('The question about plant diseases, fertilizers, and pest management.'),
});
export type AIHealthAssistantInput = z.infer<typeof AIHealthAssistantInputSchema>;

const AIHealthAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AIHealthAssistantOutput = z.infer<typeof AIHealthAssistantOutputSchema>;

export async function aiHealthAssistant(input: AIHealthAssistantInput): Promise<AIHealthAssistantOutput> {
  return aiHealthAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiHealthAssistantPrompt',
  input: {schema: AIHealthAssistantInputSchema},
  output: {schema: AIHealthAssistantOutputSchema},
  prompt: `You are an AI Health Assistant for plants, designed to answer questions about plant diseases, fertilizers, and pest management. You should provide quick answers and also educate the user on how to manage their crops themselves in the future, and deliver proper units of measure when giving advice.

Question: {{{query}}}`,
});

const aiHealthAssistantFlow = ai.defineFlow(
  {
    name: 'aiHealthAssistantFlow',
    inputSchema: AIHealthAssistantInputSchema,
    outputSchema: AIHealthAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
