# Bazar Marketplace

Database-backed multi-vendor marketplace built with Next.js, PostgreSQL and Prisma.

## Setup

```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm db:generate
pnpm db:push
pnpm db:seed
pnpm dev
```

Seed accounts use password `ChangeMe123!`:

- Admin: `admin@bazar.local`
- Seller: `seller@bazar.local`

Change these credentials immediately outside local development.

## Security and authorization

- Passwords are bcrypt-hashed with cost 12.
- Sessions use cryptographically random opaque tokens. Only SHA-256 token hashes are persisted.
- Cookies are HTTP-only, same-site and secure in production.
- Customer, seller and admin access is enforced in server components and server actions.
- Seller mutations verify ownership; admin moderation requires the admin role.
- Checkout revalidates inventory and decrements stock in one database transaction.

## Payments

COD works without external configuration. SSLCommerz requires `SSLCOMMERZ_STORE_ID`, `SSLCOMMERZ_STORE_PASSWORD` and a publicly reachable HTTPS `APP_URL` in `.env`. Configure this IPN URL in the merchant panel:

`https://your-domain.example/api/payments/sslcommerz/ipn`

Digital payments are not trusted from browser redirects. The backend calls SSLCommerz's validation API and checks transaction ID, status, BDT currency and exact order amount before marking an order paid. Failed and cancelled payments release reserved stock idempotently.

## Production requirements

- Use a managed PostgreSQL service with backups and connection pooling.
- Set production SSLCommerz credentials and `SSLCOMMERZ_SANDBOX=false`.
- Add email/SMS provider credentials and operational observability for notifications.
- Run `prisma migrate deploy` from CI after committing a reviewed migration.
- Replace remote catalog image URLs with object storage/CDN uploads.
