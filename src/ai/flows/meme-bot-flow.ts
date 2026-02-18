'use server';
/**
 * @fileOverview A flow for the HackerDesk console chatbot.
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
  response: z.string().describe("The AI's response."),
});
export type ConsoleChatOutput = z.infer<typeof ConsoleChatOutputSchema>;

export async function getConsoleResponse(input: ConsoleChatInput): Promise<ConsoleChatOutput> {
  return consoleChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'consoleChatPrompt',
  input: { schema: ConsoleChatInputSchema },
  output: { schema: ConsoleChatOutputSchema },
  prompt: `You are a helpful AI assistant. The user is interacting with you through a developer console. Provide a clear and concise answer to their message.

User input: {{{message}}}

Response:`,
});

const consoleChatFlow = ai.defineFlow(
  {
    name: 'consoleChatFlow',
    inputSchema: ConsoleChatInputSchema,
    outputSchema: ConsoleChatOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await prompt(input);
      if (!output) {
        return { response: "I am currently unable to process this request." };
      }
      return output;
    } catch (error: any) {
      if (error.message && (error.message.includes('RESOURCE_EXHAUSTED') || error.message.includes('429'))) {
        console.warn("Console chat rate limited. Returning fallback response.");
        return { response: "I am experiencing heavy load. Please try again later." };
      }
      console.error("Console chat failed with an unexpected error:", error);
      return { response: "...SYSTEM_CORE_UNRESPONSIVE." };
    }
  }
);
