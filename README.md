# MAVRO — Premium Shoes Ecommerce Website

A modern, responsive frontend-only footwear ecommerce web application built with **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Recharts**, and **Lucide React**. State and demo persistence are powered by **Context API + Local Storage**, structured cleanly so a real backend API and verified payment gateway can be integrated later.

## Brand System
- **Primary Black:** `#111111`
- **White:** `#FFFFFF`
- **Lime Green Accent:** `#D6FF00`
- **Light Gray:** `#F4F4F4`
- **Dark Gray:** `#333333`
- **Typography:** Inter (body) & Manrope (display/headlines)
- **Official Logo:** `public/images/mavro-logo.png`

## Key Features
- **Storefront Homepage:** Announcement bar, sticky responsive navbar, full-bleed campaign hero, infinite brand marquee (Nike, Adidas, Puma, New Balance, Reebok, ASICS), 5 category cards, Featured Products, New Arrivals, Promotional Banner, dynamic Best Sellers, Why Choose MAVRO, Customer Testimonials (demo data), Newsletter signup, and 4-column footer.
- **Catalog & Filtering (`/products`):** 18 footwear products across 5 categories with search, category, brand, quality tier, color swatch, min/max price range filters, sorting (Featured, Price Low→High, High→Low, Newest, Popularity), and Load More pagination.
- **Product Details (`/products/:id`):** Multi-image gallery with thumbnails, color selector (updating imagery when variants exist), EU sizes 39–45 with disabled unavailable sizes, stock indicators, Add to Cart, Buy Now, Wishlist, and related products.
- **Authentication:**
  - Separate **Customer** registration and login (`/register`, `/login`) supporting email or phone number.
  - Unauthenticated customers can browse freely; clicking Add to Cart opens a login prompt and automatically restores their intended pair into the bag after sign-in.
  - Separate **Admin** login (`/admin/login`) protecting `/admin/*` routes. Admin registration is disabled.
- **Shopping Cart & Checkout:** Animated cart drawer + dedicated `/cart` page, stock/size validation, delivery vs store pickup, and Somali mobile-money instruction cards (**EVC Plus**, **eDahab**, **ZAAD**, **Jeeb**). Zero PINs are ever collected. Orders are saved as `Pending Verification` until verified by an admin.
- **Customer Account:** `/account`, `/orders` (expandable order history & statuses), and `/wishlist`.
- **Admin Console (`/admin/*`):** Dedicated dark-sidebar layout with KPI summary cards, 6 Recharts visualizations driven by live demo data, full CRUD for Products & Categories, Order Management, Customer Directory, Payment Verification Console, Date-Filtered Reports, and Store Settings (including a Reset Demo Data action).
- **Support:** Floating WhatsApp button (`+252619160317`) and validated Contact Us form with FAQ.

## Demo Credentials
> **Academic Demo Notice:** All accounts, orders, and credentials live in Local Storage inside your browser. Never use hardcoded credentials, plaintext passwords, or client-side storage for real production security.

| Role | Login URL | Identifier | Password |
| --- | --- | --- | --- |
| **Administrator** | `/admin/login` | Username: `Admin` | `admin123` |
| **Demo Customer** | `/login` | `abdirahman@example.com` (or `+252615221104`) | `password123` |

## Getting Started
```bash
npm install
npm run dev      # Starts Vite dev server
npm run build    # Creates production bundle in dist/
npm run preview  # Previews production build locally
```

## Future Backend Integration
Replace the persistence calls in `src/context/` (`AuthContext.jsx`, `ProductContext.jsx`, `OrderContext.jsx`, `CartContext.jsx`) and seed modules in `src/data/` with REST or GraphQL API calls backed by a secure database, server-side authentication (JWT / HTTP-only cookies + hashed passwords), and verified mobile-money payment gateway webhooks.
