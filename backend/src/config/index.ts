// Configuration and environment variables

import dotenv from 'dotenv';

dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  omdbApiKey: string;
  openaiApiKey: string;
  frontendUrl: string;
}

const config: Config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  omdbApiKey: process.env.OMDB_API_KEY || '',
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
};

// Validate required environment variables
export const validateConfig = (): void => {
  const missing: string[] = [];

  if (!config.omdbApiKey) missing.push('OMDB_API_KEY');
  if (!config.openaiApiKey) missing.push('OPENAI_API_KEY');

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}\n` +
      'Please copy .env.example to .env and fill in the required values.'
    );
  }
};

export default config;
