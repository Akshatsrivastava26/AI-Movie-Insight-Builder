// Express server entry point

import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import config, { validateConfig } from './config';
import movieRoutes from './routes/movieRoutes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

// Validate environment variables
try {
  validateConfig();
} catch (error) {
  console.error('Configuration Error:', error instanceof Error ? error.message : error);
  process.exit(1);
}

const app: Application = express();

// Middleware
app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
  });
});

// API routes
app.use('/api/movie', movieRoutes);

// 404 handler
app.use(notFoundHandler);

// Global error handler
app.use(errorHandler);

// Start server
const PORT = config.port;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${config.nodeEnv}`);
  console.log(`🌐 CORS enabled for: ${config.frontendUrl}`);
  console.log(`✅ Health check: http://localhost:${PORT}/health`);
});

export default app;
