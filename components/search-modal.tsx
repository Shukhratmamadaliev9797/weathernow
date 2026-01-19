'use client'

import React from "react"

import { useState } from 'react'
import { SearchIcon } from './weather-icons'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSearch: (city: string) => void
}

export function SearchModal({ isOpen, onClose, onSearch }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim())
      setSearchQuery('')
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md mx-4 bg-[#1a1a1a] rounded-2xl p-6 border border-white/10">
        <h2 className="text-xl font-medium text-white mb-4">Search Location</h2>
        <form onSubmit={handleSubmit}>
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter city name..."
              autoFocus
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>
          <div className="flex gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-white/5 text-white/70 hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-amber-500 text-black font-medium hover:bg-amber-400 transition-colors"
            >
              Search
            </button>
          </div>
        </form>
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-sm text-white/40 mb-2">Popular cities:</p>
          <div className="flex flex-wrap gap-2">
            {['New York', 'London', 'Tokyo', 'Paris', 'Sydney'].map((city) => (
              <button
                key={city}
                onClick={() => {
                  onSearch(city)
                  onClose()
                }}
                className="px-3 py-1.5 text-sm bg-white/5 rounded-lg text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
