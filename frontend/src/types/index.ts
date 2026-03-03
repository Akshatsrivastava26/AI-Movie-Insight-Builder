// TypeScript interfaces for frontend

export interface MovieInsight {
  title: string;
  poster: string;
  cast: string[];
  year: string;
  rating: string;
  plot: string;
  aiSummary: string;
  sentimentClassification: 'positive' | 'mixed' | 'negative';
}

export interface ApiError {
  error: string;
  message: string;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
