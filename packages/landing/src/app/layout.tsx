import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('open-bank-theme');if(!t){t='open-bank-dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/open.bank';
const LOGO =
  process.env.NODE_ENV === 'production'
    ? '/open.bank/logo.svg'
    : '/logo-light.svg';
const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Security', href: '/#security' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Install', href: '/#install' },
];

const DESCRIPTION =
  'Open Bank is an event-driven banking platform demo: register in minutes, check your balance in real time, and send money instantly with bank-grade security.';

const BASE = process.env.NODE_ENV === 'production' ? '/open.bank' : '';

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/open.bank/'),
  title: {
    default: 'Open Bank — Instant transfers, no waiting',
    template: '%s — open.bank',
  },
  description: DESCRIPTION,
  keywords: [
    'banking',
    'fintech',
    'transfers',
    'microservices',
    'Kafka',
    'Cassandra',
    'Go',
    'React',
    'event-driven',
  ],
  authors: [
    { name: 'hieudoan', url: 'https://github.com/hieudoanm/open.bank' },
  ],
  category: 'finance',
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
  },
  openGraph: {
    siteName: 'Open Bank',
    type: 'website',
    title: 'Open Bank — Instant transfers, no waiting',
    description: DESCRIPTION,
    url: 'https://hieudoanm.github.io/open.bank/',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Open Bank',
      url: 'https://hieudoanm.github.io/open.bank/',
      description: DESCRIPTION,
    },
    {
      '@type': 'WebApplication',
      name: 'Open Bank',
      applicationCategory: 'FinanceApplication',
      description:
        'Event-driven banking platform demo — instant transfers, real-time balances, bank-grade security.',
      url: 'https://hieudoanm.github.io/open.bank/',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => (
  <html
    lang="en"
    data-theme="open-bank-dark"
    suppressHydrationWarning
    className={`scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
    <body className="bg-base-100 text-base-content m-0 leading-relaxed">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Navbar
        name="Open Bank"
        logoSrc={LOGO}
        links={NAV_LINKS}
        githubUrl={GITHUB}
      />
      {children}
      <Footer
        name="open.bank"
        tagline="A portfolio demonstration — not a financial product"
        githubUrl={GITHUB}
      />
    </body>
  </html>
);

export default RootLayout;
