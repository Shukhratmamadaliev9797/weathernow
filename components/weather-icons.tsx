import React from 'react'

export function ThunderstormIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cloud */}
      <ellipse cx="100" cy="90" rx="60" ry="40" fill="url(#cloudGradient)" />
      <ellipse cx="60" cy="100" rx="40" ry="30" fill="url(#cloudGradient)" />
      <ellipse cx="140" cy="100" rx="40" ry="30" fill="url(#cloudGradient)" />
      <ellipse cx="100" cy="110" rx="55" ry="25" fill="url(#cloudGradient)" />
      {/* Sun glow behind cloud */}
      <ellipse cx="130" cy="85" rx="25" ry="20" fill="url(#sunGlow)" opacity="0.9" />
      {/* Lightning bolt */}
      <path d="M105 100 L90 140 L110 140 L95 180 L130 130 L105 130 L120 100 Z" fill="url(#lightningGradient)" />
      <defs>
        <linearGradient id="cloudGradient" x1="50" y1="60" x2="150" y2="130">
          <stop offset="0%" stopColor="#e8e8e8" />
          <stop offset="50%" stopColor="#d4d4d4" />
          <stop offset="100%" stopColor="#a3a3a3" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
        </radialGradient>
        <linearGradient id="lightningGradient" x1="95" y1="100" x2="115" y2="180">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function CloudyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="32" rx="20" ry="14" fill="#d4d4d4" />
      <ellipse cx="20" cy="36" rx="12" ry="10" fill="#e5e5e5" />
      <ellipse cx="44" cy="36" rx="12" ry="10" fill="#e5e5e5" />
    </svg>
  )
}

export function SunnyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="14" fill="#fbbf24" />
      <g stroke="#fbbf24" strokeWidth="2" strokeLinecap="round">
        <line x1="32" y1="6" x2="32" y2="14" />
        <line x1="32" y1="50" x2="32" y2="58" />
        <line x1="6" y1="32" x2="14" y2="32" />
        <line x1="50" y1="32" x2="58" y2="32" />
        <line x1="13.5" y1="13.5" x2="19" y2="19" />
        <line x1="45" y1="45" x2="50.5" y2="50.5" />
        <line x1="13.5" y1="50.5" x2="19" y2="45" />
        <line x1="45" y1="19" x2="50.5" y2="13.5" />
      </g>
    </svg>
  )
}

export function RainIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="24" rx="18" ry="12" fill="#d4d4d4" />
      <ellipse cx="20" cy="28" rx="10" ry="8" fill="#e5e5e5" />
      <ellipse cx="44" cy="28" rx="10" ry="8" fill="#e5e5e5" />
      <g stroke="#60a5fa" strokeWidth="2" strokeLinecap="round">
        <line x1="22" y1="42" x2="20" y2="52" />
        <line x1="32" y1="42" x2="30" y2="52" />
        <line x1="42" y1="42" x2="40" y2="52" />
      </g>
    </svg>
  )
}

export function SnowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="24" rx="18" ry="12" fill="#d4d4d4" />
      <ellipse cx="20" cy="28" rx="10" ry="8" fill="#e5e5e5" />
      <ellipse cx="44" cy="28" rx="10" ry="8" fill="#e5e5e5" />
      <circle cx="22" cy="46" r="3" fill="#e0f2fe" />
      <circle cx="32" cy="50" r="3" fill="#e0f2fe" />
      <circle cx="42" cy="44" r="3" fill="#e0f2fe" />
    </svg>
  )
}

export function WindIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
      <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
      <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
    </svg>
  )
}

export function HumidityIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  )
}

export function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

export function ChevronIcon({ className, direction = 'down' }: { className?: string; direction?: 'up' | 'down' | 'left' | 'right' }) {
  const rotation = {
    up: 'rotate(180deg)',
    down: 'rotate(0deg)',
    left: 'rotate(90deg)',
    right: 'rotate(-90deg)'
  }
  return (
    <svg className={className} style={{ transform: rotation[direction] }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

// Returns OpenWeather icon URL based on weather type
export function getWeatherImagePath(type: string): string {
  const iconMap: Record<string, string> = {
    'thunderstorm': '11d',
    'drizzle': '09d',
    'rain': '10d',
    'snow': '13d',
    'mist': '50d',
    'clear': '01d',
    'clouds': '02d',
  }
  const iconCode = iconMap[type] || '03d'
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
}

export function getWeatherIconComponent(type: string, className?: string) {
  switch (type) {
    case 'thunderstorm':
      return <ThunderstormIcon className={className} />
    case 'rain':
    case 'drizzle':
      return <RainIcon className={className} />
    case 'snow':
      return <SnowIcon className={className} />
    case 'clear':
      return <SunnyIcon className={className} />
    case 'clouds':
    case 'mist':
    default:
      return <CloudyIcon className={className} />
  }
}
