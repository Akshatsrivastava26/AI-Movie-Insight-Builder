// Utility functions

/**
 * Validates IMDb ID format
 * Must start with 'tt' followed by 7-10 digits
 */
export const isValidImdbId = (imdbId: string): boolean => {
  const imdbIdRegex = /^tt\d{7,10}$/;
  return imdbIdRegex.test(imdbId);
};

/**
 * Sanitize movie data to prevent injection attacks
 */
export const sanitizeString = (str: string): string => {
  return str
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .trim();
};

/**
 * Parse actors string to array
 */
export const parseActors = (actorsString: string): string[] => {
  return actorsString
    .split(',')
    .map(actor => sanitizeString(actor))
    .filter(actor => actor.length > 0)
    .slice(0, 10); // Limit to top 10 actors
};

/**
 * Delay helper for rate limiting
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};
