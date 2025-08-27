export default function ErrorCard({ error, onRetry }) {
  const getErrorIcon = () => {
    if (error.includes('not found')) return '🏙️';
    if (error.includes('network') || error.includes('fetch')) return '📡';
    return '⚠️';
  };

  return (
    <div className="weather-card p-6 max-w-lg mx-auto text-center animate-fade-in">
      <div className="mb-4">
        <span className="text-6xl">{getErrorIcon()}</span>
      </div>
      
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 transition-colors duration-300">
        Oops! Something went wrong
      </h3>
      
      <p className="text-gray-600 dark:text-gray-400 mb-6 transition-colors duration-300">
        {error}
      </p>

      <button
        onClick={onRetry}
        className="btn-primary"
      >
        Try Again
      </button>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <p className="text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">
          💡 Tip: Make sure you're connected to the internet and try searching for a major city with timezone data
        </p>
      </div>
    </div>
  );
}