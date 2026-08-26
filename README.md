# Abdullah Light House — Landing Page

A fast, responsive, and SEO-optimized landing page for **Abdullah Light House**, a premier chandelier, ceiling fixtures, and decorative lighting showroom based in Bahawalpur, Pakistan.

Built with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS**, and **TypeScript**.

---

## 🌟 Features

- **Luxury Modern Design**: Bespoke lighting showroom styling with subtle brass accents, glowing gradients, and smooth interactions.
- **Data-Driven Architecture**: All text, products, categories, team members, contact information, and business hours are centrally managed in `src/data/metadata.json`.
- **Product Gallery & Category Filter**: Interactive client-side category filtering with one-click direct WhatsApp enquiry buttons per item.
- **Lighting Floor Showcase**: Dynamic image gallery exhibiting floor and showroom fixtures.
- **Animated Statistics**: Dynamic milestone counters with `prefers-reduced-motion` accessibility support.
- **Local Business SEO & JSON-LD**: Comprehensive Schema.org `LightingStore` structured metadata, OpenGraph tags, dynamic canonicals, and localized social linking.
- **Accessible & Responsive**: Fully accessible mobile drawer navigation, focus rings, skip-to-content links, and responsive layouts across mobile, tablet, and desktop viewports.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Type Checking**: [TypeScript](https://www.typescriptlang.org/)
- **Linting**: [ESLint](https://eslint.org/)

---

## 📁 Project Structure

```
abdullah-light-house-landing-page/
├── public/
│   └── images/
│       ├── gallery/         # Chandelier, pendant, and sconce images
│       ├── products/        # Additional product photography
│       └── og-image.jpg     # OpenGraph / social sharing preview
├── src/
│   ├── app/
│   │   ├── globals.css      # Custom animations, utilities, and base styles
│   │   ├── layout.tsx       # Root layout, fonts, and Schema.org JSON-LD
│   │   └── page.tsx         # Assembled landing page sections
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx   # Header navigation with mobile drawer
│   │   │   └── Footer.tsx   # Business details, social icons, quick links
│   │   └── sections/
│   │       ├── Hero.tsx               # Hero banner with dynamic text animations
│   │       ├── Features.tsx           # Value proposition cards
│   │       ├── About.tsx              # Brand story & team showcase
│   │       ├── FeaturedProducts.tsx   # Curated product catalog section
│   │       ├── ProductFilterClient.tsx# Interactive category filter & cards
│   │       ├── WhyChooseUs.tsx        # Trust points & animated stats
│   │       ├── StatCounter.tsx        # Intersection-observed counter component
│   │       ├── Testimonials.tsx       # Customer reviews and ratings
│   │       ├── Gallery.tsx            # Showroom lighting gallery
│   │       └── ContactCTA.tsx         # Direct contact buttons & Google Map
│   ├── data/
│   │   └── metadata.json    # Centralized site content and configuration
│   ├── lib/
│   │   ├── icons.ts         # Icon lookup helpers
│   │   └── metadata.ts      # Metadata & Schema.org JSON-LD builders
│   └── types/
│       └── index.ts         # TypeScript data interfaces
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.18.0 or later
- **npm** / **yarn** / **pnpm**

### Installation

```bash
# 1. Clone repository
git clone https://github.com/zainulabideen08/abdullah-light-house-landing-page.git
cd abdullah-light-house-landing-page

# 2. Install dependencies
npm install
```

### Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts local development server on `http://localhost:3000` |
| `npm run build` | Builds optimized production bundle |
| `npm run build:clean` | Cleans previous build artifacts and compiles a fresh production build |
| `npm run start` | Runs the production build server |
| `npm run typecheck` | Validates TypeScript types across the codebase |
| `npm run lint` | Runs ESLint analysis |
| `npm run clean` | Cleans `.next` cache directory cross-platform |

---

## 📦 Contentful CMS Dynamic Products Integration

Products can be uploaded and managed dynamically via [Contentful](https://www.contentful.com/).

### 1. Configure Environment Variables
Create a `.env.local` file in the project root (see [`.env.example`](file:///.env.example)):
```env
CONTENTFUL_SPACE_ID=your_space_id
CONTENTFUL_ACCESS_TOKEN=your_cda_delivery_token
CONTENTFUL_ENVIRONMENT=master
CONTENTFUL_PRODUCT_CONTENT_TYPE=product
```

### 2. Contentful Content Model Setup
In your Contentful Space, create a Content Type with ID `product` containing these fields:

| Field Name | Field ID | Field Type | Details |
| :--- | :--- | :--- | :--- |
| **Name** | `name` | Short text | Required. Product title. |
| **Category** | `category` | Short text | e.g. `Chandelier`, `Pendant light`, `Décor & sculpture` |
| **Description** | `description` | Long text or Short text | Product description / features |
| **Badge** | `badge` | Short text (Optional) | e.g. `Bestseller`, `New Arrival`, `Luxury`, `Hot Deal` |
| **Image** | `image` | Media (Asset) | Product photo (optimized via Contentful CDN) |
| **Display Order**| `order` | Integer (Optional) | Custom sorting order (1, 2, 3...) |

> [!NOTE]
> If Contentful credentials are not configured, the app **gracefully falls back** to the local curated product list in `src/data/metadata.json`, ensuring zero downtime.

---

## ⚙️ Customization

To update static site information, phone numbers, WhatsApp links, or gallery images, edit `src/data/metadata.json`:

1. **Store Details & Contacts**: Update `site` and `contact` fields.
2. **Products Fallback**: Add or modify items under `products`.
3. **Gallery**: Add items under `gallery.images`.
4. **Testimonials**: Update customer quotes under `testimonials`.

---

## 📄 License

Private repository. All rights reserved by **Abdullah Light House**.