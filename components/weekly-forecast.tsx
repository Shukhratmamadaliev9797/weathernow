'use client'

import { DailyForecast } from '@/lib/weather-types'
import { getWeatherImagePath } from './weather-icons'

interface WeeklyForecastProps {
  data: DailyForecast[]
}

export function WeeklyForecast({ data }: WeeklyForecastProps) {
  if (data.length === 0) return null

  return (
    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10">
      <div className="space-y-1">
        {data.map((day, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 py-2 ${
              i === 0 ? 'border-l-2 border-amber-500 pl-3 -ml-1' : 'pl-4'
            }`}
          >
            <div className="w-10 h-10 flex-shrink-0">
              <img 
                src={getWeatherImagePath(day.icon) || "/placeholder.svg"}
                alt={day.condition}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-sm">{day.day}</p>
              <p className="text-white/50 text-xs truncate">{day.condition}</p>
            </div>
            <span className="text-white text-sm font-light">{Math.round(day.temp)}°</span>
          </div>
        ))}
      </div>
    </div>
  )
}
