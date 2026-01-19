import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const city = searchParams.get('city')
  const lat = searchParams.get('lat')
  const lon = searchParams.get('lon')

  const apiKey = "a12959532b4e5020f1a5510f4c0cc28e";

  if (!apiKey) {
    return NextResponse.json(
      { error: 'OpenWeather API key not configured' },
      { status: 500 }
    )
  }

  try {
    let weatherUrl: string
    let forecastUrl: string

    if (lat && lon) {
      weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    } else if (city) {
      // Check if input looks like a postal/zip code (contains numbers and possibly letters)
      const isPostalCode = /^[A-Za-z0-9\s-]+$/.test(city) && /\d/.test(city)
      
      if (isPostalCode) {
        // Try geocoding API first to get coordinates from postal code
        const geoUrl = `https://api.openweathermap.org/geo/1.0/zip?zip=${encodeURIComponent(city.replace(/\s/g, ''))}&appid=${apiKey}`
        const geoRes = await fetch(geoUrl)
        
        if (geoRes.ok) {
          const geoData = await geoRes.json()
          weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${geoData.lat}&lon=${geoData.lon}&appid=${apiKey}&units=metric`
          forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${geoData.lat}&lon=${geoData.lon}&appid=${apiKey}&units=metric`
        } else {
          // Fallback to city name search if postal code fails
          weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
          forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
        }
      } else {
        weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
        forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
      }
    } else {
      return NextResponse.json(
        { error: 'City or coordinates required' },
        { status: 400 }
      )
    }

    const [weatherRes, forecastRes] = await Promise.all([
      fetch(weatherUrl),
      fetch(forecastUrl)
    ])

    if (!weatherRes.ok) {
      const errorData = await weatherRes.json()
      return NextResponse.json(
        { error: errorData.message || 'Failed to fetch weather data' },
        { status: weatherRes.status }
      )
    }

    const weatherData = await weatherRes.json()
    const forecastData = await forecastRes.json()

    return NextResponse.json({
      current: weatherData,
      forecast: forecastData
    })
  } catch (error) {
    console.error('Weather API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch weather data' },
      { status: 500 }
    )
  }
}
