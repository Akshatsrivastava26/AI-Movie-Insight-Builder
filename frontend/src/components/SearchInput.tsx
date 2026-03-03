// Search Input Component

import React, { useState } from 'react';
import { isValidImdbId, formatImdbId } from '../utils/helpers';

interface SearchInputProps {
  onSearch: (imdbId: string) => void;
  isLoading: boolean;
}

const SearchInput: React.FC<SearchInputProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const formattedId = formatImdbId(input);

    if (!formattedId) {
      setError('Please enter an IMDb ID');
      return;
    }

    if (!isValidImdbId(formattedId)) {
      setError('Invalid IMDb ID format. Must start with "tt" followed by digits (e.g., tt0133093)');
      return;
    }

    onSearch(formattedId);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter IMDb ID (e.g., tt0133093)"
            className="w-full px-6 py-4 bg-secondary text-white border-2 border-accent rounded-lg 
                     focus:outline-none focus:border-highlight transition-colors duration-200
                     placeholder-gray-400 text-lg"
            disabled={isLoading}
          />
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
            tt#######
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-highlight hover:bg-highlight/80 text-white font-semibold py-4 px-6 
                   rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                   transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Movie...
            </span>
          ) : (
            'Get Movie Insights'
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-gray-400 text-sm">
        <p>Try examples: <span className="text-highlight cursor-pointer hover:underline" onClick={() => setInput('tt0133093')}>tt0133093</span> (The Matrix), 
        <span className="text-highlight cursor-pointer hover:underline ml-2" onClick={() => setInput('tt0111161')}>tt0111161</span> (Shawshank Redemption)</p>
      </div>
    </div>
  );
};

export default SearchInput;
