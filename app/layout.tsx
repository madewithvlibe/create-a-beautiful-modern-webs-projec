import type { ReactNode } from 'react';
import { Providers } from './providers';
import { VlibeOverridesScript } from '@/components/VlibeOverridesScript';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata = {
  title: 'Duma Manzi - Eco Lodges & Wilderness Retreat',
  description: 'Experience luxury and nature at Duma Manzi Eco Lodge & Spa. 2025 Safari Awards Finalist for Best Ecologically Responsible Safari Property in KwaZulu-Natal, South Africa.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <VlibeOverridesScript />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:wght@100;300;400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
        <Providers>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
