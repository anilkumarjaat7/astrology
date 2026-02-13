"use client";
import { useState } from "react";
import Button from "@/components/Button";

export default function KundliPage() {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    time: "",
    place: "",
    gender: "male",
  });

  const [kundliResult, setKundliResult] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsGenerating(true);

    // Simulate generation delay
    setTimeout(() => {
      // Generate static result
      const result = {
        name: formData.name,
        dob: formData.dob,
        time: formData.time,
        place: formData.place,
        lagna: "Cancer (Karka)",
        rashi: "Aries (Mesha)",
        nakshatra: "Ashwini",
        prediction: `Based on your birth details, you have a strong personality with natural leadership qualities. Your Lagna in Cancer indicates emotional depth and nurturing nature. With Rashi in Aries, you possess courage and pioneering spirit. Ashwini Nakshatra blesses you with healing abilities and quick action. Career success is indicated in fields related to management, healthcare, or creative arts. Financial prosperity will come through hard work and wise investments. Love life will be harmonious with mutual understanding.`,
      };

      setKundliResult(result);
      setIsGenerating(false);

      // Save to localStorage
      localStorage.setItem("lastKundli", JSON.stringify(result));
    }, 1500);
  };

  return (
    <div className="section-container">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold gradient-purple-gold bg-clip-text text-transparent mb-4">
            Free Kundli Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Enter your birth details to generate accurate Vedic birth chart
          </p>
        </div>

        {/* Form */}
        {!kundliResult ? (
          <div className="card-dark max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Date of Birth */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Time of Birth */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Time of Birth *
                </label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Place of Birth */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Place of Birth *
                </label>
                <input
                  type="text"
                  name="place"
                  value={formData.place}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-700 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="City, State, Country"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Gender *
                </label>
                <div className="flex gap-6">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={formData.gender === "male"}
                      onChange={handleChange}
                      className="mr-2 accent-purple-500"
                    />
                    <span className="text-gray-300">Male</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={formData.gender === "female"}
                      onChange={handleChange}
                      className="mr-2 accent-purple-500"
                    />
                    <span className="text-gray-300">Female</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value="other"
                      checked={formData.gender === "other"}
                      onChange={handleChange}
                      className="mr-2 accent-purple-500"
                    />
                    <span className="text-gray-300">Other</span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={isGenerating}
              >
                {isGenerating ? "Generating..." : "Generate Kundli"}
              </Button>
            </form>
          </div>
        ) : (
          /* Kundli Result */
          <div className="space-y-6">
            {/* Personal Details */}
            <div className="card-dark">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="mr-2">📋</span>
                Personal Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Name</p>
                  <p className="text-white font-semibold">
                    {kundliResult.name}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Date of Birth</p>
                  <p className="text-white font-semibold">{kundliResult.dob}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Time of Birth</p>
                  <p className="text-white font-semibold">
                    {kundliResult.time}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Place of Birth</p>
                  <p className="text-white font-semibold">
                    {kundliResult.place}
                  </p>
                </div>
              </div>
            </div>

            {/* Astrological Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card-dark text-center">
                <div className="text-4xl mb-3">🌙</div>
                <h3 className="text-yellow-500 font-semibold mb-2">
                  Lagna (Ascendant)
                </h3>
                <p className="text-white text-lg font-bold">
                  {kundliResult.lagna}
                </p>
              </div>
              <div className="card-dark text-center">
                <div className="text-4xl mb-3">⭐</div>
                <h3 className="text-yellow-500 font-semibold mb-2">
                  Rashi (Moon Sign)
                </h3>
                <p className="text-white text-lg font-bold">
                  {kundliResult.rashi}
                </p>
              </div>
              <div className="card-dark text-center">
                <div className="text-4xl mb-3">✨</div>
                <h3 className="text-yellow-500 font-semibold mb-2">
                  Nakshatra
                </h3>
                <p className="text-white text-lg font-bold">
                  {kundliResult.nakshatra}
                </p>
              </div>
            </div>

            {/* Predictions */}
            <div className="card-dark">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="mr-2">🔮</span>
                Astrological Analysis
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {kundliResult.prediction}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" onClick={() => setKundliResult(null)}>
                Generate New Kundli
              </Button>
              <Button variant="primary" onClick={() => window.print()}>
                Print Kundli
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
