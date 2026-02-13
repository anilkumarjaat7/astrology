import panchangData from "@/data/panchang.json";

export const metadata = {
  title: "Daily Panchang | Hindu Calendar & Muhurat",
  description:
    "Get today's Panchang with Tithi, Nakshatra, Yoga, Karana, Rahu Kaal, and auspicious timings for important activities.",
};

export default function PanchangPage() {
  return (
    <div className="section-container">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold gradient-purple-gold bg-clip-text text-transparent mb-4">
            Today's Panchang
          </h1>
          <p className="text-gray-400 text-lg mb-2">
            Hindu Calendar & Auspicious Timings
          </p>
          <p className="text-yellow-500 font-semibold text-xl">
            {panchangData.date}
          </p>
        </div>

        {/* Main Panchang Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Tithi */}
          <div className="card-dark text-center">
            <div className="text-4xl mb-3">🌙</div>
            <h3 className="text-yellow-500 font-semibold mb-2">Tithi</h3>
            <p className="text-white text-lg font-bold">{panchangData.tithi}</p>
            <p className="text-gray-400 text-sm mt-1">{panchangData.paksha}</p>
          </div>

          {/* Nakshatra */}
          <div className="card-dark text-center">
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="text-yellow-500 font-semibold mb-2">Nakshatra</h3>
            <p className="text-white text-lg font-bold">
              {panchangData.nakshatra}
            </p>
          </div>

          {/* Yoga */}
          <div className="card-dark text-center">
            <div className="text-4xl mb-3">🧘</div>
            <h3 className="text-yellow-500 font-semibold mb-2">Yoga</h3>
            <p className="text-white text-lg font-bold">{panchangData.yoga}</p>
          </div>

          {/* Karana */}
          <div className="card-dark text-center">
            <div className="text-4xl mb-3">✨</div>
            <h3 className="text-yellow-500 font-semibold mb-2">Karana</h3>
            <p className="text-white text-lg font-bold">
              {panchangData.karana}
            </p>
          </div>

          {/* Sunrise */}
          <div className="card-dark text-center">
            <div className="text-4xl mb-3">🌅</div>
            <h3 className="text-yellow-500 font-semibold mb-2">Sunrise</h3>
            <p className="text-white text-lg font-bold">
              {panchangData.sunrise}
            </p>
          </div>

          {/* Sunset */}
          <div className="card-dark text-center">
            <div className="text-4xl mb-3">🌇</div>
            <h3 className="text-yellow-500 font-semibold mb-2">Sunset</h3>
            <p className="text-white text-lg font-bold">
              {panchangData.sunset}
            </p>
          </div>

          {/* Moonrise */}
          <div className="card-dark text-center">
            <div className="text-4xl mb-3">🌔</div>
            <h3 className="text-yellow-500 font-semibold mb-2">Moonrise</h3>
            <p className="text-white text-lg font-bold">
              {panchangData.moonrise}
            </p>
          </div>

          {/* Moonset */}
          <div className="card-dark text-center">
            <div className="text-4xl mb-3">🌑</div>
            <h3 className="text-yellow-500 font-semibold mb-2">Moonset</h3>
            <p className="text-white text-lg font-bold">
              {panchangData.moonset}
            </p>
          </div>

          {/* Rahu Kaal */}
          <div className="card-dark text-center bg-red-900/20 border-red-500/30">
            <div className="text-4xl mb-3">⚠️</div>
            <h3 className="text-red-400 font-semibold mb-2">Rahu Kaal</h3>
            <p className="text-white text-lg font-bold">
              {panchangData.rahu_kaal.start} - {panchangData.rahu_kaal.end}
            </p>
          </div>
        </div>

        {/* Auspicious Times */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Shubh Muhurat */}
          <div className="card-dark">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <span className="mr-2">✅</span>
              Auspicious Timings
            </h3>
            <div className="space-y-4">
              {panchangData.auspicious_time.map((time, index) => (
                <div
                  key={index}
                  className="p-4 bg-green-900/20 border border-green-500/30 rounded-lg"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-green-400 font-semibold">
                      {time.period}
                    </span>
                    <span className="text-white font-semibold">
                      {time.time}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm">{time.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Inauspicious Times */}
          <div className="card-dark">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <span className="mr-2">⛔</span>
              Inauspicious Timings
            </h3>
            <div className="space-y-4">
              {panchangData.inauspicious_time.map((time, index) => (
                <div
                  key={index}
                  className="p-4 bg-red-900/20 border border-red-500/30 rounded-lg"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-red-400 font-semibold">
                      {time.period}
                    </span>
                    <span className="text-white font-semibold">
                      {time.time}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm">{time.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Festival Info */}
        <div className="card-dark text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-3 flex items-center justify-center">
            <span className="mr-2">🎉</span>
            Festival & Special Day
          </h3>
          <p className="text-gray-300 text-lg">{panchangData.festival}</p>
        </div>

        {/* Special Notes */}
        <div className="card-dark bg-gradient-to-r from-purple-900/40 to-slate-900">
          <h3 className="text-xl font-bold text-white mb-3 flex items-center">
            <span className="mr-2">📝</span>
            Special Notes
          </h3>
          <p className="text-gray-300 leading-relaxed">
            {panchangData.special_notes}
          </p>
        </div>

        {/* Info Box */}
        <div className="mt-8 p-6 bg-slate-800/50 border border-purple-500/20 rounded-lg">
          <h4 className="text-white font-semibold mb-2">About Panchang</h4>
          <p className="text-gray-400 text-sm">
            Panchang is a Hindu calendar system that provides important
            astronomical and astrological data. It includes five key elements:
            Tithi (lunar day), Nakshatra (constellation), Yoga (auspicious
            combination), Karana (half of Tithi), and Var (weekday). Using
            Panchang helps determine auspicious timings (Muhurat) for important
            activities like weddings, business ventures, and religious
            ceremonies.
          </p>
        </div>
      </div>
    </div>
  );
}
