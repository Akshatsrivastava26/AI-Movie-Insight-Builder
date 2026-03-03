// Validation middleware

import { Request, Response, NextFunction } from 'express';
import { isValidImdbId } from '../utils/helpers';
import { AppError } from './errorHandler';

/**
 * Validate IMDb ID parameter
 */
export const validateImdbId = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { imdbId } = req.params;

  if (!imdbId) {
    throw new AppError(400, 'IMDb ID is required');
  }

  if (!isValidImdbId(imdbId)) {
    throw new AppError(
      400,
      'Invalid IMDb ID format. Must start with "tt" followed by 7-10 digits (e.g., tt0133093)'
    );
  }

  next();
};
