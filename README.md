# Global Agro Trade

Public-facing frontend for an international agricultural Import & Export marketplace connecting Indian farmers and exporters with global buyers.

## Stack

- React 18 + Vite 6
- Tailwind CSS 3 (custom agricultural green / warm white / gold design tokens)
- React Router 6
- Lucide React

## Getting started

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Features

- **Public browsing** — homepage, 15-product catalogue, category pages, product details, about, and contact pages are accessible without an account.
- **Search & filters** — search by product name (English/Hindi/Marathi), filter by category, origin location, price range, and availability; sort by featured, price, or name. Filters are reflected in URL query parameters.
- **Product details** — image gallery, description, origin, quantity, MOQ, price, grade, packaging, harvest season, HS code, moisture, exporter information, and related products.
- **Authentication-gated actions** — enquiries and product listing management require login/registration. Unauthenticated visitors are redirected to login and returned to their intended destination afterwards.
- **Demo workspace** — registered exporters can add, edit, and delete product listings and review submitted enquiries; buyers can send enquiries. Demo state is stored in `localStorage` (`gat.users`, `gat.session`, `gat.customProducts`, `gat.enquiries`).
- **Three-language UI** — complete English, Hindi, and Marathi translations for navigation, headings, buttons, labels, product content, form validation, and messages. Selected language is persisted in `localStorage` (`gat.language`).
- **Local photography** — all product and editorial images are saved under `public/images/`, with a unique photograph per product.
- **Indian Rupee pricing** — all sample commodity prices, catalogue filters, enquiry target prices, and dashboard listings use INR (₹) with Indian digit grouping (`en-IN`). Sample prices are derived from USD reference values with an indicative demo conversion of `1 USD ≈ ₹85` (`USD_TO_INR` in `src/data/products.js`).
- **Editorial typography** — Fraunces (display serif) paired with DM Sans (UI/body), with Tiro Devanagari Hindi and Noto Sans Devanagari for Hindi and Marathi.

## Structure

```
src/
├── components/
│   ├── auth/        AuthShell
│   ├── catalogue/   FilterSidebar
│   ├── home/        Hero, TrustStats, FeaturedProducts, CategoryGrid, WhyChooseUs, HowItWorks, ExporterCTA, Testimonials
│   ├── layout/      Navbar, Footer, Layout
│   └── ui/          Container, SectionHeading, LanguageSelector, ProductCard
├── context/         AuthContext, DataContext
├── data/            categories.js, products.js (15 sample products)
├── i18n/            LanguageContext, translations.js (EN/HI/MR)
└── pages/           HomePage, ProductsPage, ProductDetailsPage, CategoriesPage,
                     AboutPage, ContactPage, LoginPage, RegisterPage,
                     EnquiryPage, DashboardPage, NotFoundPage
```

## Demo notice

Statistics, testimonials, sample products, exporters, and enquiries are illustrative demo data. There is no backend, cart, checkout, payment processing, shipment management, or order tracking in this frontend prototype.
