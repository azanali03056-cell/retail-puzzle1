import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { Cormorant_Garamond, Raleway, Lato } from 'next/font/google'
import { ToastProvider } from '@/components/ui/Toast'
import { PostHogProvider } from '@/components/providers/PostHogProvider'
import '../styles/globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Retail Puzzle — Pakistan's Premium Marketplace",
  description: 'Discover premium products from verified sellers. Shop fashion, electronics, beauty, home, and jewelry. JazzCash & EasyPaisa accepted.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${cormorant.variable} ${raleway.variable} ${lato.variable}`}
        suppressHydrationWarning
      >
        <head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: 'Retail Puzzle',
                url: 'https://retail-puzzle.vercel.app/',
                potentialAction: {
                  '@type': 'SearchAction',
                  target: 'https://retail-puzzle.vercel.app/search?q={search_term_string}',
                  'query-input': 'required name=search_term_string'
                }
              })
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Organization',
                name: 'Retail Puzzle',
                url: 'https://retail-puzzle.vercel.app/',
                logo: 'https://retail-puzzle.vercel.app/logo.png',
                description: 'Pakistan\'s Premium Marketplace'
              })
            }}
          />
        </head>
        <body className="overflow-x-hidden" suppressHydrationWarning>
          <PostHogProvider>
            <ToastProvider>
              {children}
            </ToastProvider>
          </PostHogProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}
