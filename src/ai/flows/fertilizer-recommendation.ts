'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending fertilizer types and N-P-K ratios
 * based on crop type, soil data, and growth stage.
 *
 * - fertilizerRecommendation - A function that calls the fertilizer recommendation flow.
 * - FertilizerRecommendationInput - The input type for the fertilizerRecommendation function.
 * - FertilizerRecommendationOutput - The return type for the fertilizerRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FertilizerRecommendationInputSchema = z.object({
  cropType: z
    .string()
    .describe('The type of crop for which fertilizer is being recommended.'),
  soilData: z
    .string()
    .describe(
      'The data about the soil, including pH, moisture, and nutrient levels.'
    ),
  growthStage: z
    .string()
    .describe(
      'The current growth stage of the crop (e.g., seedling, vegetative, flowering, fruiting).'n
    ),
});

export type FertilizerRecommendationInput = z.infer<
  typeof FertilizerRecommendationInputSchema
>;

const FertilizerRecommendationOutputSchema = z.object({
  recommendedNPKRatio: z
    .string()
    .describe(
      'The recommended N-P-K (Nitrogen, Phosphorus, Potassium) ratio for the specified crop, soil, and growth stage.'
    ),
  recommendedFertilizerType: z
    .string()
    .describe(
      'The recommended type of fertilizer (e.g., organic, chemical, specific brand) for the specified crop, soil, and growth stage.'
    ),
  additionalTips: z
    .string()
    .describe(
      'Additional tips or recommendations for optimizing fertilizer usage and improving crop yield.'
    ),
});

export type FertilizerRecommendationOutput = z.infer<
  typeof FertilizerRecommendationOutputSchema
>;

export async function fertilizerRecommendation(
  input: FertilizerRecommendationInput
): Promise<FertilizerRecommendationOutput> {
  return fertilizerRecommendationFlow(input);
}

const fertilizerRecommendationPrompt = ai.definePrompt({
  name: 'fertilizerRecommendationPrompt',
  input: {schema: FertilizerRecommendationInputSchema},
  output: {schema: FertilizerRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor specializing in fertilizer recommendations.

  Based on the provided crop type, soil data, and growth stage, you will recommend the best N-P-K ratio and fertilizer type to optimize fertilizer usage and improve crop yield.
  Also provide additional tips for fertilizer application.

  Crop Type: {{{cropType}}}
  Soil Data: {{{soilData}}}
  Growth Stage: {{{growthStage}}}

  Your recommendation should include the following:
  - recommendedNPKRatio: The recommended N-P-K ratio.
  - recommendedFertilizerType: The recommended type of fertilizer.
  - additionalTips: Additional tips for optimizing fertilizer usage and improving crop yield.

  Make sure the tool delivers proper units, and encourages/prompts user education rather than just giving an answer.
  `,
});

const fertilizerRecommendationFlow = ai.defineFlow(
  {
    name: 'fertilizerRecommendationFlow',
    inputSchema: FertilizerRecommendationInputSchema,
    outputSchema: FertilizerRecommendationOutputSchema,
  },
  async input => {
    const {output} = await fertilizerRecommendationPrompt(input);
    return output!;
  }
);
