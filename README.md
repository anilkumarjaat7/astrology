# 🌟 AstroVedic - Modern Astrology Website

A modern, SEO-friendly astrology website built with **Next.js 15 (App Router)**, **JavaScript**, and **Tailwind CSS**. Features a beautiful dark purple-gold theme with smooth animations and responsive design.

## ✨ Features

### 🏠 Home Page
- **Hero Section** with animated stars and gradient text
- **12 Zodiac Cards Grid** with descriptions and quick navigation
- **Today's Horoscope Preview** showing 3 sample predictions
- **Testimonials Section** with user reviews
- **Call-to-Action** sections for engagement

### 📊 Kundli Generator (`/kundli`)
- Complete birth chart generation form
- Display of Lagna, Rashi, and Nakshatra
- Personalized predictions
- LocalStorage integration for data persistence
- Print functionality

### 🔮 Horoscope Pages
- **Daily** (`/horoscope/daily`) - Detailed daily predictions
- **Weekly** (`/horoscope/weekly`) - Week-ahead overview
- **Monthly** (`/horoscope/monthly`) - Full month analysis
- **Yearly** (`/horoscope/yearly`) - Complete year predictions
- Interactive zodiac sign selection
- Lucky numbers, colors, and ratings

### 💑 Kundli Matching (`/matching`)
- Dual forms for boy and girl details
- Gun Milan compatibility scoring (out of 36)
- Detailed compatibility breakdown
- Visual progress indicators
- Print-friendly reports

### 📅 Panchang (`/panchang`)
- Daily Hindu calendar information
- Tithi, Nakshatra, Yoga, Karana
- Sunrise, Sunset, Moonrise, Moonset timings
- Rahu Kaal warning
- Auspicious and inauspicious timings
- Festival information

## 🎨 Design Features

- **Dark Theme** with Purple (#9333ea) and Gold (#eab308) accents
- **Smooth Animations** including float and glow effects
- **Responsive Design** mobile-first approach
- **Modern UI Components** with gradient buttons and cards
- **Accessible** with proper semantic HTML and ARIA labels

## 📁 Project Structure

```
astrology/
├── src/
│   ├── app/
│   │   ├── layout.js                 # Root layout with Navbar & Footer
│   │   ├── page.js                   # Home page
│   │   ├── globals.css               # Global styles & theme
│   │   ├── kundli/
│   │   │   └── page.js               # Kundli Generator
│   │   ├── horoscope/
│   │   │   ├── daily/page.js         # Daily Horoscope
│   │   │   ├── weekly/page.js        # Weekly Horoscope
│   │   │   ├── monthly/page.js       # Monthly Horoscope
│   │   │   └── yearly/page.js        # Yearly Horoscope
│   │   ├── matching/
│   │   │   └── page.js               # Kundli Matching
│   │   └── panchang/
│   │       └── page.js               # Daily Panchang
│   ├── components/
│   │   ├── Navbar.js                 # Navigation component
│   │   ├── Footer.js                 # Footer component
│   │   ├── Button.js                 # Reusable button
│   │   ├── HeroSection.js            # Hero section component
│   │   ├── ZodiacCard.js             # Zodiac card component
│   │   └── TestimonialCard.js        # Testimonial card
│   └── data/
│       ├── zodiacData.json           # 12 zodiac signs data
│       ├── horoscopeData.json        # Horoscope predictions
│       ├── testimonials.json         # User testimonials
│       └── panchang.json             # Daily panchang data
├── public/                           # Static assets
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- pnpm package manager (or npm/yarn)

### Installation

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Run the development server:**
   ```bash
   pnpm dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
pnpm build
pnpm start
```

## 🎯 Key Technologies

- **Next.js 15** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript** - ES6+ modern JavaScript
- **React Hooks** - useState for state management
- **JSON** - Static data storage

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎨 Color Palette

```css
Primary Purple: #9333ea (purple-600)
Secondary Gold: #eab308 (yellow-500)
Accent Purple: #a855f7 (purple-500)
Background Dark: #111827 (gray-900)
Background Darker: #0f172a (slate-900)
Card Background: #1e293b (slate-800)
```

## 🔧 Customization

### Adding New Zodiac Data
Edit `src/data/zodiacData.json` to modify zodiac information.

### Updating Horoscope Predictions
Edit `src/data/horoscopeData.json` to change horoscope content.

### Modifying Theme Colors
Update color variables in `src/app/globals.css`.

### Adding New Pages
Create new folders in `src/app/` following Next.js App Router conventions.

## 📝 SEO Optimization

- Semantic HTML structure
- Meta tags in layout and pages
- Descriptive page titles
- Alt text for images
- Structured data ready
- Mobile-friendly design

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📧 Support

For questions or issues, please create an issue in the repository.

---

**Built with ❤️ using Next.js and Tailwind CSS**
