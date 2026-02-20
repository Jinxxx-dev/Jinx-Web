# JINX Clothing Brand Website

A modern, animated e-commerce website for the JINX clothing brand built with Next.js, TypeScript, Tailwind CSS, and Firebase Authentication.

## Features

- **Animated Homepage**: Beautiful hero section with scroll animations
- **Product Categories**: T-shirts, Hoodies, Pyjamas, Shorts, and Casual Track Pants
- **Horizontal Scrolling**: Smooth horizontal product carousels
- **Vertical Scroll Animations**: Framer Motion powered reveal animations
- **Firebase Authentication**: Email/password and Google sign-in
- **Protected Routes**: Login required for category and marketing pages
- **Responsive Design**: Mobile-first, fully responsive layout
- **Trust Indicators**: Customer count, comfort guarantee, free shipping info

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Firebase project (for authentication)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jinx-web
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up Firebase:
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password and Google)
   - Copy your Firebase config

4. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

5. Run the development server:
```bash
npm run dev
# or
yarn dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
jinx-web/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Homepage
│   ├── login/             # Login page
│   ├── new/               # New arrivals (protected)
│   ├── bestsellers/       # Bestsellers (protected)
│   ├── sale/              # Sale page (protected)
│   ├── discover/          # Discover page (protected)
│   ├── category/[slug]/   # Category pages (protected)
│   └── cart/              # Shopping cart (protected)
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── BenefitsStrip.tsx  # Trust indicators
│   ├── ProductSection.tsx # Product category sections
│   ├── ScrollReveal.tsx  # Scroll animation wrapper
│   └── Footer.tsx         # Footer with social links
├── lib/                   # Utility libraries
│   ├── firebase.ts        # Firebase configuration
│   └── auth.ts            # Authentication helpers
├── data/                  # Static data
│   └── products.ts        # Product data
└── middleware.ts          # Route protection middleware
```

## Features in Detail

### Authentication
- Email/password sign up and sign in
- Google OAuth sign in
- Protected routes with automatic redirect to login
- Session management with cookies

### Animations
- Framer Motion for smooth scroll-triggered animations
- Horizontal scrolling product carousels
- Hero section with animated background elements
- Staggered product card animations

### Navigation
- Fixed header with scroll effects
- Responsive mobile navigation
- Search, cart, and account icons
- Active route highlighting

## Customization

### Update Product Data
Edit `data/products.ts` to add or modify products.

### Update Brand Information
- Footer email: Edit `components/Footer.tsx`
- Social media links: Update links in `components/Footer.tsx`
- Brand name: Search and replace "JINX" throughout the codebase

### Styling
The project uses Tailwind CSS. Customize colors and styles in `tailwind.config.ts` and component files.

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
Build the project:
```bash
npm run build
npm start
```

## License

This project is private and proprietary.

## Support

For support, email support@jinx.com or open an issue in the repository.
