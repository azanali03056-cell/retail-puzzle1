import type { Metadata } from 'next'
import Script from 'next/script'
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
  title: "Luxiq — Pakistan's Premium Marketplace",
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
                name: 'Luxiq',
                url: 'https://luxiq.vercel.app/',
                potentialAction: {
                  '@type': 'SearchAction',
                  target: 'https://luxiq.vercel.app/search?q={search_term_string}',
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
                name: 'Luxiq',
                url: 'https://luxiq.vercel.app/',
                logo: 'https://luxiq.vercel.app/logo.png',
                description: 'Pakistan\'s Premium Marketplace'
              })
            }}
          />
          <Script
            id="microsoft-clarity"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "y23ubae52z");
              `,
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
