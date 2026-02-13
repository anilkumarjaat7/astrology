"use client";
import { useState } from "react";
import zodiacData from "@/data/zodiacData.json";
import horoscopeData from "@/data/horoscopeData.json";

export default function WeeklyHoroscope() {
  const [selectedZodiac, setSelectedZodiac] = useState("aries");

  const horoscope = horoscopeData.weekly[selectedZodiac];

  return (
    <div className="section-container">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold gradient-purple-gold bg-clip-text text-transparent mb-4">
          Weekly Horoscope
        </h1>
        <p className="text-gray-400 text-lg">
          Select your zodiac sign to read this week's horoscope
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
      <div className="max-w-4xl mx-auto">
        <div className="card-dark">
          <div className="flex items-center mb-6">
            <span className="text-5xl mr-4">
              {
                zodiacData.find((z) => z.name.toLowerCase() === selectedZodiac)
                  .symbol
              }
            </span>
            <div>
              <h2 className="text-3xl font-bold text-white">
                {
                  zodiacData.find(
                    (z) => z.name.toLowerCase() === selectedZodiac,
                  ).name
                }
              </h2>
              <p className="text-gray-400">Week of February 10 - 16, 2026</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-gray-300 text-lg leading-relaxed">{horoscope}</p>
          </div>

          <div className="mt-8 pt-6 border-t border-purple-500/20">
            <h3 className="text-xl font-bold text-white mb-4">
              Weekly Highlights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                <div className="text-2xl mb-2">💼</div>
                <div className="text-gray-400 text-sm">Career Focus</div>
                <div className="text-yellow-500 font-semibold">High</div>
              </div>
              <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                <div className="text-2xl mb-2">❤️</div>
                <div className="text-gray-400 text-sm">Love Energy</div>
                <div className="text-purple-400 font-semibold">Moderate</div>
              </div>
              <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                <div className="text-2xl mb-2">💰</div>
                <div className="text-gray-400 text-sm">Financial Luck</div>
                <div className="text-green-400 font-semibold">Good</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
