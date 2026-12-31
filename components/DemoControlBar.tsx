'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Info,
  Link2,
  Palette,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { AGENCY_INFO, type Language } from '@/lib/agency-data';
import {
  buildShareableDemoUrl,
  type BrandProfile,
  type NicheMode,
  type ThemeKey,
} from '@/lib/brand-personalizer';
import { THEME_OPTIONS } from '@/lib/demo-presets';

interface DemoControlBarProps {
  brand: BrandProfile;
  lang: Language;
  onUpdateIdentity: (agencyName: string, city: string) => void;
  onModeChange: (mode: NicheMode) => void;
  onThemeChange: (theme: ThemeKey) => void;
  onOpenAdmin: () => void;
}

export default function DemoControlBar({
  brand,
  lang,
  onUpdateIdentity,
  onModeChange,
  onThemeChange,
  onOpenAdmin,
}: DemoControlBarProps) {
  const [expanded, setExpanded] = useState(false);
  const [hideBarInLink, setHideBarInLink] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const infoDialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    // Expand by default on desktop viewports so sales reps see controls immediately
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      setExpanded(true);
    }
  }, []);

  useEffect(() => {
    const dialog = infoDialogRef.current;
    if (!dialog) return;
    if (infoOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [infoOpen]);

  // Safari fallback for <dialog closedby="any"> light dismiss (Modern Web Guidance)
  useEffect(() => {
    const dialog = infoDialogRef.current;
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

  if (!brand.showControlBar) return null;

  const handleCopySmsLink = async () => {
    const originPath =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://bistar.digital/travel-booking-portal/';
    const url = buildShareableDemoUrl(originPath, brand, hideBarInLink);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const modes: { id: NicheMode; bn: string; en: string }[] = [
    { id: 'flights', bn: 'ফ্লাইট ও ওয়ার্ক', en: 'Flights & Work' },
    { id: 'hajj', bn: 'হজ ও ওমরাহ', en: 'Hajj & Umrah' },
    { id: 'holiday', bn: 'হলিডে ও ভিসা', en: 'Holiday & Visa' },
  ];

  return (
    <>
      <aside
        aria-label={lang === 'bn' ? 'ডেমো কাস্টমাইজার বার' : 'Demo customizer bar'}
        className="no-print fixed bottom-3 left-3 right-3 sm:left-4 sm:right-auto z-40 max-w-[1160px]"
      >
        {!expanded ? (
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--charcoal)]/95 text-white border border-white/20 shadow-elevated backdrop-blur-xl text-xs font-bold hover:brightness-110 transition-all cursor-pointer"
            >
              <Palette className="w-4 h-4 text-[var(--orange-light)]" />
              <span>
                {lang === 'bn' ? 'ডেমো কাস্টমাইজ করুন' : 'Customize Demo'}
              </span>
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="rounded-2xl bg-[var(--charcoal)]/96 text-white border border-white/20 shadow-elevated backdrop-blur-xl p-3 sm:p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Brand Name & City Live Inputs */}
              <div className="flex items-center gap-2 flex-1 min-w-[240px]">
                <input
                  type="text"
                  value={brand.agencyNameEn}
                  onChange={(e) =>
                    onUpdateIdentity(e.target.value, brand.cityEn)
                  }
                  aria-label="Custom agency name"
                  placeholder="Agency Name"
                  className="w-full max-w-[185px] px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-semibold text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-[var(--orange-light)]"
                />
                <input
                  type="text"
                  value={brand.cityEn}
                  onChange={(e) =>
                    onUpdateIdentity(brand.agencyNameEn, e.target.value)
                  }
                  aria-label="Custom city"
                  placeholder="City"
                  className="w-24 px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-semibold text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-[var(--orange-light)]"
                />
              </div>

              {/* 3 Niche Modes */}
              <div className="flex items-center gap-1 p-0.5 rounded-full bg-white/10 border border-white/15">
                {modes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onModeChange(m.id)}
                    aria-pressed={brand.mode === m.id}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                      brand.mode === m.id
                        ? 'bg-gradient-sunset text-white shadow-soft'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {m[lang]}
                  </button>
                ))}
              </div>

              {/* 4 Theme Swatches */}
              <div className="flex items-center gap-1.5" role="group" aria-label="Color theme">
                {THEME_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    title={opt.label[lang]}
                    aria-label={opt.label.en}
                    aria-pressed={brand.theme === opt.key}
                    onClick={() => onThemeChange(opt.key)}
                    className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                      brand.theme === opt.key
                        ? 'border-white scale-110'
                        : 'border-white/30 hover:scale-105'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${opt.primaryHex} 55%, ${opt.accentHex} 55%)`,
                    }}
                  />
                ))}
              </div>

              {/* Collapse Toggle */}
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Minimize demo bar"
                className="ml-auto w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer shrink-0"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Utility Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-[11px]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 hover:bg-white/20 font-bold text-white cursor-pointer whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-3 h-3 text-[var(--orange-light)]" />
                  <span>{lang === 'bn' ? 'B2B মার্কআপ' : 'B2B Markup'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setInfoOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 hover:bg-white/20 font-bold text-white cursor-pointer whitespace-nowrap"
                >
                  <Info className="w-3 h-3 text-cyan-300" />
                  <span>
                    {lang === 'bn' ? 'পোর্টাল ফিচার' : 'Portal Info'}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label className="inline-flex items-center gap-1.5 text-white/80 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hideBarInLink}
                    onChange={(e) => setHideBarInLink(e.target.checked)}
                    className="rounded accent-[var(--orange)]"
                  />
                  <span>{lang === 'bn' ? 'বার লুকান (?bar=0)' : 'Clean (?bar=0)'}</span>
                </label>

                <button
                  type="button"
                  onClick={handleCopySmsLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-sunset text-white font-bold shadow-gold hover:brightness-105 cursor-pointer whitespace-nowrap"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'SMS লিংক কপি হয়েছে!' : 'SMS Link Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'bn' ? 'কাস্টম SMS লিংক কপি' : 'Copy SMS Link'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Portal Info / What You Get Modal */}
      <dialog
        ref={infoDialogRef}
        onClose={() => setInfoOpen(false)}
        aria-labelledby="portal-info-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl border border-[var(--border-warm)] bg-white text-[var(--foreground)] p-0 overflow-hidden shadow-elevated"
      >
        <div className="bg-gradient-teal text-white px-6 py-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--orange-light)]">
              bistar.digital
            </p>
            <h2 id="portal-info-title" className="font-display text-lg font-extrabold">
              {lang === 'bn'
                ? 'এই পোর্টালে আপনি যা যা পাবেন'
                : 'What You Get With Your Portal'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setInfoOpen(false)}
            aria-label="Close portal info"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <ul className="space-y-2.5 text-sm">
            {[
              {
                bn: 'আপনার এজেন্সির নাম, লোগো, ডোমেইন ও কালার থিমে সম্পূর্ণ কাস্টম সেটআপ।',
                en: 'Custom branding with your agency name, logo, domain, and colors.',
              },
              {
                bn: 'বাংলা ও ইংরেজি দ্বিভাষিক (Bilingual) মোবাইল-ফার্স্ট দ্রুতগতির ওয়েবসাইট।',
                en: 'Bilingual Bangla & English, mobile-first high-speed interface.',
              },
              {
                bn: 'লাইভ ফ্লাইট/হোটেল/প্যাকেজ সার্চ, ভিসা ডিরেক্টরি ও PNR ট্র্যাকিং ফ্লো।',
                en: 'Flight/hotel/package booking flows, visa directory, and PNR tracking.',
              },
              {
                bn: 'ব্র্যান্ডেড ই-টিকিট ভাউচার প্রিভিউ এবং B2B/অ্যাডমিন মার্কআপ সাপোর্ট।',
                en: 'Branded e-ticket vouchers and B2B agent markup controls.',
              },
              {
                bn: 'SEO অপ্টিমাইজড, SSL সিকিউরড ও ফ্রি/কম খরচে ক্লাউড হোস্টিং রেডি।',
                en: 'SEO-ready, SSL-secured, and ready for scalable cloud hosting.',
              },
            ].map((item) => (
              <li key={item.en} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                <span>{item[lang]}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-[var(--border-warm)] flex flex-wrap items-center justify-between gap-3">
            <a
              href={AGENCY_INFO.showcaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-sunset shadow-gold hover:brightness-105"
            >
              <span>
                {lang === 'bn'
                  ? 'bistar.digital-এ যোগাযোগ করুন'
                  : 'Order at bistar.digital'}
              </span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setInfoOpen(false)}
              className="px-4 py-2 rounded-full text-xs font-bold text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
            >
              {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
