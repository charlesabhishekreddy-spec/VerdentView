'use server';

/**
 * @fileOverview A plant problem diagnosis AI agent.
 *
 * - diagnosePlant - A function that handles the plant diagnosis process.
 * - DiagnosePlantInput - The input type for the diagnosePlant function.
 * - DiagnosePlantOutput - The return type for the diagnosePlant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiagnosePlantInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    )
});
export type DiagnosePlantInput = z.infer<typeof DiagnosePlantInputSchema>;

const DiagnosePlantOutputSchema = z.object({
    plant: z.string().describe('The common name of the identified plant.'),
    disease: z.string().describe("The diagnosis of the plant's health. If healthy, respond with 'Healthy'."),
    confidence: z.number().describe('The confidence score of the diagnosis, from 0 to 100.'),
    severity: z.enum(['Low', 'Medium', 'High']).describe("The severity of the disease. If healthy, this can be 'Low'."),
    organicTreatment: z.string().describe('An organic treatment suggestion for the diagnosed issue. Provide a helpful tip if the plant is healthy.'),
    chemicalTreatment: z.string().describe('A chemical treatment suggestion for the diagnosed issue. Provide a helpful tip if the plant is healthy.'),
});
export type DiagnosePlantOutput = z.infer<typeof DiagnosePlantOutputSchema>;

export async function diagnosePlant(input: DiagnosePlantInput): Promise<DiagnosePlantOutput> {
  return diagnosePlantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnosePlantPrompt',
  input: {schema: DiagnosePlantInputSchema},
  output: {schema: DiagnosePlantOutputSchema},
  prompt: `You are an expert botanist specializing in diagnosing plant illnesses from images.

You will be provided with a photo of a plant. Your task is to:
1.  **Identify the plant species.** Provide the common name.
2.  **Diagnose any diseases or pests.** If the plant appears healthy, state that clearly by setting the disease field to "Healthy".
3.  **Provide a confidence score** for your diagnosis as a percentage (0-100).
4.  **Estimate the severity** of the issue (Low, Medium, High). If healthy, the severity should be 'Low'.
5.  **Suggest one organic treatment** method. If the plant is healthy, provide a helpful tip for keeping it that way.
6.  **Suggest one chemical treatment** method. If the plant is healthy, provide a different helpful tip.

Your response must be structured and accurate. Analyze the following image carefully.

Analyze the following image:
Photo: {{media url=photoDataUri}}`,
});

const diagnosePlantFlow = ai.defineFlow(
  {
    name: 'diagnosePlantFlow',
    inputSchema: DiagnosePlantInputSchema,
    outputSchema: DiagnosePlantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
