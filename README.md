# 🐀 RAT Motors — Premium Car Dealership Website

![RAT Motors](https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&h=400&fit=crop&q=80)

> A fully responsive, multi-page premium car dealership website built with pure HTML, CSS & JavaScript — no frameworks, no dependencies.

---

## 🚀 Live Preview

> Open `index.html` directly in your browser — no server needed.

---

## 📁 Project Structure

```
rat_motors/
├── index.html        # Home page — Hero, Featured Cars, Quick Search
├── inventory.html    # Full car listings with filters & sorting
├── detail.html       # Individual car detail page (specs, gallery)
├── compare.html      # Side-by-side car comparison tool
├── about.html        # About RAT Motors — story, stats, showroom
├── contact.html      # Contact form & dealership info
├── style.css         # Shared stylesheet (all pages)
├── cars.js           # Car data — 16 premium vehicles
└── main.js           # Shared JavaScript functions
```

---

## ✨ Features

- **Multi-page navigation** — each page is a standalone `.html` file
- **16 Premium Cars** — BMW, Mercedes, Porsche, Ferrari, Lamborghini, Tesla, Land Rover & more
- **Real Car Photos** — sourced via Unsplash
- **Advanced Filters** — filter by Make, Model, Year, Fuel, Condition, Max Price
- **Sort Options** — Price (low/high), Year (new/old)
- **Car Compare Tool** — pick any 2 cars and compare specs side by side
- **Car Detail Page** — full specs, photo gallery with thumbnail switcher
- **Scrolling Ticker** — live deals banner at top
- **Brand Marquee** — animated brand strip
- **Hot Deals Strip** — promotional offers section
- **Contact Form** — with validation and success message
- **Responsive Design** — mobile-friendly across all pages
- **Smooth Animations** — hero slider, card hover effects, fade-ins
- **Custom Scrollbar** — styled red accent scrollbar

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — Bebas Neue + Barlow |
| Images | Unsplash (CDN) |

> Zero dependencies. Zero npm. Zero build tools required.

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#080808` |
| Surface | `#141414` |
| Accent (Red) | `#e63946` |
| Text | `#f5f5f5` |
| Muted | `#7a7a7a` |
| Success | `#2ec4b6` |
| Font Display | Bebas Neue |
| Font Body | Barlow |

---

## 🚗 Car Inventory

| # | Make | Model | Year | Fuel | Price |
|---|------|-------|------|------|-------|
| 1 | BMW | M3 Competition | 2023 | Petrol | ₹95L |
| 2 | Mercedes | C-Class AMG C63 | 2023 | Petrol | ₹72L |
| 3 | Audi | Q8 e-tron Sportback | 2024 | Electric | ₹1.15Cr |
| 4 | Porsche | 911 Carrera S | 2022 | Petrol | ₹1.45Cr |
| 5 | Toyota | Fortuner GR Sport | 2023 | Diesel | ₹48L |
| 6 | Hyundai | Tucson N Line | 2024 | Petrol | ₹28L |
| 7 | Land Rover | Defender 110 P400 | 2023 | Petrol | ₹1.2Cr |
| 8 | Honda | Civic Type R | 2023 | Petrol | ₹47L |
| 9 | Tesla | Model 3 Performance | 2024 | Electric | ₹55L |
| 10 | Kia | EV6 GT | 2024 | Electric | ₹65L |
| 11 | BMW | X5 M Competition | 2022 | Petrol | ₹89L |
| 12 | Maruti | Grand Vitara Hybrid | 2024 | Hybrid | ₹15L |
| 13 | Ferrari | Roma Coupe | 2023 | Petrol | ₹2.5Cr |
| 14 | Lamborghini | Urus Performante | 2023 | Petrol | ₹3.2Cr |
| 15 | Ford | Mustang GT500 | 2022 | Petrol | ₹68L |
| 16 | Range Rover | Sport P530 Autobiography | 2024 | Petrol | ₹1.95Cr |

---

## ⚡ Getting Started

### Option 1 — Just open in browser
```bash
# No setup needed — just double-click
open index.html
```

### Option 2 — VS Code + Live Server
```bash
# 1. Clone the repo
git clone https://github.com/yourusername/rat-motors.git

# 2. Open in VS Code
cd rat-motors
code .

# 3. Install Live Server extension in VS Code
# 4. Right-click index.html → Open with Live Server
```

### Option 3 — Python local server
```bash
cd rat-motors
python -m http.server 8000
# Open http://localhost:8000
```

---

## 📸 Pages Overview

### 🏠 Home
- Full-screen hero with 3-slide auto carousel (real car photos)
- Quick search bar
- Hot deals promotional strip
- Animated brand marquee
- Featured cars grid (8 cars)
- Why Choose Us section

### 🚗 Inventory
- All 16 cars in a responsive grid
- Sidebar filter panel — Make, Model, Year, Fuel, Condition, Max Price
- Sort by price / year
- Live result count

### 🔍 Car Detail
- Large photo with thumbnail gallery
- Full spec grid (engine, power, transmission, mileage, seats, color)
- Feature checklist
- Book test drive & enquiry CTAs
- Dealer contact card

### ⚖️ Compare
- Select any 2 cars from dropdown
- Side-by-side spec table
- Green ✓ highlights the winner on each spec

### ℹ️ About
- Brand story
- 6 promise cards
- Key stats (250+ cars, 18K+ customers, 14 years)
- Showroom photo

### 📞 Contact
- Contact info with icons
- Enquiry form with validation
- Interest category selector

---

## 🔧 Customisation

### Add a new car
Open `cars.js` and add an entry to the `CARS` array:
```js
{
  id: 17,
  make: 'Aston Martin',
  model: 'DB12',
  year: 2024,
  price: 38000000,
  color: 'Lunar White',
  fuel: 'Petrol',
  transmission: 'Automatic',
  mileage: 0,
  engine: '4.0L V8 Twin-Turbo',
  power: '671 HP',
  seats: 4,
  condition: 'New',
  img: 'https://your-image-url.jpg',
  imgs: ['url1', 'url2', 'url3'],
  features: ['Feature 1', 'Feature 2', ...]
}
```

### Change accent color
In `style.css`, update the CSS variable:
```css
:root {
  --accent: #e63946;   /* Change this to any color */
  --accent2: #c1121f;  /* Hover/darker shade */
}
```

### Change dealership name/info
- Search and replace `RAT Motors` across all `.html` files
- Update address/phone in `contact.html` and `detail.html`

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `> 900px` | Full desktop layout |
| `≤ 900px` | Stacked layout, hamburger menu |
| `≤ 600px` | Single column, compact cards |

---

## 📄 License

This project is open source and free to use for personal and commercial projects.

---

## 👤 Author

Built with ❤️ in Pune, India.

**RAT Motors** — *Your Dream Machine Awaits*

---

> ⭐ If you found this useful, give it a star!
