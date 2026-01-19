'use client'

import React from "react"

import { useState } from 'react'

interface WelcomePageProps {
  onSearch: (location: string) => void
}

export function WelcomePage({ onSearch }: WelcomePageProps) {
  const [searchValue, setSearchValue] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchValue.trim()) {
      onSearch(searchValue.trim())
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0"
        src="/welcomePage.mp4"
      />
      
      {/* Dark overlay */}
      <div className="fixed inset-0 z-[1] bg-black/30" />

      {/* Content */}
      <div className="relative z-[2] text-center px-4 max-w-3xl mx-auto">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 tracking-wide animate-initial animate-fade-in-down">
          Welcome to Weather application
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl lg:text-2xl text-white/70 font-serif mb-10 animate-initial animate-fade-in-up delay-200">
          Be aware of the weather from your home
        </p>

        {/* Search Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2 animate-initial animate-scale-in delay-400">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Name or Zipcode"
            className="w-full sm:w-64 md:w-80 px-4 py-3 rounded-lg bg-white/90 text-gray-800 placeholder-gray-500 outline-none focus:ring-2 focus:ring-teal-500 transition-all hover:bg-white hover:shadow-lg"
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white rounded-lg font-medium transition-all hover:scale-105 hover:shadow-lg active:scale-95"
          >
            Search
          </button>
        </form>

        {/* Animated hint */}
        <p className="mt-8 text-white/50 text-sm animate-initial animate-fade-in delay-600 animate-bounce-soft">
          Enter a city name to get started
        </p>
      </div>
    </div>
  )
}
