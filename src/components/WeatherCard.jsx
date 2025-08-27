import { getWeatherDescription, getWindDirection } from '../utils/weatherApi';
import CurrentTime from './CurrentTime';

export default function WeatherCard({ weatherData, locationData }) {
  const { description, icon } = getWeatherDescription(weatherData.weatherCode, weatherData.isDay);
  const windDirection = getWindDirection(weatherData.windDirection);

  const getTemperatureColor = (temp) => {
    if (temp >= 30) return 'text-red-600';
    if (temp >= 20) return 'text-orange-500';
    if (temp >= 10) return 'text-yellow-600';
    if (temp >= 0) return 'text-blue-500';
    return 'text-blue-700';
  };

  return (
    <div className="weather-card p-6 max-w-lg mx-auto animate-slide-up">
      {/* Current Time Display */}
      <CurrentTime 
        timezone={locationData.timezone} 
        locationName={locationData.name}
      />
      
      {/* Location Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white transition-colors duration-300">{locationData.name}</h2>
        <p className="text-gray-600 dark:text-gray-400 transition-colors duration-300">{locationData.country}</p>
      </div>

      {/* Main Temperature */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-2">
          <span className="text-6xl mr-3 animate-bounce-gentle">{icon}</span>
          <div>
            <span className={`text-5xl font-bold ${getTemperatureColor(weatherData.temperature)}`}>
              {weatherData.temperature}°
            </span>
            <span className="text-lg text-gray-600 dark:text-gray-400 ml-1 transition-colors duration-300">{weatherData.units.temperature}</span>
          </div>
        </div>
        <p className="text-xl text-gray-700 dark:text-gray-300 capitalize transition-colors duration-300">{description}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">
          Feels like {weatherData.apparentTemperature}°{weatherData.units.temperature}
        </p>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="weather-stat">
          <div className="flex items-center">
            <span className="text-blue-500 mr-2">💧</span>
            <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">Humidity</span>
          </div>
          <span className="font-semibold text-gray-800 dark:text-white transition-colors duration-300">{weatherData.humidity}%</span>
        </div>

        <div className="weather-stat">
          <div className="flex items-center">
            <span className="text-green-500 mr-2">🌪️</span>
            <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">Wind</span>
          </div>
          <span className="font-semibold text-gray-800 dark:text-white transition-colors duration-300">
            {weatherData.windSpeed} {weatherData.units.windSpeed} {windDirection}
          </span>
        </div>

        <div className="weather-stat">
          <div className="flex items-center">
            <span className="text-purple-500 mr-2">🗜️</span>
            <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">Pressure</span>
          </div>
          <span className="font-semibold text-gray-800 dark:text-white transition-colors duration-300">
            {Math.round(weatherData.pressure)} {weatherData.units.pressure}
          </span>
        </div>

        <div className="weather-stat">
          <div className="flex items-center">
            <span className="text-gray-500 mr-2">☁️</span>
            <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">Cloud Cover</span>
          </div>
          <span className="font-semibold text-gray-800 dark:text-white transition-colors duration-300">{weatherData.cloudCover}%</span>
        </div>
      </div>

      {/* Additional Info */}
      {weatherData.precipitation > 0 && (
        <div className="weather-stat">
          <div className="flex items-center">
            <span className="text-blue-600 mr-2">🌧️</span>
            <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">Precipitation</span>
          </div>
          <span className="font-semibold text-gray-800 dark:text-white transition-colors duration-300">
            {weatherData.precipitation} {weatherData.units.precipitation}
          </span>
        </div>
      )}

      {/* Time Indicator */}
      <div className="text-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <p className="text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">
          Current conditions • {weatherData.isDay ? '🌅 Day' : '🌙 Night'} • Updated live
        </p>
      </div>
    </div>
  );
}