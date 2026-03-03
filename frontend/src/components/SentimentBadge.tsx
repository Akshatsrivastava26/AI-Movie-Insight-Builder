// Sentiment Badge Component

import React from 'react';
import { getSentimentColor } from '../utils/helpers';

interface SentimentBadgeProps {
  sentiment: 'positive' | 'mixed' | 'negative';
}

const SentimentBadge: React.FC<SentimentBadgeProps> = ({ sentiment }) => {
  const colors = getSentimentColor(sentiment);

  const getIcon = () => {
    switch (sentiment) {
      case 'positive':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-7.536 5.879a1 1 0 001.415 0 3 3 0 014.242 0 1 1 0 001.415-1.415 5 5 0 00-7.072 0 1 1 0 000 1.415z" clipRule="evenodd" />
          </svg>
        );
      case 'mixed':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-5 6a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
      case 'negative':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-5 6a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 ${colors.bg} ${colors.text} ${colors.border}`}
    >
      {getIcon()}
      <span className="font-semibold capitalize">{sentiment}</span>
    </div>
  );
};

export default SentimentBadge;
