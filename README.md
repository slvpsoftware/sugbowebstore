# QR Catalog PWA

An offline-first Progressive Web App that enables boutiques and product-based businesses to showcase catalogs at live events via QR codes.

## Quick Start

### Prerequisites
- Node.js 20+ LTS
- PostgreSQL 14+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd qr-catalog
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
# Edit .env and add your database credentials
```

4. Set up the database
```bash
# Create database in PostgreSQL
createdb catalog_pwa

# Run migrations
npx prisma migrate dev
```

5. Start development server
```bash
npm run dev
```

Visit http://localhost:3000

## Available Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server
npm run lint            # Run ESLint
npm run type-check      # TypeScript type checking

# Database commands
npx prisma migrate dev      # Create and apply migration
npx prisma studio           # Open database GUI
npx prisma generate         # Regenerate Prisma Client
npx prisma migrate deploy   # Deploy migrations (production)
npm run db:seed             # Seed database with initial invite codes
npm run db:create-invite CODE  # Create a new invite code
```

## Project Structure

```
/app                    # Next.js App Router
  /(auth)              # Auth route group (login, register)
  /(dashboard)         # Protected dashboard routes
  /c/[username]        # Public customer catalogs (PWA)
  /api                 # API routes
/components            # React components
  /ui                  # Reusable UI components
  /dashboard           # Dashboard components
  /catalog             # Customer catalog components
/lib                   # Utilities
  /db                  # Database & Prisma client
  /auth                # JWT & authentication
  /image               # Image processing
  /analytics           # Analytics helpers
/prisma                # Database schema
/public                # Static files
```

## Technology Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL with Prisma
- **Authentication:** JWT with HTTP-only cookies
- **PWA:** Workbox service worker
- **Deployment:** Self-hosted VPS with Nginx + PM2

## Key Features

- Offline-first PWA architecture
- Invite-code based registration
- Product management with image uploads
- QR code card generator
- Analytics dashboard
- Self-hosted on VPS

## License

Private - All rights reserved
