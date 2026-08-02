'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useAuth, UserButton } from '@clerk/nextjs';
import { useCart } from '@/hooks/useCart';
import { CartDrawer } from '@/components/cart/CartDrawer';

const NAV_LINKS = [
  { label: 'Shop', href: '/categories' },
  { label: 'Fashion', href: '/categories/fashion' },
  { label: 'Electronics', href: '/categories/electronics' },
  { label: 'Beauty', href: '/categories/beauty' },
  { label: 'Home', href: '/categories/home' },
  { label: 'Jewelry', href: '/categories/jewelry' },
  { label: 'Sellers', href: '/sellers' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { userId } = useAuth();
  const { cart } = useCart();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-40 bg-[#0D0B08]/90 backdrop-blur-md border-b border-[#C8963A]/20 transition-all duration-300
          ${scrolled ? 'shadow-[0_8px_30px_rgba(0,0,0,0.4)] border-b-[#C8963A]/40' : ''}
        `}
      >
        <div className="flex items-center justify-between h-[64px] md:h-[72px] px-4 md:px-8 max-w-[1440px] mx-auto">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-0 shrink-0">
            <span className="font-[family-name:var(--font-display)] font-semibold text-[22px] tracking-[0.04em] text-[#FDFAF6]">
              Retail
            </span>
            <span className="font-[family-name:var(--font-display)] font-semibold text-[22px] tracking-[0.04em] text-[#C8963A]">
              Puzzle
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="
                  relative px-3 py-2 font-[family-name:var(--font-heading)] font-medium
                  text-[11px] uppercase tracking-[0.12em] text-white/65
                  hover:text-[#C8963A] transition-colors duration-200
                  after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[1px]
                  after:bg-[#C8963A] after:scale-x-0 after:origin-left
                  after:transition-transform after:duration-300
                  hover:after:scale-x-100
                "
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1 md:gap-2">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const input = e.currentTarget.querySelector('input') as HTMLInputElement
                if (input?.value.trim()) {
                  router.push(`/search?q=${encodeURIComponent(input.value.trim())}`)
                  setSearchOpen(false)
                }
              }}
              className="flex items-center"
            >
              {searchOpen ? (
                <div className="flex items-center gap-2">
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search products..."
                    className="bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-lg px-3 py-1.5 text-sm w-48 focus:outline-none focus:border-[#C8963A]"
                  />
                  <button type="submit" className="text-white hover:text-[#C8963A]">
                    <Search size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="text-white/60 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="w-9 h-9 flex items-center justify-center rounded-full text-white/70 hover:text-[#C8963A] hover:bg-white/10 transition-all"
                >
                  <Search size={20} />
                </button>
              )}
            </form>
            <Link href="/account/wishlist" className="hidden md:flex w-[40px] h-[40px] rounded-full items-center justify-center text-white/65 hover:text-[#C8963A] hover:bg-white/5 transition-all duration-200" aria-label="Wishlist">
              <Heart size={20} />
            </Link>
            <button
              onClick={() => setCartOpen(true)}
              className="relative w-[40px] h-[40px] rounded-full flex items-center justify-center text-white/65 hover:text-[#C8963A] hover:bg-white/5 transition-all duration-200"
            >
              <ShoppingBag size={20} />
              {cart.itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 w-[18px] h-[18px] rounded-full bg-[#C8963A] text-[#0D0B08] font-[family-name:var(--font-heading)] font-bold text-[10px] flex items-center justify-center animate-[scale-badge_0.3s_ease-out]">
                  {cart.itemCount > 99 ? '99+' : cart.itemCount}
                </span>
              )}
            </button>

            {!userId ? (
              <>
                <Link
                  href="/auth/sign-up"
                  className="hidden md:inline-flex h-[36px] px-5 items-center justify-center rounded-full bg-[#C8963A] text-[#0D0B08] font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.12em] hover:bg-[#DBA84A] transition-colors duration-200 ml-2"
                >
                  Start Selling
                </Link>
                <Link
                  href="/auth/sign-in"
                  className="hidden md:inline-flex px-3 py-2 font-[family-name:var(--font-heading)] font-medium text-[11px] uppercase tracking-[0.12em] text-white/65 hover:text-[#C8963A] transition-colors duration-200"
                >
                  Sign In
                </Link>
              </>
            ) : (
              <div className="hidden md:flex ml-2">
                <UserButton
                  appearance={{
                    elements: { avatarBox: 'w-[32px] h-[32px]' },
                  }}
                />
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-[40px] h-[40px] rounded-full flex items-center justify-center text-white/80 hover:bg-white/5 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-[64px] bg-[#0D0B08] z-30 overflow-y-auto">
            <nav className="flex flex-col p-6 gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="
                    py-3 border-b border-white/8 font-[family-name:var(--font-heading)]
                    font-medium text-[13px] uppercase tracking-[0.12em] text-white/70
                    hover:text-[#C8963A] transition-colors duration-200
                  "
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                {!userId && (
                  <>
                    <Link
                      href="/auth/sign-up"
                      onClick={() => setMobileMenuOpen(false)}
                      className="h-[44px] flex items-center justify-center rounded-[4px] bg-[#C8963A] text-[#0D0B08] font-[family-name:var(--font-heading)] font-bold text-[12px] uppercase tracking-[0.15em]"
                    >
                      Start Selling
                    </Link>
                    <Link
                      href="/auth/sign-in"
                      onClick={() => setMobileMenuOpen(false)}
                      className="h-[44px] flex items-center justify-center rounded-[4px] border border-white/20 text-white/70 font-[family-name:var(--font-heading)] font-bold text-[12px] uppercase tracking-[0.15em]"
                    >
                      Sign In
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes scale-badge {
            0% { transform: scale(0); }
            60% { transform: scale(1.3); }
            100% { transform: scale(1); }
          }
        `}} />
      </header>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
