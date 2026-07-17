const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  conciergeEmail: process.env.NEXT_PUBLIC_CONCIERGE_EMAIL || null,
  storeAddress: process.env.NEXT_PUBLIC_STORE_ADDRESS || null,
  directionsUrl: process.env.NEXT_PUBLIC_DIRECTIONS_URL || null,
} as const;
