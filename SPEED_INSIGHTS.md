# Vercel Speed Insights Integration Guide

This repository demonstrates how to integrate **Vercel Speed Insights** into your Next.js project to monitor real-world performance metrics including Core Web Vitals.

## What is Vercel Speed Insights?

Vercel Speed Insights helps you track and optimize your website's performance by measuring:
- **First Contentful Paint (FCP)** - When the first content appears
- **Largest Contentful Paint (LCP)** - When the main content loads
- **Cumulative Layout Shift (CLS)** - Visual stability
- **First Input Delay (FID)** - Interactivity
- **Time to First Byte (TTFB)** - Server response time

## Prerequisites

- A Vercel account ([sign up for free](https://vercel.com/signup))
- A Vercel project ([create new project](https://vercel.com/new))
- Node.js 18+ installed

## Quick Start

### 1. Enable Speed Insights in Vercel Dashboard

1. Go to your [Vercel dashboard](https://vercel.com/dashboard)
2. Select your project
3. Navigate to the **Speed Insights** tab
4. Click **Enable**

> **Note:** After enabling, new routes at `/_vercel/speed-insights/*` will be added after your next deployment.

### 2. Install the Package

This project already includes `@vercel/speed-insights` in the dependencies. If you're starting fresh, install it:

```bash
npm install @vercel/speed-insights
# or
pnpm install @vercel/speed-insights
# or
yarn add @vercel/speed-insights
# or
bun add @vercel/speed-insights
```

### 3. Implementation

This project uses **Next.js App Router** (Next.js 13.4+). The SpeedInsights component is integrated in `app/layout.tsx`:

```tsx
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

#### Alternative: Pages Router

If you're using the Pages Router (Next.js 12 or older), see the example in `pages/_app.tsx.example`:

```tsx
import type { AppProps } from 'next/app';
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <SpeedInsights />
    </>
  );
}
```

#### For Next.js < 13.5

If using an older version, import from `@vercel/speed-insights/react` and pass the route manually:

```tsx
import { SpeedInsights } from '@vercel/speed-insights/react';
import { useRouter } from 'next/router';

export default function Layout() {
  const router = useRouter();
  return <SpeedInsights route={router.pathname} />;
}
```

## Framework Support

The `@vercel/speed-insights` package supports multiple frameworks:

- **Next.js** - `@vercel/speed-insights/next`
- **React** - `@vercel/speed-insights/react`
- **Remix** - `@vercel/speed-insights/remix`
- **SvelteKit** - `@vercel/speed-insights/sveltekit`
- **Vue/Nuxt** - `@vercel/speed-insights/vue`
- **Astro** - `@vercel/speed-insights/astro`
- **Vanilla JS** - `@vercel/speed-insights`
- **HTML** - Direct script tag (no package needed)

See the [official documentation](https://vercel.com/docs/speed-insights) for framework-specific instructions.

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deployment

### Deploy to Vercel

```bash
npm run build
vercel deploy
```

Or connect your Git repository to enable automatic deployments on push.

### Verify Installation

After deployment, check that the Speed Insights script is loaded:

1. Visit your deployed site
2. Open browser DevTools
3. Look for `/_vercel/speed-insights/script.js` in the Network tab
4. Check the page source for the script tag in the `<body>`

## Viewing Analytics

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click the **Speed Insights** tab
4. View real-time performance metrics and trends

> **Note:** It may take a few hours to a day for initial data to appear after enabling.

## Advanced Configuration

### Custom `beforeSend` Hook

Filter or modify data before sending to Vercel:

```tsx
<SpeedInsights
  beforeSend={(data) => {
    // Remove sensitive information from URLs
    if (data.url.includes('sensitive')) {
      return null; // Don't send this data
    }
    return data;
  }}
/>
```

### Sampling Rate

Control how many users are tracked:

```tsx
<SpeedInsights
  sampleRate={0.5} // Track 50% of users
/>
/>
```

### Debug Mode

Enable console logging for debugging:

```tsx
<SpeedInsights debug={true} />
```

## Learn More

- [Speed Insights Documentation](https://vercel.com/docs/speed-insights)
- [Package API Reference](https://vercel.com/docs/speed-insights/package)
- [Metrics Explained](https://vercel.com/docs/speed-insights/metrics)
- [Privacy & Compliance](https://vercel.com/docs/speed-insights/privacy-policy)
- [Pricing Information](https://vercel.com/docs/speed-insights/limits-and-pricing)
- [Troubleshooting Guide](https://vercel.com/docs/speed-insights/troubleshooting)

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with SpeedInsights
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── pages/
│   └── _app.tsx.example    # Pages Router example
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── next.config.js          # Next.js config
└── SPEED_INSIGHTS.md       # This file
```

## License

This project is open source and available under the MIT License.

## About

Created by Yusuf Ibrahim - New in Digital Technology

This project demonstrates best practices for integrating Vercel Speed Insights to monitor and improve web performance.
