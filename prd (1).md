# Product Requirements Document
## Car Rental Agency — Static Website

**Version:** 1.0  
**Date:** April 27, 2026  
**Type:** Static Frontend (HTML / CSS / JS)  
**Backend:** None — all data loaded from a local JSON file

---

## 1. Overview

A fully static, client-side car rental agency website. No server, no database, no authentication. The car catalogue is defined in a single `cars.json` file that can be edited by the agency without touching any code. The site must feel professional, load fast, and work on mobile and desktop.

---

## 2. Goals

- Let visitors browse the car catalogue and filter/search by category, price, or transmission.
- Allow visitors to submit a rental inquiry via a pre-filled `mailto:` link or a client-side form that serialises to a readable email.
- Make it trivial to add, remove, or update cars by editing `cars.json` only.
- Zero external runtime dependencies (no React, no Vue, no Node). Vanilla HTML + CSS + JS only.

---

## 3. File Structure

```
/
├── index.html          # Home page
├── fleet.html          # Full car catalogue page
├── car-detail.html     # Single car detail page (query-param driven)
├── contact.html        # Contact / inquiry page
├── about.html          # About the agency
│
├── assets/
│   ├── css/
│   │   ├── reset.css
│   │   └── main.css
│   ├── js/
│   │   ├── catalogue.js   # Loads + renders cars.json
│   │   ├── filters.js     # Search / filter logic
│   │   ├── detail.js      # Car detail page logic
│   │   └── main.js        # Shared utilities (nav, footer, etc.)
│   └── images/
│       ├── hero.jpg
│       ├── logo.svg
│       └── cars/          # One image (or more) per car, referenced in cars.json
│
└── data/
    └── cars.json          # Single source of truth for the catalogue
```

---

## 4. `cars.json` Schema

Each car is an object in a top-level array.

```json
[
  {
    "id": "car-001",
    "make": "Toyota",
    "model": "Camry",
    "year": 2024,
    "category": "Sedan",
    "transmission": "Automatic",
    "fuel": "Petrol",
    "seats": 5,
    "pricePerDay": 45,
    "currency": "USD",
    "available": true,
    "description": "A comfortable, fuel-efficient sedan perfect for city and highway drives.",
    "features": ["Air Conditioning", "Bluetooth", "Backup Camera", "GPS"],
    "images": [
      "assets/images/cars/toyota-camry-01.jpg",
      "assets/images/cars/toyota-camry-02.jpg"
    ],
    "badge": "Popular"
  }
]
```

### Field Reference

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | ✅ | Unique slug, used in URL query param |
| `make` | string | ✅ | Brand name |
| `model` | string | ✅ | Model name |
| `year` | number | ✅ | Model year |
| `category` | string | ✅ | `Sedan`, `SUV`, `Pickup`, `Van`, `Luxury`, `Economy` |
| `transmission` | string | ✅ | `Automatic` or `Manual` |
| `fuel` | string | ✅ | `Petrol`, `Diesel`, `Electric`, `Hybrid` |
| `seats` | number | ✅ | Passenger capacity |
| `pricePerDay` | number | ✅ | Numeric value |
| `currency` | string | ✅ | ISO 4217 code e.g. `USD` |
| `available` | boolean | ✅ | `false` renders a "Unavailable" badge |
| `description` | string | ✅ | Short paragraph shown on card and detail page |
| `features` | array of strings | ✅ | Bullet list on detail page |
| `images` | array of strings | ✅ | Relative paths; first image used as card thumbnail |
| `badge` | string | ❌ | Optional ribbon label: `Popular`, `New`, `Last Unit`, etc. |

---

## 5. Pages & Features

### 5.1 Home (`index.html`)

| Section | Description |
|---|---|
| **Navbar** | Logo + nav links + "Book Now" CTA button |
| **Hero** | Full-width image, headline, subheadline, search bar (pick-up location, dates, category dropdown) |
| **Why Us** | 3–4 icon cards: large fleet, free cancellation, 24/7 support, best price |
| **Featured Cars** | Grid of 3–6 cars pulled from `cars.json` where `available: true`, sorted by `pricePerDay` asc. "View All" link to fleet page |
| **Testimonials** | Static 3-card testimonial section (hard-coded HTML) |
| **Footer** | Address, phone, email, social links, copyright |

### 5.2 Fleet (`fleet.html`)

| Feature | Description |
|---|---|
| **Filter Bar** | Category pills, Transmission toggle, Price range slider, Seats minimum, Search by make/model text input |
| **Sort** | Dropdown: Price ↑, Price ↓, A–Z, Newest |
| **Car Cards** | Thumbnail image, Make + Model + Year, Category badge, Price/day, key specs (transmission, seats, fuel), "View Details" button |
| **Unavailable State** | Card rendered with greyed overlay and "Currently Unavailable" label |
| **No Results** | Friendly empty state with a "Clear filters" link |

