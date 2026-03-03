// API service for making requests to backend

import axios, { AxiosError } from 'axios';
import { MovieInsight, ApiError } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch movie insights by IMDb ID
 */
export const fetchMovieInsights = async (imdbId: string): Promise<MovieInsight> => {
  try {
    const response = await apiClient.get<MovieInsight>(`/api/movie/${imdbId}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiError>;
      
      if (axiosError.response?.data?.message) {
        throw new Error(axiosError.response.data.message);
      }
      
      if (axiosError.code === 'ECONNABORTED') {
        throw new Error('Request timeout. Please try again.');
      }
      
      if (!axiosError.response) {
        throw new Error('Cannot connect to server. Please check if the backend is running.');
      }
      
      throw new Error('Failed to fetch movie data');
    }
    
    throw new Error('An unexpected error occurred');
  }
};

/**
 * Health check
 */
export const checkHealth = async (): Promise<boolean> => {
  try {
    await apiClient.get('/health');
    return true;
  } catch {
    return false;
  }
};
