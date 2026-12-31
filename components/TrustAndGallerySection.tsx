'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { CreditCard, Maximize2, Quote, ShieldCheck, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  PARTNER_AIRLINES,
  PAYMENT_METHODS_DEMO,
  TESTIMONIALS,
  TRUST_CREDENTIALS_DEMO,
  type GalleryItem,
  type Language,
} from '@/lib/agency-data';
import { filterGalleryItems } from '@/lib/travel-logic';

interface TrustAndGallerySectionProps {
  lang: Language;
}

export default function TrustAndGallerySection({
  lang,
}: TrustAndGallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | GalleryItem['category']
  >('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const visibleItems = filterGalleryItems(GALLERY_ITEMS, selectedCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  // Safari fallback for <dialog closedby="any"> light dismiss (Modern Web Guidance)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const onClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };

    dialog.addEventListener('click', onClick);
    return () => dialog.removeEventListener('click', onClick);
  }, []);

  const filters: {
    id: 'all' | GalleryItem['category'];
    bn: string;
    en: string;
  }[] = [
    { id: 'all', bn: `সব (${GALLERY_ITEMS.length})`, en: `All (${GALLERY_ITEMS.length})` },
    { id: 'ticketing', bn: 'এয়ার টিকেট', en: 'Ticketing' },
    { id: 'work-visa', bn: 'ওয়ার্ক ভিসা', en: 'Work Permits' },
    { id: 'malaysia-guide', bn: 'মালয়েশিয়া গাইড', en: 'Malaysia Guide' },
    { id: 'holiday', bn: 'হলিডে ট্যুর', en: 'Holidays' },
  ];

  return (
    <>
      {/* 1. Testimonials */}
      <section id="testimonials" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3 scroll-reveal">
            <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
              — {lang === 'bn' ? 'ক্লায়েন্ট মতামত (ডেমো)' : 'Demo Testimonials'} —
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)]">
              {lang === 'bn' ? (
                <>
                  আমাদের গ্রাহকদের{' '}
                  <span className="text-gradient-brand">অভিজ্ঞতা</span>
                </>
              ) : (
                <>
                  What Our{' '}
                  <span className="text-gradient-brand">Travelers Say</span>
                </>
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="scroll-reveal rounded-3xl bg-white border border-[var(--border-warm)] p-7 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <Quote
                    className={`w-8 h-8 ${
                      item.accentColor === 'orange'
                        ? 'text-[var(--orange)]/45'
                        : 'text-[var(--teal)]/45'
                    }`}
                  />
                  <blockquote className="text-sm sm:text-base text-[var(--foreground)]/90 leading-relaxed">
                    “{item.quote[lang]}”
                  </blockquote>
                </div>

                <figcaption className="flex items-center gap-3.5 pt-4 border-t border-[var(--border-warm)]/60">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-display font-bold text-base shrink-0 ${
                      item.accentColor === 'orange'
                        ? 'bg-gradient-sunset'
                        : 'bg-gradient-teal'
                    }`}
                  >
                    {item.initial}
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-[var(--foreground)] truncate">
                      {item.name[lang]}
                    </div>
                    <div className="text-xs text-[var(--muted-foreground)] truncate">
                      {item.location[lang]} · {item.service[lang]}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Partner Airlines + Trust Badges + Local Payment Strip */}
      <section
        aria-label={
          lang === 'bn'
            ? 'পার্টনার এয়ারলাইন্স ও পেমেন্ট নেটওয়ার্ক'
            : 'Partner airlines, credentials and payment network'
        }
        className="py-12 lg:py-16 bg-gradient-dark text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-center">
          <div className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-bold tracking-wider uppercase text-[var(--orange-light)]">
                {lang === 'bn'
                  ? 'এয়ারলাইন্স ও ভ্রমণ নেটওয়ার্ক'
                  : 'Global Airline Coverage'}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                {lang === 'bn'
                  ? '১৪টিরও বেশি আন্তর্জাতিক ও অভ্যন্তরীণ এয়ারলাইন্সের টিকিট সেবা'
                  : 'Ticketing & Date Changes Across 14+ Major Airlines'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {PARTNER_AIRLINES.map((airline) => (
                <span
                  key={airline}
                  className="px-4 py-2 rounded-full bg-white text-[var(--foreground)] text-xs sm:text-sm font-semibold shadow-soft"
                >
                  {airline}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-white/12 text-left">
            {/* Credentials Demo */}
            <div className="rounded-2xl bg-white/8 border border-white/14 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--orange-light)]">
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'অনুমোদন ও মেম্বারশিপ ব্যাজ (ডেমো)'
                    : 'Accreditation & Trust Badges (Demo)'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {TRUST_CREDENTIALS_DEMO.map((cred) => (
                  <div
                    key={cred.id}
                    className="rounded-xl bg-white/10 px-3 py-2.5"
                  >
                    <div className="font-display font-bold text-xs sm:text-sm text-white">
                      {cred.label}
                    </div>
                    <div className="text-[11px] text-white/65">
                      {cred.note[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bangladesh Payment Strip Demo */}
            <div className="rounded-2xl bg-white/8 border border-white/14 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--orange-light)]">
                <CreditCard className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'স্থানীয় ও আন্তর্জাতিক পেমেন্ট সাপোর্ট (ডেমো)'
                    : 'Supported Payment Methods Preview (Demo)'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PAYMENT_METHODS_DEMO.map((pm) => (
                  <span
                    key={pm.id}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white text-[var(--foreground)] text-xs font-extrabold shadow-soft"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: pm.accent }}
                      aria-hidden="true"
                    />
                    {pm.label}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-white/60">
                {lang === 'bn'
                  ? '* লাইভ পেমেন্ট গেটওয়ে (SSLCommerz / bKash / Nagad) প্রোডাকশন সেটআপে সংযুক্ত করা যাবে।'
                  : '* Live payment gateways (bKash, Nagad, SSLCommerz) connect during production launch.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Gallery */}
      <section
        id="gallery"
        className="py-20 lg:py-28 bg-secondary-cream border-b border-[var(--border-warm)]/60"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 scroll-reveal">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
                — {lang === 'bn' ? 'আমাদের গ্যালারি' : 'Showcase Gallery'} —
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)]">
                {lang === 'bn' ? (
                  <>
                    গন্তব্য, গাইড ও{' '}
                    <span className="text-gradient-brand">ভ্রমণ ঝলক</span>
                  </>
                ) : (
                  <>
                    Destinations, Guides &amp;{' '}
                    <span className="text-gradient-brand">Travel Highlights</span>
                  </>
                )}
              </h2>
            </div>

            <div
              role="group"
              aria-label={lang === 'bn' ? 'গ্যালারি ফিল্টার' : 'Filter gallery'}
              className="flex flex-wrap items-center gap-2"
            >
              {filters.map((f) => {
                const active = selectedCategory === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSelectedCategory(f.id)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-gradient-teal text-white shadow-teal'
                        : 'bg-white border border-[var(--border-warm)] text-[var(--foreground)] hover:border-[var(--teal)]'
                    }`}
                  >
                    {f[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="group rounded-3xl bg-white border border-[var(--border-warm)] overflow-hidden shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--charcoal)]">
                  <Image
                    src={item.src}
                    alt={item.title.en}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-sm sm:text-base font-bold text-[var(--foreground)]">
                      {item.title[lang]}
                    </h3>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {item.subtitle[lang]}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      aria-label={`View full image: ${item.title.en}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--teal-dark)] hover:text-[var(--orange)] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'বড় করে দেখুন' : 'Inspect Full View'}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Native Lightbox Dialog with Declarative Light Dismiss */}
        <dialog
          ref={dialogRef}
          onClose={() => setActiveItem(null)}
          aria-label={activeItem ? activeItem.title.en : 'Gallery preview'}
          {...({ closedby: 'any' } as Record<string, string>)}
          className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-3xl border border-white/15 bg-[var(--charcoal)] text-white p-0 overflow-hidden shadow-elevated"
        >
          {activeItem && (
            <div className="flex flex-col max-h-[90vh]">
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-base font-bold truncate">
                    {activeItem.title[lang]}
                  </h3>
                  <p className="text-xs text-white/65 truncate">
                    {activeItem.subtitle[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  aria-label="Close lightbox"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'বন্ধ করুন' : 'Close'}</span>
                </button>
              </div>
              <div className="p-4 overflow-auto flex items-center justify-center">
                <Image
                  src={activeItem.src}
                  alt={activeItem.title.en}
                  width={activeItem.width}
                  height={activeItem.height}
                  className="max-h-[75vh] w-auto h-auto object-contain rounded-2xl"
                />
              </div>
            </div>
          )}
        </dialog>
      </section>
    </>
  );
}
