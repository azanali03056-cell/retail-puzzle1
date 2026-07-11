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
  { label: 'View All', href: '/categories' },
];

const SELLER_LINKS = [
  { label: 'Start Selling', href: '/seller/signup' },
  { label: 'Seller Dashboard', href: '/dashboard' },
  { label: 'Seller Agreement', href: '/legal/seller-agreement' },
  { label: 'Seller FAQ', href: '/faq' },
];

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Privacy Policy', href: '/legal/privacy' },
  { label: 'Terms of Service', href: '/legal/terms' },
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
      <h3 className="font-[family-name:var(--font-heading)] font-bold text-[11px] uppercase tracking-[0.15em] text-white/90 mb-5">
        {title}
      </h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="font-[family-name:var(--font-heading)] font-normal text-[12px] uppercase tracking-[0.08em] text-white/55 hover:text-[#C8963A] transition-colors duration-200"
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
    <footer className="bg-[#0D0B08] border-t border-[#C8963A]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-8 pt-16 pb-8">
        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center mb-4">
              <span className="font-[family-name:var(--font-display)] font-semibold text-[20px] text-[#FDFAF6]">
                Retail
              </span>
              <span className="font-[family-name:var(--font-display)] font-semibold text-[20px] text-[#C8963A]">
                Puzzle
              </span>
            </Link>
            <p className="font-[family-name:var(--font-body)] font-normal text-[14px] text-white/55 leading-relaxed mb-6">
              Every Piece. Premium.
            </p>
            <div className="flex items-center gap-4">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-white/55 hover:text-[#C8963A] transition-colors duration-200"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Shop" links={SHOP_LINKS} />
          <FooterColumn title="Sellers" links={SELLER_LINKS} />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
        </div>

        {/* Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-[family-name:var(--font-body)] font-normal text-[12px] text-white/40">
            © 2026 Retail Puzzle. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-heading)] font-medium text-[11px] text-white/40 tracking-[0.05em]">
            JazzCash · EasyPaisa · COD
          </p>
        </div>
      </div>
    </footer>
  );
}
