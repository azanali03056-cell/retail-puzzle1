'use client';

import React from 'react';
import Link from 'next/link';
import { FaInstagram, FaFacebook, FaWhatsapp, FaLinkedin } from 'react-icons/fa';

const SHOP_LINKS = [
  { label: 'Fashion', href: '/categories/fashion' },
  { label: 'Electronics', href: '/categories/electronics' },
  { label: 'Beauty', href: '/categories/beauty' },
  { label: 'Home & Lifestyle', href: '/categories/home' },
  { label: 'Jewelry', href: '/categories/jewelry' },
  { label: 'All Categories', href: '/categories' },
];

const SELLER_LINKS = [
  { label: 'Start Selling', href: '/seller/signup' },
  { label: 'Seller Dashboard', href: '/dashboard' },
  { label: 'Seller FAQ', href: '/faq' },
  { label: 'Seller Agreement', href: '/about' },
];

const COMPANY_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Privacy Policy', href: '/about' },
  { label: 'Terms of Service', href: '/about' },
];

const SOCIALS = [
  { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: FaFacebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: FaWhatsapp, href: 'https://wa.me/', label: 'WhatsApp' },
  { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
];

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-[family-name:var(--font-heading)] font-bold text-[11px] uppercase tracking-[0.18em] text-[#C8963A] mb-5">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="font-[family-name:var(--font-body)] font-normal text-[14px] text-white/50 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0D0B08] border-t border-[#C8963A]/20 relative">
      {/* Subtle top gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#C8963A]/60 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-8 pt-16 md:pt-20 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center mb-5">
              <span className="font-[family-name:var(--font-display)] font-semibold text-[22px] text-[#FDFAF6]">
                Retail
              </span>
              <span className="font-[family-name:var(--font-display)] font-semibold text-[22px] text-[#C8963A]">
                Puzzle
              </span>
            </Link>
            <p className="font-[family-name:var(--font-body)] font-normal text-[14px] text-white/50 leading-relaxed mb-3">
              Pakistan&apos;s premium marketplace connecting authentic sellers with discerning buyers.
            </p>
            <p className="font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-[0.15em] text-white/30 mb-5">
              Every Piece. Premium.
            </p>
            <div className="flex items-center gap-4 mb-6">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#C8963A] hover:border-[#C8963A]/40 transition-all duration-200"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Shop" links={SHOP_LINKS} />
          <FooterColumn title="Sellers" links={SELLER_LINKS} />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
        </div>

        {/* Payment Methods */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          {['JazzCash', 'EasyPaisa', 'Cash on Delivery', 'Bank Transfer'].map((method) => (
            <span
              key={method}
              className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 font-[family-name:var(--font-heading)] font-medium text-[10px] uppercase tracking-[0.1em] text-white/40"
            >
              {method}
            </span>
          ))}
        </div>

        {/* Legal Bar */}
        <div className="pt-6 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-[family-name:var(--font-body)] font-normal text-[13px] text-white/35">
            © 2026 Retail Puzzle. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[13px] text-white/35">
            Made with ❤️ in Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
