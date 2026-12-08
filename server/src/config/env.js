import 'dotenv/config';

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  uploadDir: process.env.UPLOAD_DIR || 'uploads',
  cookieSameSite: process.env.COOKIE_SAME_SITE || (process.env.NODE_ENV === 'production' ? 'none' : 'lax'),
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  aiProvider: process.env.AI_PROVIDER || 'openai',
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    chatModel: process.env.OPENAI_CHAT_MODEL || 'gpt-4o-mini',
    embedModel: process.env.OPENAI_EMBED_MODEL || 'text-embedding-3-small',
  },
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
    chatModel: process.env.GEMINI_CHAT_MODEL || 'gemini-2.0-flash',
    embedModel: process.env.GEMINI_EMBED_MODEL || 'text-embedding-004',
  },
  pinecone: {
    apiKey: process.env.PINECONE_API_KEY,
    index: process.env.PINECONE_INDEX,
  },
};

['mongoUri', 'jwtSecret'].forEach((k) => {
  if (!env[k]) throw new Error(`Missing required env variable for: ${k}`);
});

if (!['openai', 'gemini'].includes(env.aiProvider)) {
  throw new Error('AI_PROVIDER must be openai or gemini');
}
if (env.aiProvider === 'openai' && !env.openai.apiKey) {
  throw new Error('OPENAI_API_KEY is required when AI_PROVIDER=openai');
}
if (env.aiProvider === 'gemini' && !env.gemini.apiKey) {
  throw new Error('GEMINI_API_KEY is required when AI_PROVIDER=gemini');
}
if (!env.pinecone.apiKey) {
  throw new Error('PINECONE_API_KEY is required');
}
if (!env.pinecone.index) {
  throw new Error('PINECONE_INDEX is required');
}
