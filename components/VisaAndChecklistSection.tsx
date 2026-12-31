'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Award,
  Check,
  FolderCheck,
  MessageSquare,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  COUNTRY_VISA_FEES,
  VISA_PROCESS_STEPS,
  type Language,
} from '@/lib/agency-data';
import type { NicheMode } from '@/lib/brand-personalizer';
import type { NichePreset } from '@/lib/demo-presets';
import { calculateChecklistProgress } from '@/lib/travel-logic';

interface VisaAndChecklistSectionProps {
  mode: NicheMode;
  preset: NichePreset;
  lang: Language;
  adminMarkupBDT: number;
  onSelectVisaCountry: (label: string) => void;
}

export default function VisaAndChecklistSection({
  mode,
  preset,
  lang,
  adminMarkupBDT,
  onSelectVisaCountry,
}: VisaAndChecklistSectionProps) {
  const storageKey = `tbp_checklist_v1_${mode}`;
  const checklistItems = preset.checklistItems;

  const [checkedIds, setCheckedIds] = useState<string[]>(() =>
    checklistItems.slice(0, 2).map((item) => item.id)
  );
  const [hydratedKey, setHydratedKey] = useState<string>('');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed.filter((v): v is string => typeof v === 'string'));
          setHydratedKey(storageKey);
          return;
        }
      }
    } catch {
      // Ignore restricted storage
    }
    setCheckedIds(checklistItems.slice(0, 2).map((item) => item.id));
    setHydratedKey(storageKey);
  }, [storageKey, checklistItems]);

  useEffect(() => {
    if (hydratedKey !== storageKey) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds, storageKey, hydratedKey]);

  const progress = calculateChecklistProgress(checklistItems, checkedIds);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const stepIconMap = {
    message: MessageSquare,
    folder: FolderCheck,
    send: Send,
    award: Award,
  };

  return (
    <section
      id="visa"
      className="py-20 lg:py-28 bg-secondary-cream border-y border-[var(--border-warm)]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: 4 Visa Process Steps + 12 Country Visa Fee Cards */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3 scroll-reveal">
            <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
              — {lang === 'bn' ? 'ভিসা সার্ভিস' : 'Visa Services'} —
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--foreground)] [text-wrap:balance]">
              {lang === 'bn' ? (
                <>
                  সহজ ও ঝামেলামুক্ত{' '}
                  <span className="text-gradient-brand">ভিসা প্রসেসিং</span>
                </>
              ) : (
                <>
                  Hassle-Free{' '}
                  <span className="text-gradient-brand">Global Visa Support</span>
                </>
              )}
            </h2>
            <p className="text-base text-[var(--muted-foreground)]">
              {lang === 'bn'
                ? '১২টি জনপ্রিয় গন্তব্যের ভিসা প্রসেসিং সময় এবং আনুমানিক ডেমো সার্ভিস ফি দেখে সরাসরি বুকিং ফর্মে নির্বাচন করুন।'
                : 'Explore indicative processing times and demo starting fees across 12 popular destinations.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VISA_PROCESS_STEPS.map((step) => {
              const Icon = stepIconMap[step.icon];
              return (
                <div
                  key={step.number}
                  className="scroll-reveal relative rounded-2xl bg-white border border-[var(--border-warm)] p-6 shadow-soft overflow-hidden"
                >
                  <span className="absolute top-3 right-4 font-mono text-4xl font-extrabold text-[var(--orange)]/15 select-none">
                    {step.number}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-gradient-teal text-white flex items-center justify-center mb-4 shadow-teal">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--foreground)] mb-1">
                    {step.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                    {step.description[lang]}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COUNTRY_VISA_FEES.map((visa) => (
                <button
                  key={visa.id}
                  type="button"
                  onClick={() =>
                    onSelectVisaCountry(
                      `${visa.country.en} — ${visa.visaType.en}`
                    )
                  }
                  className="group text-left rounded-2xl bg-white border border-[var(--border-warm)] p-5 shadow-soft hover:shadow-elevated hover:border-[var(--teal)] transition-all cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                        {visa.flag}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm sm:text-base text-[var(--foreground)] truncate group-hover:text-[var(--teal)] transition-colors">
                          {visa.country[lang]}
                        </div>
                        <div className="text-xs text-[var(--muted-foreground)] truncate">
                          {visa.visaType[lang]}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-warm)]/60 text-xs">
                    <span className="text-[var(--muted-foreground)]">
                      {visa.processingDays[lang]}
                    </span>
                    <span className="font-mono font-bold text-[var(--teal-dark)] tabular-nums">
                      {lang === 'bn'
                        ? `শুরু ৳${(visa.startingFeeBDT + adminMarkupBDT).toLocaleString()}`
                        : `From ৳${(visa.startingFeeBDT + adminMarkupBDT).toLocaleString()}`}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <p className="text-center text-xs text-[var(--muted-foreground)]">
              {lang === 'bn'
                ? 'দ্রষ্টব্য: প্রদর্শিত ভিসা ফি ও সময়সীমা সম্পূর্ণ ডেমো ও আনুমানিক। যেকোনো কার্ডে ক্লিক করে ডেমো ইনকয়ারি ফর্মে যুক্ত করুন।'
                : 'Disclaimer: Listed visa fees and timelines are illustrative demo estimates. Click any card to prefill the demo inquiry form.'}
            </p>
          </div>
        </div>

        {/* Part 2: Niche-Aware Interactive 8-Step Document Checklist */}
        <div
          id="malaysia-2026"
          className="scroll-reveal rounded-3xl bg-white border border-[var(--border-warm)] shadow-elevated p-6 sm:p-8 lg:p-10 space-y-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--border-warm)]/70 pb-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold tracking-wider uppercase text-[var(--orange)]">
                — {preset.checklistBadge[lang]} —
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--foreground)]">
                {preset.checklistTitle[lang]}
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                {preset.checklistSubtitle[lang]}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setCheckedIds(checklistItems.map((item) => item.id))
                }
                className="px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-teal hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
              >
                {lang === 'bn' ? 'সব প্রস্তুত' : 'Mark All Ready'}
              </button>
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[var(--foreground)] bg-[var(--secondary-cream)] hover:bg-[var(--border-warm)]/60 border border-[var(--border-warm)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'রিসেট' : 'Reset'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-2xl bg-[var(--secondary-cream)] border border-[var(--border-warm)]/70 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-sm font-bold text-[var(--foreground)]">
                  <span>
                    {progress.readyForMedical
                      ? lang === 'bn'
                        ? 'সব ৮টি ধাপ সম্পন্ন — আবেদনের জন্য প্রস্তুত!'
                        : 'All 8 Checks Complete — Ready to Proceed!'
                      : lang === 'bn'
                        ? `প্রস্তুতি: ${progress.totalCount} টির মধ্যে ${progress.completedCount} টি সম্পন্ন`
                        : `Readiness: ${progress.completedCount} of ${progress.totalCount} Completed`}
                  </span>
                  <span className="font-mono text-[var(--teal-dark)] tabular-nums">
                    {progress.percentage}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={progress.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Document readiness progress"
                  className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-[var(--border-warm)]/60"
                >
                  <div
                    className={`h-full transition-all duration-300 ${
                      progress.readyForMedical
                        ? 'bg-emerald-600'
                        : 'bg-gradient-teal'
                    }`}
                    style={{ width: `${progress.percentage}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {checklistItems.map((item) => {
                  const isChecked = checkedIds.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      htmlFor={`chk-${item.id}`}
                      className={`rounded-2xl border p-4 cursor-pointer transition-all flex items-start gap-3 ${
                        isChecked
                          ? 'border-[var(--teal)] bg-[var(--teal)]/[0.04]'
                          : 'border-[var(--border-warm)] bg-white hover:border-[var(--teal)]/50'
                      }`}
                    >
                      <input
                        id={`chk-${item.id}`}
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(item.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-gradient-teal border-[var(--teal)] text-white'
                            : 'bg-[var(--secondary-cream)] border-[var(--border-warm)] text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div className="space-y-1">
                        <div className="text-[11px] font-mono text-[var(--orange-dark)] font-semibold">
                          {lang === 'bn'
                            ? `ধাপ ${item.stepNumber}`
                            : `Step ${item.stepNumber}`}
                          {item.criticalPreBmet
                            ? lang === 'bn'
                              ? ' · বাধ্যতামূলক'
                              : ' · Mandatory'
                            : ''}
                        </div>
                        <div className="text-sm font-bold text-[var(--foreground)] leading-snug">
                          {item.title[lang]}
                        </div>
                        <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                          {item.description[lang]}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/60 p-4 space-y-4">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[var(--charcoal)]">
                  <Image
                    src={preset.checklistImageSrc}
                    alt={preset.checklistTitle.en}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1.5 text-sm">
                  <h4 className="font-display font-bold text-[var(--foreground)]">
                    {lang === 'bn'
                      ? 'ডকুমেন্ট রিভিউ সহায়তা'
                      : 'Need Document Verification?'}
                  </h4>
                  <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                    {lang === 'bn'
                      ? 'এই ইন্টারেক্টিভ চেকলিস্টটি ক্লায়েন্টদের ফাইল জমা দেওয়ার আগে প্রস্তুত হতে সাহায্য করে।'
                      : 'Help your travelers prepare complete files before embassy or airline submission.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onSelectVisaCountry(
                      mode === 'hajj'
                        ? 'Umrah & Hajj e-Visa File Guidance'
                        : mode === 'holiday'
                          ? 'Tourist Visa File Review'
                          : 'Malaysia 2026 — BMET & Document Processing'
                    )
                  }
                  className="w-full py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-sunset shadow-gold hover:brightness-105 transition-all cursor-pointer"
                >
                  {lang === 'bn'
                    ? 'ভিসা ফাইল পরামর্শ নিন'
                    : 'Request File Guidance'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
