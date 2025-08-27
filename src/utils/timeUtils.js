/**
 * Utility functions for time formatting and timezone handling
 */

/**
 * Format time in 12-hour format with AM/PM
 */
export function formatTime12Hour(date) {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

/**
 * Format time in 24-hour format
 */
export function formatTime24Hour(date) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}

/**
 * Format date in a readable format
 */
export function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Get timezone abbreviation from timezone string
 */
export function getTimezoneAbbreviation(timezone) {
  try {
    const date = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      timeZoneName: 'short'
    });
    
    const parts = formatter.formatToParts(date);
    const timeZonePart = parts.find(part => part.type === 'timeZoneName');
    return timeZonePart ? timeZonePart.value : timezone.split('/').pop();
  } catch (error) {
    return timezone.split('/').pop();
  }
}

/**
 * Get current time in a specific timezone
 */
export function getCurrentTimeInTimezone(timezone) {
  try {
    return new Date().toLocaleString('en-US', {
      timeZone: timezone
    });
  } catch (error) {
    return new Date().toLocaleString();
  }
}