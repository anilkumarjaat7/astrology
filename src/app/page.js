import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import ZodiacCard from "@/components/ZodiacCard";
import TestimonialCard from "@/components/TestimonialCard";
import Button from "@/components/Button";
import zodiacData from "@/data/zodiacData.json";
import horoscopeData from "@/data/horoscopeData.json";
import testimonials from "@/data/testimonials.json";

export default function Home() {
  // Get first 3 zodiacs for preview
  const previewZodiacs = zodiacData.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Zodiac Signs Grid */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Explore the 12 Zodiac Signs
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover your zodiac sign and unlock the secrets of your
            personality, strengths, and destiny
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {zodiacData.map((zodiac) => (
            <ZodiacCard key={zodiac.id} {...zodiac} />
          ))}
        </div>
      </section>

      {/* Today's Horoscope Preview */}
      <section className="section-container bg-slate-800/30">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Today's Horoscope Preview
          </h2>
          <p className="text-gray-400 text-lg">
            Get a glimpse of what the stars have in store for you today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {previewZodiacs.map((zodiac) => {
            const horoscope = horoscopeData.daily[zodiac.name.toLowerCase()];
            return (
              <div key={zodiac.id} className="card-dark">
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-3">{zodiac.symbol}</span>
                  <h3 className="text-2xl font-bold text-white">
                    {zodiac.name}
                  </h3>
                </div>
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                  {horoscope.general}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-yellow-500">
                    Lucky: {horoscope.lucky_number}
                  </span>
                  <span className="text-purple-400">
                    Color: {horoscope.lucky_color}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link href="/horoscope/daily">
            <Button variant="secondary">View All Horoscopes</Button>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            What Our Users Say
          </h2>
          <p className="text-gray-400 text-lg">
            Trusted by thousands for accurate astrological guidance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-container bg-gradient-to-r from-purple-900/40 to-slate-900">
        <div className="text-center max-w-3xl mx-auto">
          <div className="text-5xl mb-6">🌟</div>
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Discover Your Destiny?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Generate your personalized Kundli report and unlock insights about
            your life, career, relationships, and future
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/kundli">
              <Button variant="primary" className="w-full sm:w-auto">
                Generate Your Free Kundli
              </Button>
            </Link>
            <Link href="/matching">
              <Button variant="secondary" className="w-full sm:w-auto">
                Check Compatibility
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
