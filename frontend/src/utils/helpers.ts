// Utility functions

/**
 * Validates IMDb ID format
 */
export const isValidImdbId = (imdbId: string): boolean => {
  const imdbIdRegex = /^tt\d{7,10}$/;
  return imdbIdRegex.test(imdbId.trim());
};

/**
 * Format IMDb ID by removing spaces and converting to lowercase
 */
export const formatImdbId = (imdbId: string): string => {
  return imdbId.trim().toLowerCase();
};

/**
 * Get sentiment color classes
 */
export const getSentimentColor = (
  sentiment: 'positive' | 'mixed' | 'negative'
): { bg: string; text: string; border: string } => {
  switch (sentiment) {
    case 'positive':
      return {
        bg: 'bg-green-500/20',
        text: 'text-green-400',
        border: 'border-green-500',
      };
    case 'mixed':
      return {
        bg: 'bg-yellow-500/20',
        text: 'text-yellow-400',
        border: 'border-yellow-500',
      };
    case 'negative':
      return {
        bg: 'bg-red-500/20',
        text: 'text-red-400',
        border: 'border-red-500',
      };
  }
};

/**
 * Truncate text to specified length
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
