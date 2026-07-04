import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

const isPublicRoute = createRouteMatcher([
  '/',
  '/preview',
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
])

const isAdminRoute = createRouteMatcher([
  '/dashboard/admin(.*)',
  '/api/admin/(.*)',
])

const isSellerRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/api/seller/(.*)',
  '/api/upload/(.*)',
  '/api/ai/(.*)',
])

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return NextResponse.next()

  const { userId, sessionClaims } = await auth()

  if (!userId) {
    const signInUrl = new URL('/auth/sign-in', req.url)
    signInUrl.searchParams.set('redirect', req.url)
    return NextResponse.redirect(signInUrl)
  }

  const role = (sessionClaims?.publicMetadata as Record<string, unknown>)?.role

  if (isAdminRoute(req) && role !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  if (isSellerRoute(req) && role !== 'seller' && role !== 'admin') {
    return NextResponse.redirect(new URL('/', req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}
