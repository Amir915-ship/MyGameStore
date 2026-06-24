# Production checklist

1. Storage & CDN
   - Create S3 bucket (or Cloudflare R2 / DigitalOcean Spaces)
   - Upload binaries with versioning; store SHA256 checksums
   - Serve via CDN (Cloudfront / Cloudflare)

2. Auth & Payments
   - Set up Stripe account and webhooks for purchases
   - Implement license/entitlement system
   - Use HTTPS everywhere

3. Desktop distribution
   - Set up electron-builder + installers for Windows (NSIS), macOS (dmg / notarization), Linux (AppImage)
   - Acquire code signing certificates (Windows EV if possible, Apple Developer ID)
   - Set up auto-update server (release metadata + update artifacts)

4. Security
   - Validate all uploads, sign artifacts, and verify checksums in client
   - Rate limiting, logging, monitoring (Sentry)

5. Legal
   - Terms of Service, Privacy Policy, refund policy
