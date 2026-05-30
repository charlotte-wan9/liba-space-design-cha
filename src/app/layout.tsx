import type { Metadata } from 'next'
import '../tokens.css'
import '../style.css'

export const metadata: Metadata = {
  title: 'JobNova · Your AI job-search agent',
  description:
    'JobNova scans 50,000+ sources a second, matches roles to your profile, and auto-applies before listings go public. Start free.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Set the reveal flag before first paint so scroll-reveal start states
            only apply when JS is present (content stays visible without JS). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('reveal-on')",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600;700&family=Lexend:wght@400;500&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
