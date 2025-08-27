import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
// import TimeSettings from './components/TimeSettings';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import LoadingCard from './components/LoadingCard';
import ErrorCard from './components/ErrorCard';
import { getCityCoordinates, getCurrentWeather } from './utils/weatherApi';

function WeatherApp() {
  const [weatherData, setWeatherData] = useState(null);
  const [locationData, setLocationData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSearchQuery, setLastSearchQuery] = useState('');
  const [is24Hour, setIs24Hour] = useState(false);

  const handleSearch = async (cityName) => {
    setIsLoading(true);
    setError(null);
    setLastSearchQuery(cityName);

    try {
      // Get city coordinates
      const location = await getCityCoordinates(cityName);
      setLocationData(location);

      // Get weather data
      const weather = await getCurrentWeather(location.latitude, location.longitude);
      setWeatherData(weather);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setLocationData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (lastSearchQuery) {
      handleSearch(lastSearchQuery);
    }
  };

  return (
    <div className="min-h-screen weather-gradient dark:weather-gradient-dark p-4 transition-all duration-500">
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        {/* <TimeSettings 
          is24Hour={is24Hour} 
          onToggle24Hour={() => setIs24Hour(!is24Hour)} 
        /> */}
        <ThemeToggle />
      </div>
      
      <div className="container mx-auto max-w-2xl">
        {/* Header */}
        <header className="text-center mb-8 pt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 animate-fade-in">
            Weather Now ⏰
          </h1>
          <p className="text-white/90 text-lg animate-fade-in">
            Get instant weather updates with local time for any city
          </p>
          <div className="flex items-center justify-center mt-3 text-white/80 animate-fade-in">
            <span className="text-sm">Perfect for outdoor enthusiasts</span>
            <span className="ml-2">🏔️</span>
          </div>
        </header>

        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {/* Content Area */}
        <div className="mb-8">
          {isLoading && <LoadingCard />}
          
          {error && !isLoading && (
            <ErrorCard error={error} onRetry={handleRetry} />
          )}
          
          {weatherData && locationData && !isLoading && !error && (
            <WeatherCard 
              weatherData={weatherData} 
              locationData={locationData} 
            />
          )}
          
          {!weatherData && !isLoading && !error && (
            <div className="weather-card p-8 max-w-md mx-auto text-center">
              <div className="mb-4">
                <span className="text-6xl animate-bounce-gentle">🌤️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 transition-colors duration-300">
                Welcome to Weather Now
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 transition-colors duration-300">
                Enter a city name above to get current weather conditions instantly.
              </p>
              <div className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
                <p className="mb-2">Popular searches:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['London', 'New York', 'Tokyo', 'Paris'].map(city => (
                    <button
                      key={city}
                      onClick={() => handleSearch(city)}
                      className="btn-secondary"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center text-white/70 text-sm animate-fade-in">
          <p>Powered by Open-Meteo API • Real-time weather & time • Built for outdoor enthusiasts</p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <WeatherApp />
    </ThemeProvider>
  );
}

export default App;