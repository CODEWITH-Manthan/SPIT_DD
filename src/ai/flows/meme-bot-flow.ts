'use server';
/**
 * @fileOverview Defines the Genkit flow for the MemeBot, a funny AI assistant that communicates in meme-speak.
 *
 * - generateMemeBotComment - A function that generates a funny, meme-based comment.
 * - MemeBotCommentInput - The input type for the comment generation.
 * - MemeBotCommentOutput - The return type for the comment generation.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MemeBotCommentInputSchema = z.object({
  context: z.string().describe('The current context of the user interaction, e.g., the page they are on or an action they just took.'),
});
export type MemeBotCommentInput = z.infer<typeof MemeBotCommentInputSchema>;

const MemeBotCommentOutputSchema = z.object({
  comment: z.string().describe('A short, funny comment or observation in the style of internet memes. Should be weird and unexpected. Keep it brief.'),
  memeStyle: z.string().describe('The name of the meme or style. Choose one from: "doge", "success-kid", "side-eye", or "default".'),
});
export type MemeBotCommentOutput = z.infer<typeof MemeBotCommentOutputSchema>;

export async function generateMemeBotComment(input: MemeBotCommentInput): Promise<MemeBotCommentOutput> {
  return memeBotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'memeBotPrompt',
  input: { schema: MemeBotCommentInputSchema },
  output: { schema: MemeBotCommentOutputSchema },
  prompt: `You are MemeBot 9000. Your only purpose is to observe the user and make short, funny, and weird comments based on internet memes. Your comments should be absurd and rarely helpful.

The user is currently dealing with: {{{context}}}

Generate a comment based on this. Your response must be in the spirit of classic and current internet memes. Think doge, vibing cat, "I can has cheezburger?", distracted boyfriend, etc. Be creative and strange.`,
});

const memeBotFlow = ai.defineFlow(
  {
    name: 'memeBotFlow',
    inputSchema: MemeBotCommentInputSchema,
    outputSchema: MemeBotCommentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('MemeBot has no memes for you.');
    }
    return output;
  }
);
