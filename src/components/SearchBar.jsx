import { useState } from 'react';

export default function SearchBar({ onSearch, isLoading }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city name (e.g., London, New York)"
          className="search-input pr-12"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-primary-500 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 disabled:text-gray-400 dark:disabled:text-gray-600 transition-all duration-200 hover:scale-110"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-primary-500 dark:border-primary-400 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
        </button>
      </form>
      
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 text-center transition-colors duration-300">
        Search for any city to get current weather conditions
      </p>
    </div>
  );
}