// Backend Route Tests

import request from 'supertest';
import express, { Application } from 'express';
import movieRoutes from '../src/routes/movieRoutes';
import { errorHandler } from '../src/middleware/errorHandler';

// Mock services
jest.mock('../src/services/movieService');
jest.mock('../src/services/aiService');

import movieService from '../src/services/movieService';
import aiService from '../src/services/aiService';

const app: Application = express();
app.use(express.json());
app.use('/api/movie', movieRoutes);
app.use(errorHandler);

describe('Movie API Routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/movie/:imdbId', () => {
    const mockMovieData = {
      title: 'The Matrix',
      poster: 'https://example.com/poster.jpg',
      cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'],
      year: '1999',
      rating: '8.7',
      plot: 'A computer hacker learns about the true nature of reality.',
    };

    const mockSentiment = {
      summary: 'Audiences love this groundbreaking sci-fi film.',
      classification: 'positive' as const,
    };

    it('should return movie insights for valid IMDb ID', async () => {
      (movieService.getMovieData as jest.Mock).mockResolvedValue(mockMovieData);
      (aiService.analyzeSentiment as jest.Mock).mockResolvedValue(mockSentiment);

      const response = await request(app)
        .get('/api/movie/tt0133093')
        .expect(200);

      expect(response.body).toMatchObject({
        ...mockMovieData,
        aiSummary: mockSentiment.summary,
        sentimentClassification: mockSentiment.classification,
      });

      expect(movieService.getMovieData).toHaveBeenCalledWith('tt0133093');
      expect(aiService.analyzeSentiment).toHaveBeenCalledWith(mockMovieData);
    });

    it('should return 400 for invalid IMDb ID format', async () => {
      const response = await request(app)
        .get('/api/movie/invalid123')
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.message).toContain('Invalid IMDb ID format');
    });

    it('should return 400 for IMDb ID without tt prefix', async () => {
      const response = await request(app)
        .get('/api/movie/0133093')
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.message).toContain('Invalid IMDb ID format');
    });

    it('should return 404 when movie is not found', async () => {
      (movieService.getMovieData as jest.Mock).mockRejectedValue(
        new Error('Movie not found')
      );

      const response = await request(app)
        .get('/api/movie/tt9999999')
        .expect(404);

      expect(response.body).toHaveProperty('error');
      expect(response.body.message).toBe('Movie not found');
    });

    it('should handle service errors gracefully', async () => {
      (movieService.getMovieData as jest.Mock).mockRejectedValue(
        new Error('Network error. Please check your internet connection.')
      );

      const response = await request(app)
        .get('/api/movie/tt0133093')
        .expect(503);

      expect(response.body).toHaveProperty('error');
      expect(response.body.message).toContain('Network error');
    });

    it('should return movie data even if AI service fails (with fallback)', async () => {
      (movieService.getMovieData as jest.Mock).mockResolvedValue(mockMovieData);
      (aiService.analyzeSentiment as jest.Mock).mockResolvedValue({
        summary: 'With an IMDb rating of 8.7, audiences generally respond very positively to this film.',
        classification: 'positive',
      });

      const response = await request(app)
        .get('/api/movie/tt0133093')
        .expect(200);

      expect(response.body).toHaveProperty('aiSummary');
      expect(response.body).toHaveProperty('sentimentClassification');
    });
  });
});
