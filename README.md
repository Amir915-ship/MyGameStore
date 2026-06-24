# MyGameStore (monorepo)

A minimal scaffold for a Steam‑style app store:
- next-app — Next.js storefront (http://localhost:3000)
- api — Express API (http://localhost:4000)
- electron-client — Electron desktop client that loads the storefront

Requirements:
- Node.js 18+ (or 16+), npm (or yarn, pnpm)
- Git (optional)

Quick start (development):
1. From the repo root, install dependencies:
   npm install

2. In one terminal start the API:
   cd api
   npm run dev

3. In another terminal start the Next.js app:
   cd next-app
   npm run dev

4. In another terminal start Electron (it will open the storefront):
   cd electron-client
   npm run dev

API:
- GET /api/apps — returns sample catalog
- Additional endpoints are placeholders for auth and orders.

To package desktop apps for Windows/macOS/Linux later, we will add electron-builder configuration and code-signing.
