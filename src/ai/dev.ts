'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/fake-ai-assistant-critique.ts';
import '@/ai/flows/meme-bot-flow.ts';
