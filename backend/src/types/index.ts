// TypeScript interfaces for the application

export interface MovieData {
  title: string;
  poster: string;
  cast: string[];
  year: string;
  rating: string;
  plot: string;
}

export interface AISentiment {
  summary: string;
  classification: 'positive' | 'mixed' | 'negative';
}

export interface MovieInsight extends MovieData {
  aiSummary: string;
  sentimentClassification: 'positive' | 'mixed' | 'negative';
}

export interface OMDbResponse {
  Title: string;
  Poster: string;
  Actors: string;
  Year: string;
  imdbRating: string;
  Plot: string;
  Response: string;
  Error?: string;
}

export interface ErrorResponse {
  error: string;
  message: string;
}
