"use client";
import { useState } from "react";
import zodiacData from "@/data/zodiacData.json";
import horoscopeData from "@/data/horoscopeData.json";

export default function DailyHoroscope() {
  const [selectedZodiac, setSelectedZodiac] = useState("aries");

  const horoscope = horoscopeData.daily[selectedZodiac];

  return (
    <div className="section-container">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold gradient-purple-gold bg-clip-text text-transparent mb-4">
          Daily Horoscope
        </h1>
        <p className="text-gray-400 text-lg">
          Select your zodiac sign to read today's horoscope
        </p>
      </div>

      {/* Zodiac Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-12">
        {zodiacData.map((zodiac) => (
          <button
            key={zodiac.id}
            onClick={() => setSelectedZodiac(zodiac.name.toLowerCase())}
            className={`p-4 rounded-lg border-2 transition-all duration-300 ${
              selectedZodiac === zodiac.name.toLowerCase()
                ? "border-yellow-500 bg-yellow-500/10 scale-105"
                : "border-purple-500/30 bg-slate-800 hover:border-purple-500/50"
            }`}
          >
            <div className="text-3xl mb-2">{zodiac.symbol}</div>
            <div className="text-white text-sm font-semibold">
              {zodiac.name}
            </div>
          </button>
        ))}
      </div>

      {/* Horoscope Details */}
      <div className="max-w-4xl mx-auto space-y-6">
        {/* General */}
        <div className="card-dark">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <span className="mr-2">🌟</span>
            General Outlook
          </h2>
          <p className="text-gray-300 leading-relaxed">{horoscope.general}</p>
        </div>

        {/* Grid of other aspects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Love */}
          <div className="card-dark">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">❤️</span>
              Love & Relationships
            </h3>
            <p className="text-gray-300 text-sm">{horoscope.love}</p>
          </div>

          {/* Career */}
          <div className="card-dark">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">💼</span>
              Career & Finance
            </h3>
            <p className="text-gray-300 text-sm">{horoscope.career}</p>
          </div>

          {/* Health */}
          <div className="card-dark">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">🏥</span>
              Health & Wellness
            </h3>
            <p className="text-gray-300 text-sm">{horoscope.health}</p>
          </div>

          {/* Lucky Info */}
          <div className="card-dark">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">🍀</span>
              Lucky Factors
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Lucky Number:</span>
                <span className="text-yellow-500 font-bold text-lg">
                  {horoscope.lucky_number}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Lucky Color:</span>
                <span className="text-purple-400 font-semibold">
                  {horoscope.lucky_color}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
