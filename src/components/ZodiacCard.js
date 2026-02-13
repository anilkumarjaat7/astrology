import Link from "next/link";

export default function ZodiacCard({
  name,
  symbol,
  dateRange,
  description,
  element,
}) {
  return (
    <div className="card-dark group hover:scale-105 transition-transform duration-300">
      <div className="text-center">
        <div className="text-5xl mb-4 animate-float">{symbol}</div>
        <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
        <p className="text-sm text-yellow-500 mb-2">{dateRange}</p>
        <p className="text-sm text-purple-400 mb-3">{element}</p>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>
        <Link
          href={`/horoscope/daily?zodiac=${name.toLowerCase()}`}
          className="text-yellow-500 hover:text-yellow-400 text-sm font-semibold inline-flex items-center transition-colors"
        >
          View Horoscope
          <svg
            className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
