'use client';

import React, { useEffect, useRef } from 'react';
import {
  Search,
  SlidersHorizontal,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import type { DemoTrackingRecord, Language } from '@/lib/agency-data';
import type { BrandProfile } from '@/lib/brand-personalizer';
import type { SubmittedInquiry } from '@/lib/travel-logic';
import BrandLogo from './BrandLogo';

interface AdminMarkupModalProps {
  open: boolean;
  brand: BrandProfile;
  lang: Language;
  adminMarkupBDT: number;
  sessionSubmissions: SubmittedInquiry[];
  seededRecords: DemoTrackingRecord[];
  onMarkupChange: (value: number) => void;
  onTrackId: (id: string) => void;
  onClose: () => void;
}

export default function AdminMarkupModal({
  open,
  brand,
  lang,
  adminMarkupBDT,
  sessionSubmissions,
  seededRecords,
  onMarkupChange,
  onTrackId,
  onClose,
}: AdminMarkupModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  const agencyDisplay =
    lang === 'bn' ? brand.agencyNameBn : brand.agencyNameEn;

  const combinedRows = [
    ...sessionSubmissions.slice(0, 4).map((item) => ({
      id: item.referenceId,
      name: item.fullName,
      route: item.routeOrCountry,
      status: lang === 'bn' ? 'সেশনে যুক্ত' : 'Session Demo',
      tone: 'teal' as const,
    })),
    ...seededRecords.map((rec) => ({
      id: rec.referenceId,
      name: rec.applicantName[lang],
      route: rec.destination[lang],
      status: rec.statusLabel[lang],
      tone: rec.statusTone,
    })),
  ];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="admin-markup-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-3xl border border-[var(--border-warm)] bg-white text-[var(--foreground)] p-0 overflow-hidden shadow-elevated"
    >
      <div className="flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-dark text-white px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo monogram={brand.monogram} size="md" />
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--orange-light)]">
                {lang === 'bn'
                  ? 'B2B এজেন্ট ও অ্যাডমিন প্রিভিউ (ডেমো)'
                  : 'B2B Agent & Admin Preview (Demo)'}
              </div>
              <h2
                id="admin-markup-title"
                className="font-display text-lg font-extrabold truncate"
              >
                {agencyDisplay} — {lang === 'bn' ? 'কন্ট্রোল প্যানেল' : 'Control Panel'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin preview"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-auto space-y-6">
          {/* KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[var(--secondary-cream)] border border-[var(--border-warm)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--muted-foreground)] mb-1">
                <Wallet className="w-4 h-4 text-[var(--teal)]" />
                <span>{lang === 'bn' ? 'ডেমো এজেন্ট ওয়ালেট' : 'Demo Agent Wallet'}</span>
              </div>
              <div className="font-mono text-2xl font-extrabold text-[var(--teal-dark)] tabular-nums">
                ৳4,85,000
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--secondary-cream)] border border-[var(--border-warm)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--muted-foreground)] mb-1">
                <SlidersHorizontal className="w-4 h-4 text-[var(--orange)]" />
                <span>{lang === 'bn' ? 'সক্রিয় মার্কআপ' : 'Active Markup'}</span>
              </div>
              <div className="font-mono text-2xl font-extrabold text-[var(--orange-dark)] tabular-nums">
                +৳{adminMarkupBDT.toLocaleString()}
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--secondary-cream)] border border-[var(--border-warm)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--muted-foreground)] mb-1">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>{lang === 'bn' ? 'সেশন বুকিং' : 'Session Bookings'}</span>
              </div>
              <div className="font-mono text-2xl font-extrabold text-[var(--foreground)] tabular-nums">
                {sessionSubmissions.length}
              </div>
            </div>
          </div>

          {/* Live Markup Slider */}
          <div className="rounded-2xl border border-[var(--border-warm)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-base text-[var(--foreground)]">
                  {lang === 'bn'
                    ? 'লাইভ ফেয়ার মার্কআপ সিমুলেটর'
                    : 'Live Fare Markup Simulator'}
                </h3>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {lang === 'bn'
                    ? 'স্লাইডার সরালেই পুরো ওয়েবসাইটের ফ্লাইট, হোটেল ও প্যাকেজের ভাড়া তাৎক্ষণিক আপডেট হবে।'
                    : 'Adjusting this slider immediately updates all flight, hotel, and package fares across the storefront.'}
                </p>
              </div>
              <span className="font-mono text-sm font-extrabold px-3 py-1 rounded-full bg-[var(--teal)]/10 text-[var(--teal-dark)] tabular-nums">
                +৳{adminMarkupBDT.toLocaleString()} / {lang === 'bn' ? 'বুকিং' : 'pax'}
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={3000}
              step={250}
              value={adminMarkupBDT}
              onChange={(e) => onMarkupChange(Number(e.target.value))}
              aria-label={lang === 'bn' ? 'মার্কআপ পরিমাণ' : 'Admin markup amount'}
              className="w-full accent-[var(--teal)] cursor-pointer"
            />

            <div className="flex flex-wrap items-center gap-2">
              {[0, 500, 1000, 1500, 2000, 3000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => onMarkupChange(val)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer tabular-nums ${
                    adminMarkupBDT === val
                      ? 'bg-gradient-teal text-white shadow-soft'
                      : 'bg-[var(--secondary-cream)] text-[var(--foreground)] border border-[var(--border-warm)] hover:border-[var(--teal)]'
                  }`}
                >
                  {val === 0 ? '৳0' : `+৳${val.toLocaleString()}`}
                </button>
              ))}
            </div>
          </div>

          {/* Booking & PNR Ledger */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[var(--muted-foreground)]">
              {lang === 'bn'
                ? 'সাম্প্রতিক বুকিং ও PNR লেজার (ডেমো)'
                : 'Recent Bookings & PNR Ledger (Demo)'}
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-[var(--border-warm)]">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[var(--secondary-cream)] text-[var(--muted-foreground)] text-xs uppercase">
                  <tr>
                    <th className="px-4 py-3 font-bold">PNR / Ref</th>
                    <th className="px-4 py-3 font-bold">
                      {lang === 'bn' ? 'যাত্রী' : 'Traveler'}
                    </th>
                    <th className="px-4 py-3 font-bold">
                      {lang === 'bn' ? 'রুট / সেবা' : 'Route / Service'}
                    </th>
                    <th className="px-4 py-3 font-bold">
                      {lang === 'bn' ? 'স্ট্যাটাস' : 'Status'}
                    </th>
                    <th className="px-4 py-3 font-bold text-right">
                      {lang === 'bn' ? 'অ্যাকশন' : 'Action'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-warm)]/70">
                  {combinedRows.map((row) => (
                    <tr key={row.id} className="hover:bg-[var(--secondary-cream)]/35">
                      <td className="px-4 py-3 font-mono font-bold text-[var(--teal-dark)] whitespace-nowrap">
                        {row.id}
                      </td>
                      <td className="px-4 py-3 font-medium whitespace-nowrap">
                        {row.name}
                      </td>
                      <td className="px-4 py-3 text-[var(--muted-foreground)] max-w-[200px] truncate">
                        {row.route}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            row.tone === 'emerald'
                              ? 'bg-emerald-100 text-emerald-800'
                              : row.tone === 'orange'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-sky-100 text-sky-800'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onTrackId(row.id);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[var(--teal-dark)] hover:text-[var(--orange)] cursor-pointer"
                        >
                          <Search className="w-3 h-3" />
                          <span>{lang === 'bn' ? 'ট্র্যাক' : 'Track'}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
