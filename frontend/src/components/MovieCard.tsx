// Movie Card Component

import React from 'react';
import { motion } from 'framer-motion';
import { MovieInsight } from '../types';
import SentimentBadge from './SentimentBadge';

interface MovieCardProps {
  movie: MovieInsight;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-5xl mx-auto bg-secondary rounded-2xl shadow-card hover:shadow-card-hover 
                 transition-shadow duration-300 overflow-hidden border border-accent"
    >
      <div className="grid md:grid-cols-3 gap-6 p-6">
        {/* Poster Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="md:col-span-1"
        >
          <img
            src={movie.poster}
            alt={`${movie.title} poster`}
            className="w-full h-auto rounded-lg shadow-lg object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://via.placeholder.com/300x450?text=No+Poster';
            }}
          />
        </motion.div>

        {/* Details Section */}
        <div className="md:col-span-2 space-y-4">
          {/* Title and Year */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <h2 className="text-3xl font-bold text-white mb-2">{movie.title}</h2>
            <div className="flex items-center gap-4 text-gray-300">
              <span className="flex items-center gap-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                {movie.year}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-yellow-400 font-semibold">{movie.rating}</span>
              </span>
            </div>
          </motion.div>

          {/* Plot */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="bg-primary/50 p-4 rounded-lg"
          >
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">Plot</h3>
            <p className="text-gray-200 leading-relaxed">{movie.plot}</p>
          </motion.div>

          {/* Cast */}
          {movie.cast.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">Cast</h3>
              <div className="flex flex-wrap gap-2">
                {movie.cast.map((actor, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-accent/50 text-gray-200 rounded-full text-sm"
                  >
                    {actor}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* AI Sentiment Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="bg-gradient-to-br from-accent/30 to-highlight/10 p-4 rounded-lg border border-highlight/30"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide flex items-center gap-2">
                <svg className="w-5 h-5 text-highlight" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 7H7v6h6V7z" />
                  <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd" />
                </svg>
                AI Sentiment Analysis
              </h3>
              <SentimentBadge sentiment={movie.sentimentClassification} />
            </div>
            <p className="text-gray-200 leading-relaxed italic">{movie.aiSummary}</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;
