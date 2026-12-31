'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Plane,
  Search,
} from 'lucide-react';
import { AGENCY_INFO, type Language } from '@/lib/agency-data';
import type { BrandProfile } from '@/lib/brand-personalizer';
import BrandLogo from './BrandLogo';

interface FooterSectionProps {
  brand: BrandProfile;
  lang: Language;
  onBookClick: () => void;
  onTrackClick: () => void;
}

export default function FooterSection({
  brand,
  lang,
  onBookClick,
  onTrackClick,
}: FooterSectionProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const brandName = lang === 'bn' ? brand.agencyNameBn : brand.agencyNameEn;
  const cityName = lang === 'bn' ? brand.cityBn : brand.cityEn;

  return (
    <>
      {/* Pre-Footer White-Label Sales CTA Banner */}
      <div className="no-print bg-charcoal pt-12 px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-6xl mx-auto rounded-[2rem] bg-gradient-brand p-8 sm:p-12 lg:p-14 overflow-hidden shadow-elevated">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 pattern-dots opacity-40"
          />
          <Plane
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -bottom-6 w-48 h-48 text-white/10 -rotate-12"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-white/85">
                {lang === 'bn'
                  ? 'এটি একটি লাইভ হোয়াইট-লেবেল ডেমো'
                  : 'Interactive White-Label Demo'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight [text-wrap:balance]">
                {lang === 'bn'
                  ? 'আপনার এজেন্সির নাম ও লোগো দিয়ে এমন পোর্টাল চান?'
                  : 'Want This Portal Under Your Own Agency Brand?'}
              </h2>
              <p className="text-sm sm:text-base text-white/85 max-w-xl">
                {lang === 'bn'
                  ? 'ফ্লাইট সার্চ, ব্র্যান্ডেড ভাউচার, B2B মার্কআপ, হজ-ওমরাহ বা হলিডে প্যাকেজসহ আপনার ডোমেইনে দ্রুত লাইভ করুন।'
                  : 'Launch on your own domain with live booking inquiry flows, branded e-ticket vouchers, bilingual UX, and B2B controls.'}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <a
                href={AGENCY_INFO.showcaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[var(--teal-dark)] text-sm font-bold shadow-elevated hover:bg-[var(--secondary-cream)] transition-colors w-full sm:w-auto lg:min-w-[240px]"
              >
                <span>
                  {lang === 'bn'
                    ? 'bistar.digital-এ যোগাযোগ'
                    : 'Get This Portal'}
                </span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onTrackClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white text-sm font-bold hover:bg-white/25 transition-colors cursor-pointer w-full sm:w-auto lg:min-w-[240px]"
              >
                <Search className="w-4 h-4" />
                <span>
                  {lang === 'bn' ? 'বুকিং ট্র্যাক করুন' : 'Track Reference ID'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <footer className="no-print bg-charcoal text-white/75 pt-16 pb-28 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <BrandLogo monogram={brand.monogram} size="lg" />
                <div className="min-w-0">
                  <div className="font-display font-bold text-base text-white truncate">
                    {brandName}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--orange-light)]">
                    {brand.demoLicense}
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                {AGENCY_INFO.tagline[lang]}
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                {lang === 'bn' ? 'দ্রুত লিংক' : 'Quick Links'}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { href: '#search', bn: 'লাইভ সার্চ ইঞ্জিন', en: 'Live Search Engine' },
                  { href: '#services', bn: 'সেবাসমূহ', en: 'Services' },
                  { href: '#packages', bn: 'প্যাকেজ ও পজিশন', en: 'Packages & Offers' },
                  { href: '#visa', bn: 'ভিসা ও ফি', en: 'Visa & Fees' },
                  { href: '#malaysia-2026', bn: 'ডকুমেন্ট চেকলিস্ট', en: 'Prep Checklist' },
                  { href: '#track', bn: 'PNR ট্র্যাকিং', en: 'PNR Tracker' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[var(--orange-light)] transition-colors"
                    >
                      {link[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                {lang === 'bn' ? 'সেবাসমূহ' : 'Portal Modules'}
              </h3>
              <ul className="space-y-2.5 text-sm text-white/70">
                <li>{lang === 'bn' ? 'ফ্লাইট সার্চ ও তারিখ পরিবর্তন' : 'Flight Search & Reissue'}</li>
                <li>{lang === 'bn' ? 'ব্র্যান্ডেড ই-টিকিট ভাউচার' : 'Branded e-Ticket Vouchers'}</li>
                <li>{lang === 'bn' ? 'B2B মার্কআপ সিমুলেটর' : 'B2B Markup Simulator'}</li>
                <li>{lang === 'bn' ? 'হজ ও ওমরাহ প্যাকেজ' : 'Hajj & Umrah Packages'}</li>
                <li>{lang === 'bn' ? 'হোটেল ও হলিডে ট্যুর' : 'Hotel & Holiday Tours'}</li>
                <li>{lang === 'bn' ? 'ভিসা ফি ও চেকলিস্ট' : 'Visa Fees & Checklists'}</li>
              </ul>
              <button
                type="button"
                onClick={onBookClick}
                className="text-xs font-bold text-[var(--orange-light)] hover:underline underline-offset-4 cursor-pointer"
              >
                {lang === 'bn' ? 'ডেমো বুকিং করুন →' : 'Open booking desk →'}
              </button>
            </div>

            {/* Column 4: Demo Contact Info */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                {lang === 'bn' ? 'ডেমো যোগাযোগ' : 'Demo Contact'}
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[var(--orange-light)] mt-0.5 shrink-0" />
                  <span className="font-mono text-white/90">
                    {brand.demoPhone}{' '}
                    <span className="text-xs text-white/55">(Demo)</span>
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[var(--orange-light)] mt-0.5 shrink-0" />
                  <span className="text-white/90 break-all">
                    {brand.demoEmail}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[var(--orange-light)] mt-0.5 shrink-0" />
                  <div className="space-y-1 text-white/80 leading-snug">
                    <p>
                      {lang === 'bn'
                        ? `হাউস ১২, রোড ০৪, ডেমো কমার্শিয়াল জোন, ${cityName}`
                        : `House 12, Road 04, Demo Commercial Zone, ${cityName}`}
                    </p>
                    <p className="text-xs text-white/60">
                      {AGENCY_INFO.officeHours[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright & bistar.digital Showcase Bar */}
          <div className="pt-8 pb-4 md:pr-16 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p className="text-center md:text-left">
              © {new Date().getFullYear()} {brand.agencyNameEn}.{' '}
              {lang === 'bn'
                ? 'সকল যোগাযোগের তথ্য, ভাড়া ও ভাউচার ডেমো প্রদর্শনের জন্য।'
                : 'All contact details, fares, and vouchers shown are for demo purposes.'}
            </p>

            <a
              href={AGENCY_INFO.showcaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/20 text-white font-semibold transition-colors whitespace-nowrap"
            >
              <span>Built by</span>
              <span className="text-[var(--orange-light)]">
                {AGENCY_INFO.showcaseName}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'bn' ? 'উপরে ফিরে যান' : 'Scroll to top'}
          className="no-print fixed bottom-20 lg:bottom-6 right-5 z-40 w-11 h-11 rounded-full bg-gradient-sunset text-white shadow-gold hover:brightness-110 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </>
  );
}
