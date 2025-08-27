import { useState, useEffect } from 'react';
import { formatTime12Hour, formatDate, getTimezoneAbbreviation } from '../utils/timeUtils';

export default function CurrentTime({ timezone, locationName, is24Hour = false }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const updateTime = () => {
      if (timezone) {
        // Create a date object adjusted for the specific timezone
        const now = new Date();
        const timeInTimezone = new Date(now.toLocaleString("en-US", { timeZone: timezone }));
        setCurrentTime(timeInTimezone);
      } else {
        setCurrentTime(new Date());
      }
    };

    // Update immediately
    updateTime();

    // Update every second
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [timezone]);

  const timeString = is24Hour 
    ? currentTime.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false,
        timeZone: timezone 
      })
    : currentTime.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true,
        timeZone: timezone 
      });

  const dateString = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: timezone
  });

  const timezoneAbbr = timezone ? getTimezoneAbbreviation(timezone) : 'Local';

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-4 mb-4 border border-blue-100 dark:border-gray-600 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <span className="text-2xl mr-3 animate-pulse">🕐</span>
          <div>
            <div className="text-2xl font-bold text-gray-800 dark:text-white transition-colors duration-300">
              {timeString}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">
              {locationName && `${locationName} • `}{timezoneAbbr}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-300">
            {dateString}
          </div>
        </div>
      </div>
    </div>
  );
}