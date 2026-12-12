# TrustGuard - Business Verification & Trust Intelligence Platform

A global trust, business verification, and transaction due-diligence platform. Built with Next.js 14+, TypeScript, Tailwind CSS, and Supabase.

## Features

- **Business Investigations** - Verify registration, ownership, and operational status
- **Website Safety Checks** - SSL, malware, phishing, and domain reputation analysis
- **Seller Investigations** - Research online sellers before transacting
- **Community Reporting** - Submit and moderated fraud/concern reports
- **Business Profiles** - Verified business identity with evidence submission
- **Reputation Monitoring** - Alerts on new reports and mentions
- **Role-based Access** - Consumer, Business, Moderator, Admin dashboards
- **Subscription Billing** - Free, Plus, Verified, Pro plans (KES/USD)
- **International Ready** - Multi-country, multi-currency architecture

## Tech Stack

- **Frontend**: Next.js 14+ App Router, React 19, TypeScript
- **Styling**: Tailwind CSS v4, custom design system
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **Auth**: Supabase Auth (email/password, OAuth)
- **Storage**: Supabase Storage (private buckets for evidence)
- **Deployment**: Vercel (frontend), Supabase (backend)
- **Testing**: Playwright (E2E), Vitest (unit)

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- Supabase CLI (`npm i -g supabase`)
- Supabase account (for cloud project)

### Installation

```bash
# Clone and install
cd trustguard
npm install

# Copy environment template
cp .env.example .env.local

# Start Supabase locally (optional)
supabase start

# Run migrations
supabase db reset

# Start development server
npm run dev
```

### Environment Variables

Required variables (see `.env.example`):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Optional: Email, payment, and verification API keys.

### Supabase Setup

1. Create a Supabase project at https://supabase.com
2. Run migrations: `supabase db push` (or link local: `supabase link --project-ref xxx`)
3. Enable Auth providers in Dashboard > Authentication > Providers
4. Configure Storage buckets: `evidence` (private), `logos` (public)
5. Set up Row Level Security (included in migrations)

## Project Structure

```
trustguard/
├── public/                 # Static assets
│   ├── images/
│   ├── icons/
│   └── logo/
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── (public)/      # Public marketing pages
│   │   ├── (auth)/        # Authentication pages
│   │   ├── dashboard/     # User dashboards
│   │   ├── investigate/   # Investigation pages
│   │   ├── business/      # Business pages
│   │   ├── report/        # Reporting pages
│   │   ├── admin/         # Admin dashboard
│   │   └── api/           # API routes
│   ├── components/        # React components
│   │   ├── ui/            # Base UI components
│   │   ├── layout/        # Layout components
│   │   ├── search/        # Search components
│   │   ├── investigation/ # Investigation components
│   │   └── dashboard/     # Dashboard components
│   ├── config/            # Configuration files
│   │   ├── brand.ts       # Brand identity (name, colors, logo)
│   │   ├── app.ts         # App settings
│   │   └── pricing.ts     # Subscription plans
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Core libraries
│   │   ├── supabase/      # Supabase clients
│   │   ├── security/      # Security utilities
│   │   ├── verification/  # Verification logic
│   │   └── utils/         # Helper functions
│   ├── services/          # Business logic services
│   └── types/             # TypeScript types
├── supabase/
│   ├── migrations/        # Database migrations
│   └── seed.sql           # Seed data
├── docs/                  # Documentation
├── tests/                 # Test files
├── .env.example           # Environment template
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Key Configuration

### Brand Identity (`src/config/brand.ts`)

All brand elements are centralized for easy rebranding:

```typescript
export const brandConfig = {
  name: 'TrustGuard',
  tagline: "Know who you're dealing with before you pay.",
  colors: { primary: { navy: '#10172C', violet: '#7566E8', ... }},
  // ... logo, social, contact, legal
};
```

### Pricing (`src/config/pricing.ts`)

Plans are configurable without code changes:

```typescript
export const pricingConfig = {
  plans: [
    { slug: 'consumer-free', priceAmount: 0, ... },
    { slug: 'consumer-plus', priceAmount: 29900, ... },
    // ...
  ]
};
```

## Database Schema

Key tables (see `supabase/migrations/001_initial_schema.sql`):

- `profiles` - User accounts with roles
- `businesses` - Business entities
- `business_claims` - Ownership verification workflow
- `investigations` - Search/investigation records
- `investigation_results` - Detailed verification findings
- `evidence` - Uploaded files
- `reports` - User-submitted concerns
- `report_reviews` - Moderation actions
- `risk_indicators` - Risk signals with evidence
- `data_sources` - Configurable verification sources
- `subscriptions` - User subscriptions
- `audit_logs` - Security audit trail

All tables have Row Level Security policies.

## Development

### Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint
npm run typecheck    # TypeScript check
npm run test         # Run tests (when configured)
```

### Database

```bash
supabase start       # Start local Supabase
supabase db reset    # Reset local DB with migrations + seed
supabase db push     # Push migrations to linked project
supabase gen types   # Generate TypeScript types
```

### Adding a Migration

```bash
supabase migration new migration_name
# Edit supabase/migrations/TIMESTAMP_migration_name.sql
supabase db reset    # Test locally
```

## Security

- **SSRF Protection**: All outbound requests validated against private IP ranges
- **RLS**: Row-level security on all user data tables
- **File Uploads**: Type/size validation, private storage, signed URLs
- **Rate Limiting**: Edge middleware for auth, API, search endpoints
- **Audit Logging**: All admin/moderator actions logged
- **CSP**: Content Security Policy headers

## Deployment

### Vercel (Frontend)

1. Connect GitHub repo to Vercel
2. Add environment variables
3. Deploy automatically on push to main

### Supabase (Backend)

1. Create production project
2. Run migrations: `supabase db push --linked`
3. Configure Auth, Storage, Realtime
4. Set up custom domain (optional)

### Environment Variables (Production)

Set all `.env.example` variables in Vercel and Supabase dashboards.

## Testing

```bash
# Unit tests
npm run test:unit

# E2E tests
npm run test:e2e

# Type checking
npm run typecheck
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with tests
4. Ensure lint/typecheck pass
5. Submit PR

## License

Proprietary - TrustGuard Technologies Ltd.

## Support

- Documentation: `/docs`
- Issues: GitHub Issues
- Email: support@trustguard.example

---

**Note**: TrustGuard is a provisional internal codename. Trademark and commercial brand clearance not yet completed. All branding is configurable via `src/config/brand.ts`.