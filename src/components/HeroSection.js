import Link from "next/link";
import Button from "./Button";

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5MzMzZWEiIGZpbGwtb3BhY2l0eT0iMC4wOCI+PHBhdGggZD0iTTM2IDE4YzAtMy4zMTQgMi42ODYtNiA2LTZzNiAyLjY4NiA2IDYtMi42ODYgNi02IDYtNi0yLjY4Ni02LTZ6bS0yNCAwYzAtMy4zMTQgMi42ODYtNiA2LTZzNiAyLjY4NiA2IDYtMi42ODYgNi02IDYtNi0yLjY4Ni02LTZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        <div className="max-w-4xl mx-auto">
          {/* Animated Stars */}
          <div className="flex justify-center mb-6 space-x-4">
            <span className="text-4xl animate-float">✨</span>
            <span
              className="text-4xl animate-float"
              style={{ animationDelay: "0.5s" }}
            >
              ⭐
            </span>
            <span
              className="text-4xl animate-float"
              style={{ animationDelay: "1s" }}
            >
              🌟
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 gradient-purple-gold bg-clip-text text-transparent">
            Free Online Kundli Generator
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Generate accurate birth chart instantly with detailed Vedic
            astrology predictions
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/kundli">
              <Button variant="primary" className="w-full sm:w-auto">
                Generate Kundli Now
              </Button>
            </Link>
            <Link href="/horoscope/daily">
              <Button variant="secondary" className="w-full sm:w-auto">
                View Daily Horoscope
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="p-6 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-purple-500/20">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="text-white font-semibold mb-2">
                Accurate Predictions
              </h3>
              <p className="text-gray-400 text-sm">
                Get precise Vedic astrology readings based on your birth details
              </p>
            </div>
            <div className="p-6 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-purple-500/20">
              <div className="text-3xl mb-3">💫</div>
              <h3 className="text-white font-semibold mb-2">Free Horoscope</h3>
              <p className="text-gray-400 text-sm">
                Daily, weekly, monthly and yearly horoscopes for all zodiac
                signs
              </p>
            </div>
            <div className="p-6 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-purple-500/20">
              <div className="text-3xl mb-3">❤️</div>
              <h3 className="text-white font-semibold mb-2">Kundli Matching</h3>
              <p className="text-gray-400 text-sm">
                Check compatibility with detailed Gun Milan analysis
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
