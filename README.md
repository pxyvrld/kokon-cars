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

Google does not allow storing review content, so reviews are rendered live by the
[Places UI Kit](https://developers.google.com/maps/documentation/javascript/places-ui-kit/overview),
after cookie consent or a click. Without a key the section only shows links to Google. Setup:

1. Google Cloud: enable **Maps JavaScript API** and **Places UI Kit**, create an API key.
2. Restrict the key to the websites `https://kokon-cars.pl/*` and to those two APIs (the key is public).
3. Put it in `GOOGLE_MAPS_API_KEY` in `js/main.js`.

## 🗂️ Service pages

Static pages, each targeting a different vehicle type: `wynajem-busa-przemysl/`,
`wynajem-aut-dostawczych-przemysl/`, `wynajem-przyczepki-przemysl/`, `auto-do-slubu-przemysl/`.
When a price changes, update `index.html` (card, price table, JSON-LD, FAQ), `en/index.html`, the service page and `llms.txt`.

`en/` is the English version of the homepage, linked with `hreflang`. Keep its prices and terms in step with the Polish page.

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
