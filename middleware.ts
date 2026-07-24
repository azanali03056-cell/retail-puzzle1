import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

const isPublicRoute = createRouteMatcher([
  '/',
  '/categories/(.*)',
  '/products/(.*)',
  '/store/(.*)',
  '/auth/(.*)',
  '/api/search(.*)',
  '/api/webhooks/(.*)',
  '/api/orders/track(.*)',
  '/legal/(.*)',
  '/about',
  '/contact',
  '/faq',
  '/blog(.*)',
  '/api/payments/(.*)',
  '/api/ai/(.*)',
  '/3d/(.*)',
  '/dashboard(.*)',
  '/orders(.*)',
  '/account(.*)',
  '/seller/(.*)',
])

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return NextResponse.next()

  const { userId } = await auth()

  if (!userId) {
    const signInUrl = new URL('/auth/sign-in', req.url)
    signInUrl.searchParams.set('redirect', req.url)
    return NextResponse.redirect(signInUrl)
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|glb)).*)',
    '/(api|trpc)(.*)',
  ],
}