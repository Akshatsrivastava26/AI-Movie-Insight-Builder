// Movie routes

import express, { Request, Response, NextFunction } from 'express';
import movieService from '../services/movieService';
import aiService from '../services/aiService';
import { validateImdbId } from '../middleware/validation';
import { MovieInsight } from '../types';

const router = express.Router();

/**
 * GET /api/movie/:imdbId
 * Fetch movie data and AI sentiment analysis
 */
router.get(
  '/:imdbId',
  validateImdbId,
  async (req: Request, res: Response<MovieInsight>, next: NextFunction) => {
    try {
      const { imdbId } = req.params;

      // Fetch movie data from OMDb
      const movieData = await movieService.getMovieData(imdbId);

      // Generate AI sentiment analysis
      const sentiment = await aiService.analyzeSentiment(movieData);

      // Combine data
      const movieInsight: MovieInsight = {
        ...movieData,
        aiSummary: sentiment.summary,
        sentimentClassification: sentiment.classification,
      };

      res.json(movieInsight);
    } catch (error) {
      next(error);
    }
  }
);

export default router;
