// Main App Component

import { useState } from 'react';
import { motion } from 'framer-motion';
import SearchInput from './components/SearchInput';
import MovieCard from './components/MovieCard';
import ErrorMessage from './components/ErrorMessage';
import LoadingSpinner from './components/LoadingSpinner';
import { fetchMovieInsights } from './services/api';
import { MovieInsight, LoadingState } from './types';

function App() {
  const [movie, setMovie] = useState<MovieInsight | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string>('');

  const handleSearch = async (imdbId: string) => {
    setLoadingState('loading');
    setError('');
    setMovie(null);

    try {
      const data = await fetchMovieInsights(imdbId);
      setMovie(data);
      setLoadingState('success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setLoadingState('error');
    }
  };

  const handleRetry = () => {
    setLoadingState('idle');
    setError('');
    setMovie(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-primary">
      {/* Header */}
      <header className="py-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            AI Movie Insight Builder
          </h1>
          <p className="text-gray-400 text-lg">
            Discover movies with AI-powered sentiment analysis
          </p>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="space-y-8"
        >
          {/* Search Section */}
          <SearchInput onSearch={handleSearch} isLoading={loadingState === 'loading'} />

          {/* Loading State */}
          {loadingState === 'loading' && <LoadingSpinner />}

          {/* Error State */}
          {loadingState === 'error' && error && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}

          {/* Success State */}
          {loadingState === 'success' && movie && <MovieCard movie={movie} />}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 mt-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center text-gray-500 text-sm"
        >
          <p>
            Built with React, TypeScript, Tailwind CSS, and OpenAI
          </p>
          <p className="mt-2">
            Movie data powered by OMDb API
          </p>
        </motion.div>
      </footer>
    </div>
  );
}

export default App;
