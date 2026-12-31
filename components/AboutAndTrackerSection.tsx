'use client';

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Headphones,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import type { DemoTrackingRecord, Language } from '@/lib/agency-data';
import type { BrandProfile } from '@/lib/brand-personalizer';
import {
  lookupTrackingRecord,
  type SubmittedInquiry,
} from '@/lib/travel-logic';

interface AboutAndTrackerSectionProps {
  brand: BrandProfile;
  lang: Language;
  seededRecords: DemoTrackingRecord[];
  sessionSubmissions: SubmittedInquiry[];
  externalTrackId: string;
}

export default function AboutAndTrackerSection({
  brand,
  lang,
  seededRecords,
  sessionSubmissions,
  externalTrackId,
}: AboutAndTrackerSectionProps) {
  const [query, setQuery] = useState(seededRecords[0]?.referenceId ?? 'TRV-TKT-2026');
  const [searched, setSearched] = useState(true);
  const [result, setResult] = useState<DemoTrackingRecord | null>(
    seededRecords[0] ?? null
  );

  // Sync default record when brand prefix or niche mode changes
  useEffect(() => {
    if (externalTrackId) return;
    const first = seededRecords[0] ?? null;
    if (first) {
      setQuery(first.referenceId);
      setResult(first);
      setSearched(true);
    }
  }, [seededRecords, externalTrackId]);

  useEffect(() => {
    if (!externalTrackId) return;
    setQuery(externalTrackId);
    setSearched(true);
    setResult(
      lookupTrackingRecord(externalTrackId, sessionSubmissions, seededRecords)
    );
  }, [externalTrackId, sessionSubmissions, seededRecords]);

  const handleTrack = (idToTrack: string) => {
    setQuery(idToTrack);
    setSearched(true);
    setResult(lookupTrackingRecord(idToTrack, sessionSubmissions, seededRecords));
  };

  const brandName = lang === 'bn' ? brand.agencyNameBn : brand.agencyNameEn;
  const cityName = lang === 'bn' ? brand.cityBn : brand.cityEn;

  const features = [
    {
      icon: ShieldCheck,
      title: { bn: 'স্বচ্ছ ও নির্ভরযোগ্য প্রসেস', en: 'Transparent Process' },
      desc: {
        bn: 'প্রতিটি ধাপে স্পষ্ট ডকুমেন্টেশন, ভাড়া ও গাইডলাইন।',
        en: 'Clear fare breakdowns and documentation at every stage.',
      },
    },
    {
      icon: UserCheck,
      title: { bn: 'পার্সোনালাইজড সার্ভিস', en: 'Personalized Care' },
      desc: {
        bn: 'যাত্রীর প্রয়োজন অনুযায়ী রুট, হোটেল ও প্যাকেজ নির্বাচন।',
        en: 'Tailored flights, visas, Umrah, and holiday matching.',
      },
    },
    {
      icon: Sparkles,
      title: { bn: 'B2B ও B2C রেডি সিস্টেম', en: 'B2B & B2C Ready' },
      desc: {
        bn: 'মার্কআপ সিমুলেটর, ই-টিকিট ভাউচার ও ডিজিটাল লেজার।',
        en: 'Instant vouchers, markup controls, and digital tracking.',
      },
    },
    {
      icon: Headphones,
      title: { bn: 'ডেডিকেটেড সাপোর্ট ডেস্ক', en: 'Dedicated Support Desk' },
      desc: {
        bn: 'বুকিং থেকে ফ্লাইট রি-ইস্যু পর্যন্ত সার্বিক সহায়তা।',
        en: 'Guidance from initial search through confirmed departure.',
      },
    },
  ];

  const toneStyles = {
    emerald: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30',
    orange: 'bg-[var(--orange)]/25 text-[var(--orange-light)] border-[var(--orange-light)]/35',
    teal: 'bg-cyan-400/20 text-cyan-100 border-cyan-300/30',
  };

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: About & 2×2 Feature Grid */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 scroll-reveal">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
                — {lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'} —
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--foreground)] [text-wrap:balance]">
                {lang === 'bn' ? (
                  <>
                    তৈরি হয়েছে{' '}
                    <span className="text-gradient-brand">বিশ্বাস ও প্রযুক্তির সমন্বয়ে</span>
                  </>
                ) : (
                  <>
                    Built on{' '}
                    <span className="text-gradient-brand">Trust &amp; Modern Tech</span>
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
                {lang === 'bn'
                  ? `${brandName} (${cityName})—এই ইন্টারেক্টিভ হোয়াইট-লেবেল ডেমোটি তৈরি করা হয়েছে আধুনিক ট্রাভেল এজেন্সিগুলোর জন্য। ফ্লাইট সার্চ, হোটেল রিজার্ভেশন, ওমরাহ/হলিডে প্যাকেজ, ব্র্যান্ডেড ভাউচার ও লাইভ PNR ট্র্যাকিং—সবকিছু নিজের ব্র্যান্ড নামে প্রিভিউ করুন।`
                  : `${brandName} (${cityName}) — this interactive white-label demo showcases how a modern travel agency portal brings live flight search, hotel booking, branded vouchers, B2B markups, and live PNR tracking together under one roof.`}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title.en}
                    className="rounded-2xl bg-[var(--secondary-cream)] border border-[var(--border-warm)]/80 p-5 space-y-2.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-teal text-white flex items-center justify-center shadow-teal">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[var(--foreground)]">
                      {f.title[lang]}
                    </h3>
                    <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                      {f.desc[lang]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Booking & PNR Tracker */}
          <div
            id="track"
            className="lg:col-span-6 scroll-reveal rounded-3xl bg-gradient-teal text-white p-6 sm:p-8 shadow-elevated relative overflow-hidden flex flex-col justify-between gap-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 pattern-dots opacity-40"
            />

            <div className="relative z-10 space-y-5">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold text-white">
                  <Search className="w-3.5 h-3.5 text-[var(--orange-light)]" />
                  {lang === 'bn' ? 'লাইভ PNR ও বুকিং ট্র্যাকার' : 'Live PNR & Demo Tracker'}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {lang === 'bn'
                    ? 'আপনার বুকিং ট্র্যাক করুন'
                    : 'Track Your Booking Status'}
                </h3>
                <p className="text-sm text-white/80">
                  {lang === 'bn'
                    ? 'নিচের নমুনা কোড অথবা সার্চ/ফর্ম থেকে তৈরি হওয়া যেকোনো PNR কোড দিয়ে স্ট্যাটাস যাচাই করুন।'
                    : 'Enter a sample ID below or any demo PNR generated from search vouchers or inquiry submissions.'}
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleTrack(query);
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`e.g. ${seededRecords[0]?.referenceId ?? 'TRV-TKT-2026'}`}
                  aria-label={lang === 'bn' ? 'বুকিং রেফারেন্স আইডি' : 'Booking reference ID'}
                  className="flex-1 px-4 py-3 rounded-full bg-white text-[var(--foreground)] font-mono text-sm placeholder:text-[var(--muted-foreground)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--orange-light)]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-gradient-sunset text-white text-sm font-bold shadow-gold hover:brightness-105 transition-all whitespace-nowrap cursor-pointer"
                >
                  {lang === 'bn' ? 'ট্র্যাক করুন' : 'Track ID'}
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-white/70">
                  {lang === 'bn' ? 'ডেমো কোড:' : 'Try sample:'}
                </span>
                {seededRecords.map((sample) => (
                  <button
                    key={sample.referenceId}
                    type="button"
                    onClick={() => handleTrack(sample.referenceId)}
                    className={`px-3 py-1 rounded-full font-mono font-semibold border transition-all cursor-pointer ${
                      query.trim().toUpperCase() === sample.referenceId
                        ? 'bg-white text-[var(--teal-dark)] border-white'
                        : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
                    }`}
                  >
                    {sample.referenceId}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative z-10 rounded-2xl bg-black/25 backdrop-blur-md border border-white/15 p-5 space-y-4">
              {searched && result ? (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/15 pb-3">
                    <div>
                      <div className="font-mono text-sm font-bold text-white">
                        {result.referenceId}
                      </div>
                      <div className="text-xs text-white/80">
                        {result.applicantName[lang]} · {result.serviceLabel[lang]}
                      </div>
                      <div className="text-xs text-white/70 mt-0.5">
                        {result.destination[lang]}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${toneStyles[result.statusTone]}`}
                    >
                      {result.statusLabel[lang]}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {result.stages.map((stage) => (
                      <li
                        key={stage.label.en}
                        className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          {stage.completed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                          ) : stage.current ? (
                            <Clock className="w-4 h-4 text-[var(--orange-light)] shrink-0 animate-pulse" />
                          ) : (
                            <Circle className="w-4 h-4 text-white/35 shrink-0" />
                          )}
                          <span
                            className={
                              stage.completed || stage.current
                                ? 'text-white font-semibold'
                                : 'text-white/55'
                            }
                          >
                            {stage.label[lang]}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-white/70 shrink-0">
                          {stage.dateNote[lang]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="py-5 text-center text-sm text-white/80">
                  {lang === 'bn'
                    ? `এই রেফারেন্স কোডে কোনো ডেমো রেকর্ড পাওয়া যায়নি। ${seededRecords[0]?.referenceId ?? 'TRV-TKT-2026'} চেষ্টা করুন।`
                    : `No demo record found for that ID. Try ${seededRecords[0]?.referenceId ?? 'TRV-TKT-2026'}.`}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
