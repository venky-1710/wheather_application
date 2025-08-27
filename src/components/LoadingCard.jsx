export default function LoadingCard() {
  return (
    <div className="weather-card p-6 max-w-lg mx-auto">
      {/* Time Display Skeleton */}
      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 mb-4 transition-colors duration-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="loading-pulse w-8 h-8 rounded-full mr-3"></div>
            <div>
              <div className="loading-pulse h-8 w-24 mb-1"></div>
              <div className="loading-pulse h-4 w-20"></div>
            </div>
          </div>
          <div className="loading-pulse h-4 w-32"></div>
        </div>
      </div>
      
      {/* Location Header Skeleton */}
      <div className="text-center mb-6">
        <div className="loading-pulse h-8 w-32 mx-auto mb-2"></div>
        <div className="loading-pulse h-4 w-24 mx-auto"></div>
      </div>

      {/* Main Temperature Skeleton */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="loading-pulse w-16 h-16 rounded-full mr-4"></div>
          <div className="loading-pulse h-16 w-24"></div>
        </div>
        <div className="loading-pulse h-6 w-40 mx-auto mb-2"></div>
        <div className="loading-pulse h-4 w-32 mx-auto"></div>
      </div>

      {/* Weather Details Grid Skeleton */}
      <div className="grid grid-cols-2 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-gray-50 rounded-lg p-3">
            <div className="loading-pulse h-4 w-16 mb-2"></div>
            <div className="loading-pulse h-5 w-12"></div>
          </div>
        ))}
      </div>

      {/* Loading indicator */}
      <div className="text-center mt-6">
        <div className="inline-flex items-center text-primary-500 dark:text-primary-400 transition-colors duration-300">
          <div className="w-4 h-4 border-2 border-primary-500 dark:border-primary-400 border-t-transparent rounded-full animate-spin mr-2"></div>
          <span className="text-sm transition-colors duration-300">Fetching weather & time data...</span>
        </div>
      </div>
    </div>
  );
}