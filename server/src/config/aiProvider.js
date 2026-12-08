import { ChatOpenAI, OpenAIEmbeddings } from '@langchain/openai';
import { ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { env } from './env.js';

const isGemini = env.aiProvider === 'gemini';

export const embeddings = isGemini
    ? new GoogleGenerativeAIEmbeddings({
        apiKey: env.gemini.apiKey,
        model: env.gemini.embedModel,
        maxRetries: 0,
      })
    : new OpenAIEmbeddings({
        apiKey: env.openai.apiKey,
        model: env.openai.embedModel,
        maxRetries: 0,
        timeout: 30_000,
      });

export const chatModel = isGemini
    ? new ChatGoogleGenerativeAI({
        apiKey: env.gemini.apiKey,
        model: env.gemini.chatModel,
        temperature: 0.2,
      })
    : new ChatOpenAI({
        apiKey: env.openai.apiKey,
        model: env.openai.chatModel,
        temperature: 0.2,
      });
