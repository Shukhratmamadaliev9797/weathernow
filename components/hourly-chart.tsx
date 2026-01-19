'use client'

import { HourlyForecast } from '@/lib/weather-types'

interface HourlyChartProps {
  data: HourlyForecast[]
  currentHour?: number
}

export function HourlyChart({ data, currentHour }: HourlyChartProps) {
  if (data.length === 0) return null

  const temps = data.map(d => d.temp)
  const minTemp = Math.min(...temps)
  const maxTemp = Math.max(...temps)
  const range = maxTemp - minTemp || 1

  const getY = (temp: number) => {
    const normalized = (temp - minTemp) / range
    return 100 - (normalized * 60 + 20)
  }

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100
    const y = getY(d.temp)
    return { x, y, ...d }
  })

  const pathD = points.reduce((acc, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`
    const prev = points[i - 1]
    const cpx1 = prev.x + (point.x - prev.x) / 3
    const cpx2 = prev.x + (2 * (point.x - prev.x)) / 3
    return `${acc} C ${cpx1} ${prev.y}, ${cpx2} ${point.y}, ${point.x} ${point.y}`
  }, '')

  return (
    <div className="w-full">
      <div className="relative h-40">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.5)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
            </linearGradient>
          </defs>
          <path
            d={pathD}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="0.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="absolute inset-0 flex justify-between items-start pt-2 pointer-events-none">
          {points.map((point, i) => (
            <div
              key={i}
              className="flex flex-col items-center"
              style={{ position: 'relative', top: `${point.y - 15}%` }}
            >
              {currentHour === point.hour && (
                <div className="w-2 h-2 rounded-full bg-amber-500 mb-1" />
              )}
              <span className="text-white text-lg font-light">{Math.round(point.temp)}°</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-between mt-2">
        {data.map((item, i) => (
          <div key={i} className="flex flex-col items-center">
            <span 
              className={`text-sm px-2 py-0.5 rounded ${
                currentHour === item.hour 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/50'
              }`}
            >
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
