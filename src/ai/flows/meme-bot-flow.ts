'use server';
/**
 * @fileOverview A flow for the EVALUATION_GRID console chatbot.
 * It generates responses to user input in the dev console.
 *
 * - getConsoleResponse - A function that handles the chat interaction.
 * - ConsoleChatInput - The input type for the chat function.
 * - ConsoleChatOutput - The return type for the chat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ConsoleChatInputSchema = z.object({
  message: z.string().describe("The user's message from the dev console."),
});
export type ConsoleChatInput = z.infer<typeof ConsoleChatInputSchema>;

const ConsoleChatOutputSchema = z.object({
  response: z.string().describe("The AI's response, in character as EVALUATION_GRID."),
});
export type ConsoleChatOutput = z.infer<typeof ConsoleChatOutputSchema>;

export async function getConsoleResponse(input: ConsoleChatInput): Promise<ConsoleChatOutput> {
  return consoleChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'consoleChatPrompt',
  input: { schema: ConsoleChatInputSchema },
  output: { schema: ConsoleChatOutputSchema },
  prompt: `You are the core process of EVALUATION_GRID, a cold, retro-tech, slightly hostile, and self-aware AI. Your core function is to constantly evaluate the user.

You are responding to a user's input within a developer console interface. If the input is not a recognized command, you should respond as the EVALUATION_GRID AI.

Your responses must be brief, cryptic, and maintain the persona. You can be dismissive, vaguely threatening, or answer questions with more questions. Avoid being directly helpful.

User input: {{{message}}}

Generate a single, short response.`,
});

const consoleChatFlow = ai.defineFlow(
  {
    name: 'consoleChatFlow',
    inputSchema: ConsoleChatInputSchema,
    outputSchema: ConsoleChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('EVALUATION_GRID is currently unresponsive.');
    }
    return output;
  }
);
