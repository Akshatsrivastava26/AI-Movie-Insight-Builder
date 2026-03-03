// Movie service - handles OMDb API integration

import axios from 'axios';
import config from '../config';
import { MovieData, OMDbResponse } from '../types';
import { parseActors, sanitizeString } from '../utils/helpers';

class MovieService {
  private readonly baseUrl = 'http://www.omdbapi.com/';

  /**
   * Fetch movie data from OMDb API
   */
  async getMovieData(imdbId: string): Promise<MovieData> {
    try {
      const response = await axios.get<OMDbResponse>(this.baseUrl, {
        params: {
          apikey: config.omdbApiKey,
          i: imdbId,
          plot: 'short',
        },
        timeout: 10000, // 10 second timeout
      });

      const data = response.data;

      // Check if movie was found
      if (data.Response === 'False') {
        throw new Error(data.Error || 'Movie not found');
      }

      // Validate required fields
      if (!data.Title || !data.Year || !data.Plot) {
        throw new Error('Incomplete movie data received from OMDb');
      }

      // Parse and sanitize movie data
      const movieData: MovieData = {
        title: sanitizeString(data.Title),
        poster: data.Poster !== 'N/A' ? data.Poster : 'https://via.placeholder.com/300x450?text=No+Poster',
        cast: data.Actors !== 'N/A' ? parseActors(data.Actors) : [],
        year: sanitizeString(data.Year),
        rating: data.imdbRating !== 'N/A' ? data.imdbRating : 'N/A',
        plot: sanitizeString(data.Plot),
      };

      return movieData;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          throw new Error('Invalid OMDb API key. Please check your configuration.');
        }
        if (error.code === 'ECONNABORTED') {
          throw new Error('Request timeout. Please try again.');
        }
        if (!error.response) {
          throw new Error('Network error. Please check your internet connection.');
        }
      }
      
      // Re-throw known errors
      if (error instanceof Error) {
        throw error;
      }
      
      throw new Error('Failed to fetch movie data');
    }
  }
}

export default new MovieService();
