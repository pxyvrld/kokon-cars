# 🚗 Kokon Cars - Car Rental Service

[![Live Site](https://img.shields.io/badge/Live-kokon--cars.pl-blue)](https://kokon-cars.pl)

Modern website for a car and van rental company in Przemyśl, Poland.

## 📋 About the project

Kokon Cars is a professional rental service offering:
- 8+1 passenger vans
- Passenger cars (Lexus RX 450h, Skoda Octavia)
- Commercial vehicles (Renault Kangoo)

### ✨ Features

- 📱 Fully responsive design
- 🎨 Modern user interface
- 🍪 GDPR-compliant cookie consent
- 📊 Google Analytics integration (loaded only after consent)
- 🗺️ Google Maps integration
- 💬 WhatsApp quick contact
- ♿ Accessibility (ARIA roles & labels)
- 🚀 SEO optimization

## 🛠️ Technologies

- **HTML5** - Semantic markup
- **CSS3** - Custom styles + animations
- **JavaScript (ES6+)** - Vanilla JS
- **Bootstrap 5.3.0** - CSS Framework
- **Font Awesome 6.0.0** - Icons
- **Google Fonts (Poppins)** - Typography

## 📂 Project structure

```
kokon-cars/
├── index.html          # Main HTML file
├── css/
│   └── styles.css     # CSS styles
├── js/
│   └── main.js        # JavaScript logic
├── img/               # Images and graphics
├── sitemap.xml        # Sitemap
├── robots.txt         # Crawler directives
└── CNAME             # Domain configuration
```

## 📱 Responsiveness

The site is fully responsive and works on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1920px+)

## 🔍 SEO

The project includes:
- ✅ Meta tags (description, keywords, canonical)
- ✅ Open Graph protocol + Twitter Cards
- ✅ Schema.org markup (AutoRental, with geo & pricing data)
- ✅ Sitemap.xml & robots.txt
- ✅ Semantic HTML5 with proper heading hierarchy
- ✅ Alt tags and width/height for images
- ✅ Lazy loading
- ✅ FAQ section + FAQPage schema, `llms.txt` for AI assistants, image sitemap

## ⭐ Google reviews

The reviews section reads `data/reviews.json`, refreshed daily by `.github/workflows/reviews.yml`
(Google Places API (New), max 5 reviews returned by Google). Setup:

1. Google Cloud: enable **Places API (New)** and create an API key restricted to that API.
2. Repo → Settings → Secrets and variables → Actions:
   - secret `PLACES_API_KEY` = the API key
   - variable `PLACE_ID` = the Kokon Cars Place ID (`ChIJ...`)
3. Actions → "Aktualizacja opinii Google" → Run workflow.

## 📞 Contact

- **Email**: kokon2012ua@wp.pl
- **Phone**: +48 502 212 479
- **WhatsApp**: [Send message](https://wa.me/48502212479)
- **Address**: ul. Lwowska 62 lok.K2, 37-700 Przemyśl, Poland

## 📄 License

© 2025 Kokon Cars. All rights reserved.

---

**Author**: [@pxyvrld](https://github.com/pxyvrld)  
**Last updated**: December 2026
