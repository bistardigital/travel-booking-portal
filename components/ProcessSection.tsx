'use client';

import React from 'react';
import {
  CheckCircle2,
  FileText,
  PlaneTakeoff,
  Stamp,
  Users,
} from 'lucide-react';
import { APPLICATION_STEPS, type Language } from '@/lib/agency-data';

interface ProcessSectionProps {
  lang: Language;
}

export default function ProcessSection({ lang }: ProcessSectionProps) {
  const iconMap = {
    file: FileText,
    users: Users,
    check: CheckCircle2,
    stamp: Stamp,
    plane: PlaneTakeoff,
  };

  return (
    <section id="process" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3 scroll-reveal">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
            — {lang === 'bn' ? 'আবেদন প্রক্রিয়া' : 'Application Process'} —
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--foreground)] [text-wrap:balance]">
            {lang === 'bn' ? (
              <>
                ৫টি সহজ ধাপে{' '}
                <span className="text-gradient-brand">আপনার বুকিং সম্পন্ন</span>
              </>
            ) : (
              <>
                5 Simple Steps to{' '}
                <span className="text-gradient-brand">Your Departure</span>
              </>
            )}
          </h2>
          <p className="text-base text-[var(--muted-foreground)]">
            {lang === 'bn'
              ? 'প্রাথমিক কাগজপত্র যাচাই থেকে শুরু করে এয়ারপোর্ট বিদায় পর্যন্ত প্রতিটি ধাপ সুসংগঠিত।'
              : 'Every stage from initial document verification to confirmed flight departure is structured and trackable.'}
          </p>
        </div>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[var(--teal)]/20 via-[var(--orange)]/40 to-[var(--teal)]/20"
          />

          {APPLICATION_STEPS.map((step) => {
            const Icon = iconMap[step.icon];
            return (
              <div
                key={step.number}
                className="scroll-reveal relative flex flex-col items-center text-center bg-white rounded-3xl border border-[var(--border-warm)]/80 p-6 shadow-soft hover:shadow-elevated transition-all"
              >
                <div className="relative mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-teal text-white flex items-center justify-center shadow-teal">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-sunset text-white text-xs font-mono font-bold flex items-center justify-center shadow-gold">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[var(--foreground)] mb-2">
                  {step.title[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                  {step.description[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
