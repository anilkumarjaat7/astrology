"use client";
import { useState } from "react";
import zodiacData from "@/data/zodiacData.json";
import horoscopeData from "@/data/horoscopeData.json";

export default function YearlyHoroscope() {
  const [selectedZodiac, setSelectedZodiac] = useState("aries");

  const horoscope = horoscopeData.yearly[selectedZodiac];

  return (
    <div className="section-container">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold gradient-purple-gold bg-clip-text text-transparent mb-4">
          Yearly Horoscope 2026
        </h1>
        <p className="text-gray-400 text-lg">
          Select your zodiac sign to read your complete 2026 predictions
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
        {/* Main Prediction */}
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
                }{" "}
                2026
              </h2>
              <p className="text-gray-400">Complete Year Overview</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-gray-300 text-lg leading-relaxed">{horoscope}</p>
          </div>
        </div>

        {/* Quarterly Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-dark">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">🌸</span>
              Q1 (Jan - Mar)
            </h3>
            <p className="text-gray-300 text-sm">
              New beginnings and fresh starts. Focus on setting goals and
              establishing foundations for the year ahead. Career opportunities
              emerge.
            </p>
          </div>

          <div className="card-dark">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">☀️</span>
              Q2 (Apr - Jun)
            </h3>
            <p className="text-gray-300 text-sm">
              Growth and expansion phase. Relationships flourish and financial
              gains are likely. Social activities increase bringing new
              connections.
            </p>
          </div>

          <div className="card-dark">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">🍂</span>
              Q3 (Jul - Sep)
            </h3>
            <p className="text-gray-300 text-sm">
              Peak performance period. Recognition for efforts and achievements.
              Important decisions regarding career and personal life may arise.
            </p>
          </div>

          <div className="card-dark">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">❄️</span>
              Q4 (Oct - Dec)
            </h3>
            <p className="text-gray-300 text-sm">
              Consolidation and reflection. Year-end brings satisfaction and
              peace. Time to plan for the next year while celebrating
              achievements.
            </p>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="card-dark">
          <h3 className="text-2xl font-bold text-white mb-6">
            2026 Key Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-purple-600/20 to-purple-900/20 rounded-lg border border-purple-500/30">
              <div className="text-3xl mb-2">💼</div>
              <div className="text-gray-400 text-xs mb-1">Career</div>
              <div className="text-white font-bold">Excellent</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-pink-600/20 to-red-900/20 rounded-lg border border-pink-500/30">
              <div className="text-3xl mb-2">❤️</div>
              <div className="text-gray-400 text-xs mb-1">Love</div>
              <div className="text-white font-bold">Very Good</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-600/20 to-green-900/20 rounded-lg border border-green-500/30">
              <div className="text-3xl mb-2">💰</div>
              <div className="text-gray-400 text-xs mb-1">Finance</div>
              <div className="text-white font-bold">Positive</div>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-600/20 to-blue-900/20 rounded-lg border border-blue-500/30">
              <div className="text-3xl mb-2">🏥</div>
              <div className="text-gray-400 text-xs mb-1">Health</div>
              <div className="text-white font-bold">Good</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
