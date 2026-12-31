'use client';

import React from 'react';
import {
  BadgeCheck,
  Clock,
  Headphones,
  Home,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { AGENCY_PROMISES, type Language } from '@/lib/agency-data';
import type { BrandProfile } from '@/lib/brand-personalizer';

interface FacilitiesSectionProps {
  brand: BrandProfile;
  lang: Language;
}

export default function FacilitiesSection({ brand, lang }: FacilitiesSectionProps) {
  const brandName = lang === 'bn' ? brand.agencyNameBn : brand.agencyNameEn;
  const iconMap = {
    shield: ShieldCheck,
    home: Home,
    badge: BadgeCheck,
    zap: Zap,
    clock: Clock,
    headphones: Headphones,
  };

  return (
    <section
      id="facilities"
      className="relative py-20 lg:py-28 bg-gradient-teal text-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 pattern-dots opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[var(--orange)]/15 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3 scroll-reveal">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange-light)]">
            — {lang === 'bn' ? 'আমাদের প্রতিশ্রুতি' : 'Our Promise'} —
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white [text-wrap:balance]">
            {lang === 'bn'
              ? `${brandName}-এর সেবার প্রতিশ্রুতি`
              : `The ${brandName} Promise`}
          </h2>
          <p className="text-base text-white/80 leading-relaxed">
            {lang === 'bn'
              ? 'বিশ্বস্ত ডকুমেন্টেশন, স্বচ্ছ ভাড়া ও নিরবচ্ছিন্ন সাপোর্টের মাধ্যমে প্রতিটি যাত্রাকে নিরাপদ ও সহজ করা আমাদের লক্ষ্য।'
              : 'Built around transparent documentation, flexible ticketing, and end-to-end traveler care.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {AGENCY_PROMISES.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.number}
                className="scroll-reveal relative rounded-3xl bg-white/10 backdrop-blur-md border border-white/18 p-7 hover:bg-white/15 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-sunset text-white flex items-center justify-center shadow-gold shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-3xl font-bold text-white/25 select-none">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                  {item.title[lang]}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {item.description[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
