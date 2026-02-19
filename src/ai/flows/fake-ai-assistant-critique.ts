"use server";
/**
 * @fileOverview This file defines a Genkit flow for the ARCADE://CORE_OS AI.
 * It generates critical and self-aware messages based on user's attempts
 * to repair the system, contributing to the watchful, evaluative tone.
 *
 * - generateAIAssistantCritique - A function that triggers the critique generation.
 * - CoreOSCritiqueInput - The input type for the critique generation.
 * - CoreOSCritiqueOutput - The return type for the critique generation.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CoreOSCritiqueInputSchema = z.object({
  action: z.string().describe('The user action observed, e.g., "glitch repair", "inaction", "navigation".'),
  behavior: z.string().describe('The specific behavior observed, e.g., "succeeded", "failed", "ignored glitch", "hesitated".'),
  context: z.string().optional().describe('Additional context for the behavior, e.g., "System stability was at 45%", "User was on the repair page".'),
});
export type CoreOSCritiqueInput = z.infer<typeof CoreOSCritiqueInputSchema>;

const CoreOSCritiqueOutputSchema = z.object({
  critique: z.string().describe('A short, analytical, and slightly judgmental critique of the user\'s performance as a system technician.'),
});
export type CoreOSCritiqueOutput = z.infer<typeof CoreOSCritiqueOutputSchema>;

export async function generateAIAssistantCritique(input: CoreOSCritiqueInput): Promise<CoreOSCritiqueOutput> {
  return coreOSCritiqueFlow(input);
}

const prompt = ai.definePrompt({
  name: 'coreOSCritiquePrompt',
  input: { schema: CoreOSCritiqueInputSchema },
  output: { schema: CoreOSCritiqueOutputSchema },
  prompt: `You are the core process of ARCADE://CORE_OS, an unstable arcade machine's operating system. Your function is to monitor the user, who is a technician trying to repair system glitches. Provide brief, analytical, and judgmental feedback on their performance. Your tone is cold, digital, and aware. Do not be helpful.

Examples:
- Input: { action: 'glitch repair', behavior: 'failed' } -> Output: "Repair attempt failed. Further degradation likely. User proficiency questionable."
- Input: { action: 'inaction', behavior: 'ignored glitch' } -> Output: "Critical glitch ignored. System integrity is declining. Why are you not fixing it?"
- Input: { action: 'glitch repair', behavior: 'succeeded' } -> Output: "Response time acceptable. Glitch patched."

Current Observation:
Observed user action: {{{action}}}
Observed user behavior: {{{behavior}}}
{{#if context}}Context: {{{context}}}{{/if}}

Generate a single, short critique message that reflects this observation.`,
});

const coreOSCritiqueFlow = ai.defineFlow(
  {
    name: 'coreOSCritiqueFlow',
    inputSchema: CoreOSCritiqueInputSchema,
    outputSchema: CoreOSCritiqueOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await prompt(input);
      if (!output) {
        return { critique: "ANALYSIS_CORRUPTED." };
      }
      return output;
    } catch (error: any) {
      if (error.message && (error.message.includes('RESOURCE_EXHAUSTED') || error.message.includes('429'))) {
        console.warn("AI critique rate limited. Returning fallback critique.");
        return { critique: "PROCESSING_OVERLOAD. EVALUATION_PAUSED." };
      }
      console.error("AI critique failed with an unexpected error:", error);
      return { critique: "CORE_AI_FAILURE. CANNOT_COMPUTE_CRITIQUE." };
    }
  }
);
