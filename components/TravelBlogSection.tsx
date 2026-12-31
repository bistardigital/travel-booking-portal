'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Calendar, X } from 'lucide-react';
import {
  TRAVEL_GUIDES,
  type Language,
  type TravelGuide,
} from '@/lib/agency-data';

interface TravelBlogSectionProps {
  lang: Language;
}

export default function TravelBlogSection({ lang }: TravelBlogSectionProps) {
  const [activeGuide, setActiveGuide] = useState<TravelGuide | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeGuide) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeGuide]);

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

  return (
    <section
      id="blog"
      className="py-20 lg:py-28 bg-secondary-cream border-y border-[var(--border-warm)]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3 scroll-reveal">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
            — {lang === 'bn' ? 'ট্রাভেল ব্লগ ও গাইড' : 'Travel Guides'} —
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)]">
            {lang === 'bn' ? (
              <>
                প্রয়োজনীয়{' '}
                <span className="text-gradient-brand">ভিসা ও ভ্রমণ পরামর্শ</span>
              </>
            ) : (
              <>
                Essential{' '}
                <span className="text-gradient-brand">Travel &amp; Visa Guides</span>
              </>
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TRAVEL_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="scroll-reveal group rounded-3xl bg-white border border-[var(--border-warm)] overflow-hidden shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--charcoal)]">
                  <Image
                    src={guide.imageSrc}
                    alt={guide.title.en}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[var(--teal-dark)] text-xs font-bold shadow-soft">
                    {guide.category[lang]}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[var(--orange)]" />
                      {guide.date[lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime[lang]}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[var(--foreground)] leading-snug group-hover:text-[var(--teal)] transition-colors">
                    {guide.title[lang]}
                  </h3>

                  <p className="text-sm text-[var(--muted-foreground)] leading-relaxed line-clamp-2">
                    {guide.excerpt[lang]}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--teal-dark)] hover:text-[var(--orange)] transition-colors cursor-pointer"
                >
                  <span>{lang === 'bn' ? 'আরও পড়ুন' : 'Read Guide'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Guide Reader Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveGuide(null)}
        aria-label={activeGuide ? activeGuide.title.en : 'Travel guide'}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl border border-[var(--border-warm)] bg-white text-[var(--foreground)] p-0 overflow-hidden shadow-elevated"
      >
        {activeGuide && (
          <div className="flex flex-col max-h-[88vh]">
            <div className="relative h-52 w-full bg-[var(--charcoal)] shrink-0">
              <Image
                src={activeGuide.imageSrc}
                alt={activeGuide.title.en}
                fill
                sizes="672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-4 left-6 px-3 py-1 rounded-full bg-[var(--orange)] text-white text-xs font-bold">
                {activeGuide.category[lang]}
              </span>
            </div>

            <div className="p-6 sm:p-8 overflow-auto space-y-4">
              <div className="text-xs text-[var(--muted-foreground)]">
                {activeGuide.date[lang]} · {activeGuide.readTime[lang]}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--foreground)] leading-snug">
                {activeGuide.title[lang]}
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[var(--foreground)]/85 leading-relaxed">
                {activeGuide.body.map((para, idx) => (
                  <p key={idx}>{para[lang]}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-[var(--border-warm)] flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveGuide(null)}
                  className="px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-teal cursor-pointer"
                >
                  {lang === 'bn' ? 'বন্ধ করুন' : 'Close Guide'}
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
