import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

// Genkit's googleAI plugin requires an API key at initialization.
// We provide a placeholder to avoid boot-time crashes if the key is missing from .env
const apiKey = process.env.GOOGLE_GENAI_API_KEY || process.env.GEMINI_API_KEY || 'MISSING_API_KEY';

export const ai = genkit({
  plugins: [googleAI({ apiKey })],
  model: 'googleai/gemini-1.5-flash',
});
