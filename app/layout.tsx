import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'SpaceCypher',
    template: '%s — SpaceCypher',
  },
  description: 'Technical writing on agent systems, infrastructure, and deterministic execution boundaries.',
  openGraph: {
    siteName: 'SpaceCypher',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <header className="site-header">
          <div className="container">
            <a href="/" className="site-logo">SpaceCypher</a>
            <nav className="site-nav">
              <a href="https://github.com/SpaceCypher" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </nav>
          </div>
        </header>

        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
