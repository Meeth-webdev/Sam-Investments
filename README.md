<p align="center">
  <img src="public/Sam_Investment_Logo.jpeg" alt="SAM Investment — Growing Wealth, Building Trust" width="420" />
</p>

# SAM Investment

The official website of **SAM Investment**, a financial advisory practice based in Borivali, Mumbai.
It introduces the firm, its services and planning approach, and gives visitors interactive
calculators to see how their money could grow over time.

## What's on the site

- **Home** — introduction and a link to explore mutual fund services on FundzBazar.
- **About** — the firm's vision, mission, promise and values (integrity, client first,
  transparency, long-term focus).
- **Services** — mutual fund guidance, SIP planning, retirement planning, equity investments,
  portfolio review, wealth management, SIF / PMS / AIF, fixed deposits and loans.
- **SIP calculator** — future value of a monthly SIP with monthly compounding, an
  invested-vs-gains breakdown, and an inflation-adjusted comparison with keeping the money idle.
- **Lumpsum calculator** — growth of a one-time investment with annual compounding, plus the
  same inflation comparison.
- **FD vs Mutual Fund** — side-by-side growth of a fixed deposit (compounded quarterly) and a
  mutual fund, for both lumpsum and SIP investing.
- **Our approach** — a six-step planning process: set goals, assess finances, know your risk
  profile, build an investment mix, plan for contingencies, review and rebalance.
- **Contact** — enquiry form, phone and WhatsApp details.

The calculator graphs are plotted month by month and show the amount invested as a dotted line,
so the gap above it is the effect of compounding. All figures are illustrations based on
assumed returns, not guaranteed results.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with React
- [Tailwind CSS](https://tailwindcss.com) for styling
- [GSAP](https://gsap.com) for scroll animations
- [Lucide](https://lucide.dev) icons

## Running locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For a production build:

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx        Root layout, metadata and navbar
  page.tsx          Landing page that assembles the sections
  favicon.ico       Browser tab icon (SAM logo)
  icon.png          App icon (SAM logo)
  apple-icon.png    iOS home-screen icon (SAM logo)
component/
  Navbar.jsx, Footer.jsx
  landing/          One file per page section, including the three calculators
public/
  Sam_Investment_Logo.jpeg
```

## Deployment

The site is designed to be deployed on [Vercel](https://vercel.com): import the GitHub
repository, deploy, then add the custom domain under **Settings → Domains**.

## Disclaimer

Mutual fund investments are subject to market risks. Read all scheme-related documents
carefully. Content on this website is for general information only and is not investment advice.
