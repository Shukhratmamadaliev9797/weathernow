'use client'

import React from "react"

import { useState, useCallback, useEffect, useRef } from 'react'
import useSWR from 'swr'
import { WeatherData, HourlyForecast, DailyForecast, getWeatherIcon, getWeatherDescription, getWeatherVideoUrl, getWeatherGradient, getWeatherImageUrl } from '@/lib/weather-types'
import { WindIcon, HumidityIcon, LocationIcon, SearchIcon } from './weather-icons'
import { WelcomePage } from './welcome-page'

const fetcher = (url: string) => fetch(url).then(res => {
  if (!res.ok) throw new Error('Failed to fetch weather data')
  return res.json()
})

export function WeatherDisplay() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [city, setCity] = useState('')
  const [searchValue, setSearchValue] = useState('')
  const [activeTab, setActiveTab] = useState('temperature')
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoUrl, setVideoUrl] = useState<string>('https://www.dropbox.com/scl/fi/ebql1t1omkh700fqt57dk/clear.mp4?rlkey=klo4qy8bd2glg6nwp7ejx1xzs&st=xxq7s2sx&raw=1')
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [weatherGradient, setWeatherGradient] = useState('from-slate-900 via-blue-900 to-slate-800')
  
  const { data, error, isLoading } = useSWR<WeatherData>(
    city ? `/api/weather?city=${encodeURIComponent(city)}` : null,
    fetcher,
    { revalidateOnFocus: false }
  )

  useEffect(() => {
    if (data?.current?.weather?.[0]?.id) {
      const weatherId = data.current.weather[0].id
      const newVideoUrl = getWeatherVideoUrl(weatherId)
      const newGradient = getWeatherGradient(weatherId)
      setVideoUrl(newVideoUrl)
      setWeatherGradient(newGradient)
      setVideoLoaded(false)
    }
  }, [data?.current?.weather])

  const handleSearch = useCallback((searchCity: string) => {
    setCity(searchCity)
    setShowWelcome(false)
  }, [])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchValue.trim()) {
      handleSearch(searchValue.trim())
    }
  }

  if (showWelcome) {
    return <WelcomePage onSearch={handleSearch} />
  }

  const formatDateTime = () => {
    const date = new Date()
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    const hours = date.getHours()
    const minutes = date.getMinutes().toString().padStart(2, '0')
    const ampm = hours >= 12 ? 'PM' : 'AM'
    const hour12 = hours % 12 || 12
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}. ${hour12}:${minutes} ${ampm}`
  }

  const getHourlyData = () => {
    if (!data?.forecast?.list) return []
    return data.forecast.list.slice(0, 12).map((item) => {
      const date = new Date(item.dt * 1000)
      const hours = date.getHours()
      const ampm = hours >= 12 ? 'PM' : 'AM'
      const hour12 = hours % 12 || 12
      return {
        time: `${hour12} ${ampm}`,
        temp: Math.round(item.main.temp),
        icon: item.weather[0].icon,
        humidity: item.main.humidity
      }
    })
  }

  const getDailyData = () => {
    if (!data?.forecast?.list) return []
    const dailyMap = new Map<string, { temps: number[], minTemp: number, maxTemp: number, weather: { id: number, description: string, icon: string }, humidity: number, wind: number }>()
    
    data.forecast.list.forEach((item) => {
      const date = new Date(item.dt * 1000)
      const dayKey = date.toDateString()
      
      if (!dailyMap.has(dayKey)) {
        dailyMap.set(dayKey, { 
          temps: [], 
          minTemp: item.main.temp, 
          maxTemp: item.main.temp,
          weather: { id: item.weather[0].id, description: item.weather[0].description, icon: item.weather[0].icon },
          humidity: item.main.humidity,
          wind: 0
        })
      }
      const dayData = dailyMap.get(dayKey)!
      dayData.temps.push(item.main.temp)
      dayData.minTemp = Math.min(dayData.minTemp, item.main.temp)
      dayData.maxTemp = Math.max(dayData.maxTemp, item.main.temp)
    })

    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    
    return Array.from(dailyMap.entries()).slice(0, 7).map(([dateStr, dayData]) => {
      const date = new Date(dateStr)
      return {
        date: `${months[date.getMonth()]} ${date.getDate()}`,
        day: days[date.getDay()],
        condition: dayData.weather.description.charAt(0).toUpperCase() + dayData.weather.description.slice(1),
        maxTemp: Math.round(dayData.maxTemp),
        minTemp: Math.round(dayData.minTemp),
        icon: dayData.weather.icon,
        humidity: dayData.humidity,
        wind: Math.round((data?.current?.wind?.speed || 0) * 3.6)
      }
    })
  }

  const locationDisplay = data?.current 
    ? `${data.current.name}, ${data.current.sys.country}` 
    : city

  const precipitation = data?.current?.weather?.[0]?.id 
    ? (data.current.weather[0].id >= 200 && data.current.weather[0].id < 700 ? '80%' : '10%')
    : '0%'

  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-white/70 text-lg mb-4">Failed to load weather data</p>
          <button
            onClick={() => setShowWelcome(true)}
            className="px-6 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-400 transition-colors"
          >
            Try another location
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background gradient fallback */}
      <div className={`fixed inset-0 z-0 bg-gradient-to-br ${weatherGradient} transition-all duration-1000`} />
      
      {/* Background Video */}
      {videoUrl && (
        <video
          ref={videoRef}
          key={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={() => {
            setVideoLoaded(true)
            videoRef.current?.play()
          }}
          className={`fixed inset-0 z-[1] w-full h-full object-cover transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
          src={videoUrl}
        />
      )}
      
      {/* Dark overlay */}
      <div className="fixed inset-0 z-[2] bg-black/30" />

      {/* Main Content */}
      <div className="relative z-[3] min-h-screen p-3 sm:p-4 md:p-6">
        {/* Glass Effect Container */}
        <div className="backdrop-blur-xl bg-slate-900/40 rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl p-4 sm:p-6 md:p-8 min-h-[calc(100vh-1.5rem)] sm:min-h-[calc(100vh-2rem)] md:min-h-[calc(100vh-3rem)]">
          {/* Header */}
          <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 md:mb-8 animate-initial animate-fade-in-down">
            <div className="flex items-center gap-3 sm:gap-6">
              <h1 className=" text-xl sm:text-2xl font-serif italic text-white">Weather<span className="!text-red">now</span>.</h1>
              <div className="flex items-center gap-2 text-white">
                <LocationIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="font-medium text-sm sm:text-base truncate max-w-[120px] sm:max-w-none">{locationDisplay}</span>
              </div>
            </div>
          
            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full sm:w-auto order-last sm:order-none">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search area here..."
                className="flex-1 sm:flex-none w-full sm:w-48 md:w-64 lg:w-80 px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 outline-none focus:border-white/40 transition-colors text-sm sm:text-base"
              />
              <button
                type="submit"
                className="p-2 sm:p-3 bg-slate-800/80 hover:bg-slate-700 rounded-lg transition-colors flex-shrink-0"
              >
                <SearchIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </button>
            </form>

            {/* Profile Avatar */}
            <div className="hidden sm:block w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-pink-300 to-pink-400 overflow-hidden border-2 border-white/30 flex-shrink-0">
              <div className="w-full h-full bg-pink-300" />
            </div>
          </header>

          {/* Today's Weather Section */}
          <section className="mb-6 md:mb-8 animate-initial animate-fade-in-up delay-200">
            <h2 className="text-lg sm:text-xl text-white/90 mb-1 sm:mb-2">{"Today's Weather Forecast"}</h2>
            <p className="text-white/60 text-sm sm:text-base mb-4 sm:mb-6">{formatDateTime()}</p>
            
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
              {/* Left - Temperature */}
              <div>
                <div className="flex items-baseline gap-1 mb-2 animate-initial animate-fade-in-left delay-100">
                  {isLoading ? (
                    <div className="h-16 sm:h-24 w-24 sm:w-32 bg-white/10 rounded-xl animate-pulse" />
                  ) : (
                    <>
                      <span className="text-5xl sm:text-7xl md:text-8xl font-light text-white animate-scale-in">
                        {Math.round(data?.current?.main?.temp || 0)}
                      </span>
                      <span className="text-2xl sm:text-3xl text-white/80 animate-fade-in delay-200">°C</span>
                    </>
                  )}
                </div>
                <p className="text-white/60 text-sm sm:text-base mb-3 sm:mb-4">
                  Feels {Math.round(data?.current?.main?.feels_like || 0)}°C
                </p>
                <div className="w-12 sm:w-16 h-1 bg-blue-400 rounded-full mb-4 sm:mb-6" />
                
                {/* Tabs */}
                <div className="flex flex-wrap gap-3 sm:gap-6 text-xs sm:text-sm">
                  {['Temperature', 'Wind', 'Precipitation', 'Humidity'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab.toLowerCase())}
                      className={`flex items-center gap-1 sm:gap-2 pb-1 sm:pb-2 transition-colors ${
                        activeTab === tab.toLowerCase() 
                          ? 'text-white border-b-2 border-white' 
                          : 'text-white/50 hover:text-white/70'
                      }`}
                    >
                      {tab === 'Temperature' && <span className="text-xs">🌡</span>}
                      {tab === 'Wind' && <WindIcon className="w-3 h-3 sm:w-4 sm:h-4" />}
                      {tab === 'Precipitation' && <span className="text-xs">💧</span>}
                      {tab === 'Humidity' && <HumidityIcon className="w-3 h-3 sm:w-4 sm:h-4" />}
                      <span className="hidden xs:inline sm:inline">{tab}</span>
                      <span className="xs:hidden sm:hidden">{tab.slice(0, 4)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right - Weather Icon and Details */}
              <div className="flex items-center gap-4 sm:gap-6 bg-white/5 rounded-2xl p-4 sm:p-6 border border-white/10 animate-initial animate-fade-in-right delay-250 hover-lift">
                {data?.current?.weather?.[0]?.icon && (
                  <div className="animate-float">
                    <img 
                      src={getWeatherImageUrl(data.current.weather[0].icon) || "/placeholder.svg"}
                      alt="Weather"
                      className="w-20 h-20 sm:w-32 sm:h-32 md:w-40 md:h-40 object-contain drop-shadow-2xl"
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl text-white font-medium mb-2 sm:mb-4 animate-initial animate-fade-in delay-300">
                    {data?.current?.weather?.[0]?.id 
                      ? getWeatherDescription(data.current.weather[0].id)
                      : 'Loading...'}
                  </h3>
                  <div className="space-y-1 sm:space-y-2 text-white/70 text-sm sm:text-base">
                    <p className="flex items-center gap-2 animate-initial animate-fade-in-left delay-350">
                      <span className="text-sm">💧</span> Precipitation: {precipitation}
                    </p>
                    <p className="flex items-center gap-2 animate-initial animate-fade-in-left delay-400">
                      <HumidityIcon className="w-4 h-4" /> Humidity: {data?.current?.main?.humidity || 0}%
                    </p>
                    <p className="flex items-center gap-2 animate-initial animate-fade-in-left delay-450">
                      <WindIcon className="w-4 h-4" /> Wind: {Math.round((data?.current?.wind?.speed || 0) * 3.6)} km/h
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

{/* Hourly Forecast */}
          <section className="mb-6 md:mb-8 animate-initial animate-fade-in-up delay-300">
            <div className="bg-slate-800/50 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/10 animate-pulse-glow">
              <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2 scrollbar-thin">
                {isLoading ? (
                  Array(12).fill(0).map((_, i) => (
                    <div key={i} className="flex-shrink-0 w-14 sm:w-16 h-20 sm:h-24 bg-white/10 rounded-xl animate-pulse" />
                  ))
                ) : (
                  getHourlyData().map((hour, i) => (
                    <div 
                      key={i} 
                      className={`flex-shrink-0 flex flex-col items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 rounded-xl hover:bg-white/10 transition-all min-w-[50px] sm:min-w-[60px] hover-lift animate-initial animate-fade-in-up`}
                      style={{ animationDelay: `${400 + i * 50}ms` }}
                    >
                      <span className="text-white/60 text-xs sm:text-sm whitespace-nowrap">{hour.time}</span>
                      <img 
                        src={getWeatherImageUrl(hour.icon) || "/placeholder.svg"}
                        alt="Weather"
                        className="w-8 h-8 sm:w-10 sm:h-10 object-contain animate-bounce-soft"
                        style={{ animationDelay: `${i * 200}ms` }}
                      />
                      <span className="text-white font-medium text-sm sm:text-base">{hour.temp}°</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

{/* Weekly Forecast */}
          <section className="animate-initial animate-slide-in-up delay-500">
            <h2 className="text-lg sm:text-xl text-white mb-3 sm:mb-4">Weekly Forecast</h2>
            <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 scrollbar-thin">
              {isLoading ? (
                Array(7).fill(0).map((_, i) => (
                  <div key={i} className="flex-shrink-0 w-32 sm:w-40 h-48 sm:h-56 bg-white/10 rounded-xl sm:rounded-2xl animate-pulse" />
                ))
              ) : (
                getDailyData().map((day, i) => (
                  <div 
                    key={i} 
                    className={`flex-shrink-0 w-32 sm:w-40 bg-slate-800/50 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 border transition-all hover-lift  animate-scale-in ${
                      i === 0 ? 'border-blue-400 animate-pulse-glow' : 'border-white/10 hover:border-white/20'
                    }`}
                    style={{ animationDelay: `${600 + i * 100}ms` }}
                  >
                    <div className="flex justify-between items-start mb-2 sm:mb-3">
                      <span className="text-white/80 text-xs sm:text-sm">{day.date}</span>
                      <span className="text-white/60 text-xs sm:text-sm">{day.day}</span>
                    </div>
                    <div className="flex justify-center mb-2 sm:mb-3">
                      <img 
                        src={getWeatherImageUrl(day.icon) || "/placeholder.svg"}
                        alt={day.condition}
                        className="w-10 h-10 sm:w-14 sm:h-14 object-contain animate-float"
                        style={{ animationDelay: `${i * 300}ms` }}
                      />
                    </div>
                    <div className="flex gap-1 mb-1 sm:mb-2">
                      <span className="text-white font-bold text-sm sm:text-base">{day.maxTemp}°</span>
                      <span className="text-white/50 text-sm sm:text-base">{day.minTemp}°</span>
                    </div>
                    <p className="text-white/80 text-xs sm:text-sm font-medium mb-1 sm:mb-2 truncate">{day.condition}</p>
                    <div className="text-white/50 text-[10px] sm:text-xs space-y-0.5 sm:space-y-1">
                      <p>Wind: {day.wind} km/h</p>
                      <p>Precipitation: {precipitation}</p>
                      <p>Humidity: {day.humidity}%</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
