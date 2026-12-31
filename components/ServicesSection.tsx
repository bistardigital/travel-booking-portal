'use client';

import React from 'react';
import { ArrowRight, Briefcase, Globe2, Plane } from 'lucide-react';
import type { Language, ServicePillar, ServiceTarget } from '@/lib/agency-data';

interface ServicesSectionProps {
  pillars: ServicePillar[];
  lang: Language;
  onSelectService: (service: ServiceTarget) => void;
}

export default function ServicesSection({
  pillars,
  lang,
  onSelectService,
}: ServicesSectionProps) {
  const iconMap = {
    briefcase: Briefcase,
    plane: Plane,
    globe: Globe2,
  };

  return (
    <section id="services" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3 scroll-reveal">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[var(--orange)]">
            — {lang === 'bn' ? 'আমাদের সার্ভিস' : 'Our Services'} —
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--foreground)] [text-wrap:balance]">
            {lang === 'bn' ? (
              <>
                আপনার প্রতিটি যাত্রার{' '}
                <span className="text-gradient-brand">নির্ভরযোগ্য সঙ্গী</span>
              </>
            ) : (
              <>
                Trusted Solutions for{' '}
                <span className="text-gradient-brand">Every Global Journey</span>
              </>
            )}
          </h2>
          <p className="text-base text-[var(--muted-foreground)] leading-relaxed">
            {lang === 'bn'
              ? 'লাইভ ফ্লাইট সার্চ, ব্র্যান্ডেড ই-টিকিট ভাউচার, ভিসা প্রসেসিং এবং কাস্টম প্যাকেজ—একই আধুনিক পোর্টালে।'
              : 'Live search, branded e-ticket vouchers, visa guidance, and curated travel packages — unified in one modern portal.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {pillars.map((pillar) => {
            const Icon = iconMap[pillar.icon];
            const isOrange = pillar.statusTone === 'orange';

            return (
              <article
                key={pillar.id}
                className="scroll-reveal group rounded-3xl bg-white border border-[var(--border-warm)] p-7 sm:p-8 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-soft shrink-0 ${
                        isOrange ? 'bg-gradient-sunset' : 'bg-gradient-teal'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                        isOrange
                          ? 'bg-[var(--orange)]/12 text-[var(--orange-dark)]'
                          : 'bg-[var(--teal)]/12 text-[var(--teal-dark)]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isOrange ? 'bg-[var(--orange)] animate-pulse' : 'bg-[var(--teal)]'
                        }`}
                      />
                      {pillar.status[lang]}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--foreground)]">
                      {pillar.title[lang]}
                    </h3>
                    <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
                      {pillar.description[lang]}
                    </p>
                  </div>

                  {/* 3 Mini Metric Tiles */}
                  <div className="grid grid-cols-3 gap-2.5 pt-2">
                    {pillar.metrics.map((metric) => (
                      <div
                        key={metric.label.en}
                        className="rounded-2xl bg-[var(--secondary-cream)] border border-[var(--border-warm)]/70 p-3 text-center"
                      >
                        <div className="font-display text-sm font-extrabold text-[var(--teal-dark)] tabular-nums">
                          {metric.value[lang]}
                        </div>
                        <div className="text-[11px] font-medium text-[var(--muted-foreground)] mt-0.5 leading-tight">
                          {metric.label[lang]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {pillar.targetSection ? (
                    <a
                      href={`#${pillar.targetSection}`}
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full text-sm font-bold text-[var(--teal-dark)] bg-[var(--teal)]/8 hover:bg-gradient-teal hover:text-white transition-all"
                    >
                      <span>{pillar.ctaLabel[lang]}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectService(pillar.serviceType ?? 'air-ticket')
                      }
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-full text-sm font-bold text-[var(--teal-dark)] bg-[var(--teal)]/8 hover:bg-gradient-teal hover:text-white transition-all cursor-pointer"
                    >
                      <span>{pillar.ctaLabel[lang]}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-center text-xs text-[var(--muted-foreground)] mt-8">
          {lang === 'bn'
            ? '* প্রদর্শিত বেতন, ভাড়া ও ফি সমূহ এই ডেমো পোর্টালের জন্য আনুমানিক দৃষ্টান্তমূলক তথ্য।'
            : '* Displayed salaries, starting fares, and fees are illustrative demo figures.'}
        </p>
      </div>
    </section>
  );
}
