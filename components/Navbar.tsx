'use client';

import React, { useEffect, useState } from 'react';
import { Menu, SlidersHorizontal, X } from 'lucide-react';
import type { Language } from '@/lib/agency-data';
import type { BrandProfile } from '@/lib/brand-personalizer';
import BrandLogo from './BrandLogo';

interface NavbarProps {
  brand: BrandProfile;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onBookClick: () => void;
  onOpenAdmin: () => void;
}

export default function Navbar({
  brand,
  lang,
  onLanguageChange,
  onBookClick,
  onOpenAdmin,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const brandName = lang === 'bn' ? brand.agencyNameBn : brand.agencyNameEn;

  const navItems = [
    { href: '#search', label: lang === 'bn' ? 'সার্চ' : 'Search' },
    { href: '#services', label: lang === 'bn' ? 'সেবাসমূহ' : 'Services' },
    {
      href: '#packages',
      label:
        brand.mode === 'hajj'
          ? lang === 'bn'
            ? 'হজ ও ওমরাহ'
            : 'Packages'
          : brand.mode === 'holiday'
            ? lang === 'bn'
              ? 'ট্যুর প্যাকেজ'
              : 'Holidays'
            : lang === 'bn'
              ? 'প্যাকেজ'
              : 'Packages',
    },
    { href: '#visa', label: lang === 'bn' ? 'ভিসা ও গাইড' : 'Visa' },
    { href: '#track', label: lang === 'bn' ? 'ট্র্যাকিং' : 'Track' },
    { href: '#contact', label: lang === 'bn' ? 'যোগাযোগ' : 'Contact' },
  ];

  return (
    <header
      className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileMenuOpen
          ? 'bg-white/95 backdrop-blur-xl border-b border-[var(--border-warm)] shadow-soft'
          : 'bg-gradient-to-b from-black/65 via-black/30 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 lg:h-[84px] flex items-center justify-between gap-3">
        {/* Left: Dynamic SVG Monogram + Agency Name */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--orange)]"
        >
          <BrandLogo monogram={brand.monogram} size="md" />
          <div className="min-w-0">
            <span
              className={`block font-display font-bold tracking-tight text-sm sm:text-base whitespace-nowrap truncate max-w-[145px] sm:max-w-[220px] transition-colors duration-300 ${
                scrolled || mobileMenuOpen ? 'text-[var(--foreground)]' : 'text-white'
              }`}
            >
              {brandName}
            </span>
            <span
              className={`hidden sm:block text-[10px] font-semibold uppercase tracking-wider truncate ${
                scrolled || mobileMenuOpen
                  ? 'text-[var(--teal)]'
                  : 'text-white/75'
              }`}
            >
              {lang === 'bn' ? `${brand.cityBn} · লাইভ ডেমো` : `${brand.cityEn} · Live Demo`}
            </span>
          </div>
        </a>

        {/* Center: Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-semibold"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-300 hover:text-[var(--orange)] ${
                scrolled ? 'text-[var(--foreground)]/85' : 'text-white/95'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: B2B Preview + Language Toggle + CTA + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ${
              scrolled || mobileMenuOpen
                ? 'bg-[var(--secondary-cream)] border-[var(--border-warm)] text-[var(--teal-dark)] hover:border-[var(--teal)]'
                : 'bg-white/12 border-white/25 text-white backdrop-blur-md hover:bg-white/20'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--orange-light)]" />
            <span>{lang === 'bn' ? 'B2B প্যানেল' : 'B2B / Admin'}</span>
          </button>

          <div
            role="group"
            aria-label="Select website language"
            className={`inline-flex items-center p-0.5 rounded-full border transition-colors ${
              scrolled || mobileMenuOpen
                ? 'bg-[var(--secondary-cream)] border-[var(--border-warm)]'
                : 'bg-white/15 backdrop-blur-md border-white/25'
            }`}
          >
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              aria-pressed={lang === 'bn'}
              className={`px-2.5 sm:px-3 py-1 text-xs font-semibold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                lang === 'bn'
                  ? 'bg-gradient-teal text-white shadow-soft'
                  : scrolled || mobileMenuOpen
                    ? 'text-[var(--foreground)]/75 hover:text-[var(--foreground)]'
                    : 'text-white/85 hover:text-white'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 sm:px-3 py-1 text-xs font-semibold rounded-full transition-all whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-gradient-teal text-white shadow-soft'
                  : scrolled || mobileMenuOpen
                    ? 'text-[var(--foreground)]/75 hover:text-[var(--foreground)]'
                    : 'text-white/85 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white bg-gradient-sunset rounded-full shadow-gold hover:brightness-105 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--orange)]"
          >
            {lang === 'bn' ? 'বুকিং করুন' : 'Book Now'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors shrink-0 cursor-pointer ${
              scrolled || mobileMenuOpen
                ? 'border-[var(--border-warm)] text-[var(--foreground)] hover:bg-[var(--secondary-cream)]'
                : 'border-white/30 text-white bg-white/10 backdrop-blur-md hover:bg-white/20'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[var(--border-warm)] bg-white px-4 pt-3 pb-5 space-y-1 shadow-elevated"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--secondary-cream)] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAdmin();
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[var(--teal-dark)] hover:bg-[var(--secondary-cream)] transition-colors cursor-pointer"
          >
            {lang === 'bn' ? 'B2B মার্কআপ প্যানেল' : 'B2B / Admin Markup Preview'}
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full py-3 text-sm font-bold text-white bg-gradient-sunset rounded-full shadow-gold cursor-pointer"
            >
              {lang === 'bn' ? 'অনলাইন বুকিং করুন' : 'Book Ticket / Visa'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