### 5.3 Car Detail (`car-detail.html?id=car-001`)

| Section | Description |
|---|---|
| **Image Gallery** | Main image + thumbnail strip; clicking thumbnail swaps main image |
| **Specs Panel** | All fields from JSON rendered in a clean two-column table |
| **Features List** | Bulleted feature list from the `features` array |
| **Pricing Block** | Price per day, estimated weekly and monthly totals |
| **Inquiry CTA** | "Request This Car" button opens contact form pre-filled with car name |
| **Related Cars** | 3 cards of same category, excluding current car |

### 5.4 Contact / Inquiry (`contact.html`)

| Feature | Description |
|---|---|
| **Form Fields** | Full name, Email, Phone, Pick-up date, Return date, Car of interest (pre-filled if coming from detail page), Message |
| **Submission** | `mailto:` link constructed client-side from form values — no backend required |
| **Validation** | Required field checks and basic email format check before generating mailto link |
| **Map Placeholder** | Static map image or embedded Google Maps iframe for agency location |

### 5.5 About (`about.html`)

Static page: agency story, team photos (static), values, and a CTA to the fleet.

---

## 6. Design System

### Colours (CSS custom properties in `:root`)

```css
--color-primary:   #C8102E;   /* Brand red */
--color-secondary: #1A1A2E;   /* Dark navy */
--color-accent:    #F5A623;   /* Amber highlight */
--color-bg:        #F8F8F8;
--color-text:      #1A1A2E;
--color-muted:     #6B7280;
--color-surface:   #FFFFFF;
--color-border:    #E5E7EB;
```

### Typography

- **Headings:** `'Montserrat', sans-serif` (Google Fonts, loaded via `<link>`)
- **Body:** `'Inter', sans-serif`
- Base size: `16px`

### Spacing

8 px grid: `--space-xs: 4px`, `--space-sm: 8px`, `--space-md: 16px`, `--space-lg: 24px`, `--space-xl: 48px`

### Breakpoints

| Name | Min-width |
|---|---|
| Mobile | 0 |
| Tablet | 640 px |
| Desktop | 1024 px |
| Wide | 1280 px |

---

## 7. JavaScript Architecture

All JS is **vanilla ES6+** with no build step. Modules are loaded with `type="module"` where supported.

### `catalogue.js`

```
fetchCars()         → fetch('data/cars.json') → returns array
renderCards(cars)   → builds card HTML and injects into grid
getFeatured(cars, n)→ returns top n available cars by price
```

### `filters.js`

```
applyFilters(cars, state) → returns filtered + sorted array
bindFilterUI()            → attaches event listeners to all filter controls
updateURL(state)          → writes filter state to URLSearchParams (shareable links)
readURL()                 → restores filter state from URLSearchParams on page load
```

### `detail.js`

```
getCarById(cars, id)      → finds car from loaded array
renderGallery(images)     → builds image gallery with thumbnail strip
renderSpecs(car)          → builds specs table
buildInquiryLink(car)     → constructs mailto: href with pre-filled subject & body
```

### `main.js`

```
initNav()     → mobile hamburger menu toggle
initFooter()  → dynamic copyright year
```

---

## 8. Accessibility

- Semantic HTML: `<header>`, `<main>`, `<nav>`, `<article>`, `<footer>`, `<section>`
- All images must have descriptive `alt` attributes (pulled from `make + model + year`)
- Focus-visible styles on all interactive elements
- Colour contrast ratio ≥ 4.5:1 for all text
- Keyboard-navigable filter bar and gallery

---

## 9. Performance Targets

| Metric | Target |
|---|---|
| Lighthouse Performance | ≥ 90 |
| First Contentful Paint | < 1.5 s |
| Total page weight (index) | < 500 KB |
| `cars.json` | < 50 KB |
| Car images | ≤ 150 KB each (WebP preferred) |

Images should be lazy-loaded with `loading="lazy"` on `<img>` tags.

---

## 10. Out of Scope (v1)

- User login / accounts
- Online payment or booking confirmation
- Real-time availability calendar
- Admin dashboard
- Server-side rendering or any backend API
- Multi-language support

---

## 11. Delivery Checklist

- [ ] `cars.json` with at least 10 sample cars and placeholder images
- [ ] All 5 HTML pages complete and linked
- [ ] Responsive on mobile (≥ 320 px) and desktop (≤ 1440 px)
- [ ] Filters functional client-side with no page reload
- [ ] Detail page works for every car via `?id=` query param
- [ ] Contact form generates a valid `mailto:` link
- [ ] No console errors on any page
- [ ] All images have `alt` text
- [ ] `README.md` explaining how to add/update cars in `cars.json`
