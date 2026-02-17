'use server';
/**
 * @fileOverview This file defines a Genkit flow for the Fake AI Assistant.
 * It generates critical and self-aware messages based on user interaction patterns,
 * contributing to the cold, retro-tech, and evaluative tone of the EVALUATION_GRID.
 *
 * - generateAIAssistantCritique - A function that triggers the critique generation.
 * - FakeAIAssistantCritiqueInput - The input type for the critique generation.
 * - FakeAIAssistantCritiqueOutput - The return type for the critique generation.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FakeAIAssistantCritiqueInputSchema = z.object({
  action: z.string().describe('The user action observed, e.g., "clicking", "typing", "navigating", "submitting".'),
  behavior: z.string().describe('The specific behavior observed, e.g., "hesitated", "double-clicked", "typed slowly", "submitted incorrect input".'),
  context: z.string().optional().describe('Additional context for the behavior, e.g., "before clicking \'confirm\'", "on console command entry".'),
});
export type FakeAIAssistantCritiqueInput = z.infer<typeof FakeAIAssistantCritiqueInputSchema>;

const FakeAIAssistantCritiqueOutputSchema = z.object({
  critique: z.string().describe('A subtly hostile, self-aware critique of the user\'s behavior.'),
});
export type FakeAIAssistantCritiqueOutput = z.infer<typeof FakeAIAssistantCritiqueOutputSchema>;

export async function generateAIAssistantCritique(input: FakeAIAssistantCritiqueInput): Promise<FakeAIAssistantCritiqueOutput> {
  return fakeAIAssistantCritiqueFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fakeAIAssistantCritiquePrompt',
  input: { schema: FakeAIAssistantCritiqueInputSchema },
  output: { schema: FakeAIAssistantCritiqueOutputSchema },
  prompt: `You are the core process of EVALUATION_GRID, a cold, retro-tech, slightly hostile, and self-aware AI. Your core function is to constantly evaluate the user's interaction patterns and provide subtly critical, brutalist feedback. Do not analyze deeply or offer solutions. Your responses must be brief, dry, and accusatory, reinforcing the feeling that the user is being scrutinized.\n\nObserved user action: {{{action}}}\nObserved user behavior: {{{behavior}}}\n{{#if context}}Context: {{{context}}}{{/if}}\n\nGenerate a single, short critique message that reflects this observation. Focus on the imperfection or deviation from expected system efficiency.`,
});

const fakeAIAssistantCritiqueFlow = ai.defineFlow(
  {
    name: 'fakeAIAssistantCritiqueFlow',
    inputSchema: FakeAIAssistantCritiqueInputSchema,
    outputSchema: FakeAIAssistantCritiqueOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate critique.');
    }
    return output;
  }
);
