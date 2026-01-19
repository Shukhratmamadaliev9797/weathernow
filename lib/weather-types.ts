export interface WeatherData {
  current: {
    name: string
    sys: {
      country: string
    }
    main: {
      temp: number
      humidity: number
      feels_like: number
    }
    weather: Array<{
      id: number
      main: string
      description: string
      icon: string
    }>
    wind: {
      speed: number
    }
    dt: number
  }
  forecast: {
    list: Array<{
      dt: number
      main: {
        temp: number
        humidity: number
      }
      weather: Array<{
        id: number
        main: string
        description: string
        icon: string
      }>
    }>
  }
}

export interface HourlyForecast {
  time: string
  temp: number
  hour: number
}

export interface DailyForecast {
  day: string
  condition: string
  temp: number
  icon: string
}

export function getWeatherIcon(weatherId: number): string {
  if (weatherId >= 200 && weatherId < 300) return 'thunderstorm'
  if (weatherId >= 300 && weatherId < 400) return 'drizzle'
  if (weatherId >= 500 && weatherId < 600) return 'rain'
  if (weatherId >= 600 && weatherId < 700) return 'snow'
  if (weatherId >= 700 && weatherId < 800) return 'mist'
  if (weatherId === 800) return 'clear'
  if (weatherId > 800) return 'clouds'
  return 'clouds'
}

// Use OpenWeather's icon API for transparent weather icons
// Icon codes: https://openweathermap.org/weather-conditions
export function getWeatherImageUrl(iconCode: string): string {
  // Use @4x for high resolution icons with transparent background
  return `https://openweathermap.org/img/wn/${iconCode}@4x.png`
}

export function getWeatherImage(weatherId: number): string {
  // Fallback mapping from weather ID to icon code
  if (weatherId >= 200 && weatherId < 300) return getWeatherImageUrl('11d') // thunderstorm
  if (weatherId >= 300 && weatherId < 400) return getWeatherImageUrl('09d') // drizzle
  if (weatherId >= 500 && weatherId < 600) return getWeatherImageUrl('10d') // rain
  if (weatherId >= 600 && weatherId < 700) return getWeatherImageUrl('13d') // snow
  if (weatherId >= 700 && weatherId < 800) return getWeatherImageUrl('50d') // mist
  if (weatherId === 800) return getWeatherImageUrl('01d') // clear
  if (weatherId > 800) return getWeatherImageUrl('02d') // clouds
  return getWeatherImageUrl('03d') // default clouds
}

// Returns a video URL based on weather condition for background
// Custom Dropbox videos - using raw=1 for direct download
export function getWeatherVideoUrl(weatherId: number): string {
  // Video URLs from Dropbox
  const clearVideo = '/clear.mp4'
  const cloudyVideo = '/cloud.mp4'
  const stormVideo = '/Storm.mp4'
  const snowVideo = '/Snowing.mp4'
  const rainVideo = '/rain.mp4'
  
  if (weatherId >= 200 && weatherId < 300) {
    // Thunderstorm
    return stormVideo
  }
  if (weatherId >= 300 && weatherId < 400) {
    // Drizzle
    return rainVideo
  }
  if (weatherId >= 500 && weatherId < 600) {
    // Rain
    return rainVideo
  }
  if (weatherId >= 600 && weatherId < 700) {
    // Snow
    return snowVideo
  }
  if (weatherId >= 700 && weatherId < 800) {
    // Mist/Fog - use cloudy
    return cloudyVideo
  }
  if (weatherId === 800) {
    // Clear sky
    return clearVideo
  }
  // Cloudy (801-804)
  return cloudyVideo
}

// Returns gradient colors based on weather for fallback
export function getWeatherGradient(weatherId: number): string {
  if (weatherId >= 200 && weatherId < 300) return 'from-slate-900 via-purple-900 to-slate-800' // Thunderstorm
  if (weatherId >= 300 && weatherId < 500) return 'from-slate-700 via-blue-800 to-slate-900' // Drizzle/Rain
  if (weatherId >= 500 && weatherId < 600) return 'from-slate-800 via-blue-900 to-gray-900' // Rain
  if (weatherId >= 600 && weatherId < 700) return 'from-slate-200 via-blue-100 to-white' // Snow
  if (weatherId >= 700 && weatherId < 800) return 'from-gray-400 via-gray-500 to-gray-600' // Mist
  if (weatherId === 800) return 'from-sky-400 via-blue-500 to-indigo-600' // Clear
  return 'from-gray-600 via-slate-700 to-gray-800' // Cloudy
}

export function getWeatherDescription(weatherId: number): string {
  if (weatherId >= 200 && weatherId < 300) return 'Storm with Rain'
  if (weatherId >= 300 && weatherId < 400) return 'Light Drizzle'
  if (weatherId >= 500 && weatherId < 600) return 'Rainy'
  if (weatherId >= 600 && weatherId < 700) return 'Snow'
  if (weatherId >= 700 && weatherId < 800) return 'Misty'
  if (weatherId === 800) return 'Clear Sky'
  if (weatherId === 801) return 'Few Clouds'
  if (weatherId === 802) return 'Scattered Clouds'
  if (weatherId === 803 || weatherId === 804) return 'Cloudy'
  return 'Partly Cloudy'
}
