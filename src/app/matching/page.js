"use client";
import { useState } from "react";
import Button from "@/components/Button";

export default function MatchingPage() {
  const [boyData, setBoyData] = useState({
    name: "",
    dob: "",
    time: "",
    place: "",
  });

  const [girlData, setGirlData] = useState({
    name: "",
    dob: "",
    time: "",
    place: "",
  });

  const [matchResult, setMatchResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleBoyChange = (e) => {
    setBoyData({
      ...boyData,
      [e.target.name]: e.target.value,
    });
  };

  const handleGirlChange = (e) => {
    setGirlData({
      ...girlData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsCalculating(true);

    // Simulate calculation delay
    setTimeout(() => {
      const gunScore = Math.floor(Math.random() * 8) + 28; // Random score between 28-36
      const percentage = Math.round((gunScore / 36) * 100);

      let compatibility = "";
      let message = "";

      if (gunScore >= 33) {
        compatibility = "Excellent";
        message =
          "This is an excellent match! The couple shares strong compatibility across all aspects including mental, physical, and spiritual dimensions. The relationship promises lasting harmony and mutual growth.";
      } else if (gunScore >= 28) {
        compatibility = "Very Good";
        message =
          "This is a very good match with strong compatibility. While minor adjustments may be needed, the overall outlook is positive with great potential for a happy married life.";
      } else if (gunScore >= 24) {
        compatibility = "Good";
        message =
          "This is a good match with decent compatibility. Both partners should work on understanding and communication to build a strong relationship foundation.";
      } else {
        compatibility = "Average";
        message =
          "This match shows average compatibility. Success depends on mutual effort, understanding, and willingness to compromise from both partners.";
      }

      const result = {
        boyName: boyData.name,
        girlName: girlData.name,
        gunScore: gunScore,
        totalGuns: 36,
        percentage: percentage,
        compatibility: compatibility,
        message: message,
        aspects: [
          {
            name: "Varna (Spiritual compatibility)",
            score: Math.floor(Math.random() * 2),
          },
          {
            name: "Vashya (Mutual attraction)",
            score: Math.floor(Math.random() * 3),
          },
          {
            name: "Tara (Birth star compatibility)",
            score: Math.floor(Math.random() * 4),
          },
          {
            name: "Yoni (Nature compatibility)",
            score: Math.floor(Math.random() * 5),
          },
          {
            name: "Graha Maitri (Mental compatibility)",
            score: Math.floor(Math.random() * 6),
          },
          { name: "Gana (Temperament)", score: Math.floor(Math.random() * 7) },
          {
            name: "Bhakoot (Love & affection)",
            score: Math.floor(Math.random() * 8),
          },
          {
            name: "Nadi (Health & genes)",
            score: Math.floor(Math.random() * 9),
          },
        ],
      };

      setMatchResult(result);
      setIsCalculating(false);
    }, 2000);
  };

  return (
    <div className="section-container">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold gradient-purple-gold bg-clip-text text-transparent mb-4">
            Kundli Matching
          </h1>
          <p className="text-gray-400 text-lg">
            Check compatibility through Gun Milan for marriage
          </p>
        </div>

        {!matchResult ? (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Boy's Details */}
              <div className="card-dark">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <span className="mr-2">👨</span>
                  Boy's Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={boyData.name}
                      onChange={handleBoyChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                      placeholder="Enter boy's full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="dob"
                      value={boyData.dob}
                      onChange={handleBoyChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Time of Birth *
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={boyData.time}
                      onChange={handleBoyChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Place of Birth *
                    </label>
                    <input
                      type="text"
                      name="place"
                      value={boyData.place}
                      onChange={handleBoyChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                      placeholder="City, State, Country"
                    />
                  </div>
                </div>
              </div>

              {/* Girl's Details */}
              <div className="card-dark">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <span className="mr-2">👩</span>
                  Girl's Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={girlData.name}
                      onChange={handleGirlChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                      placeholder="Enter girl's full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="dob"
                      value={girlData.dob}
                      onChange={handleGirlChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Time of Birth *
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={girlData.time}
                      onChange={handleGirlChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Place of Birth *
                    </label>
                    <input
                      type="text"
                      name="place"
                      value={girlData.place}
                      onChange={handleGirlChange}
                      required
                      className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                      placeholder="City, State, Country"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <Button
                type="submit"
                variant="primary"
                className="w-full md:w-auto"
                disabled={isCalculating}
              >
                {isCalculating ? "Calculating..." : "Check Compatibility"}
              </Button>
            </div>
          </form>
        ) : (
          /* Match Result */
          <div className="space-y-6">
            {/* Score Card */}
            <div className="card-dark text-center">
              <div className="mb-6">
                <h2 className="text-2xl text-white mb-2">
                  {matchResult.boyName} & {matchResult.girlName}
                </h2>
                <p className="text-gray-400">Compatibility Analysis</p>
              </div>

              <div className="flex justify-center items-center mb-6">
                <div className="relative">
                  <svg className="transform -rotate-90 w-48 h-48">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="#1e293b"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${(matchResult.percentage / 100) * 552.64} 552.64`}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient
                        id="gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#9333ea" />
                        <stop offset="100%" stopColor="#eab308" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-5xl font-bold text-white">
                      {matchResult.gunScore}/{matchResult.totalGuns}
                    </div>
                    <div className="text-gray-400 text-sm">Gun Milan</div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="text-4xl font-bold gradient-purple-gold bg-clip-text text-transparent mb-2">
                  {matchResult.percentage}%
                </div>
                <div className="text-xl text-yellow-500 font-semibold">
                  {matchResult.compatibility} Match
                </div>
              </div>

              <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
                {matchResult.message}
              </p>
            </div>

            {/* Detailed Aspects */}
            <div className="card-dark">
              <h3 className="text-2xl font-bold text-white mb-6">
                Compatibility Breakdown
              </h3>
              <div className="space-y-4">
                {matchResult.aspects.map((aspect, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg"
                  >
                    <span className="text-gray-300 text-sm">{aspect.name}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 bg-slate-600 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-600 to-yellow-500 h-2 rounded-full"
                          style={{ width: `${(aspect.score / 8) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-yellow-500 font-semibold w-8">
                        {aspect.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" onClick={() => setMatchResult(null)}>
                Check Another Match
              </Button>
              <Button variant="primary" onClick={() => window.print()}>
                Print Report
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
