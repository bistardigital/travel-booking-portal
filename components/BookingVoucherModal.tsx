'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Printer,
  Search,
  Ticket,
  X,
} from 'lucide-react';
import type { Language } from '@/lib/agency-data';
import type { BrandProfile } from '@/lib/brand-personalizer';
import {
  buildVoucherSummaryText,
  type BookingVoucher,
} from '@/lib/flight-search-logic';
import BrandLogo from './BrandLogo';

interface BookingVoucherModalProps {
  voucher: BookingVoucher | null;
  brand: BrandProfile;
  lang: Language;
  onClose: () => void;
  onTrackVoucher: (voucher: BookingVoucher, passengerName: string) => void;
}

export default function BookingVoucherModal({
  voucher,
  brand,
  lang,
  onClose,
  onTrackVoucher,
}: BookingVoucherModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [passengerName, setPassengerName] = useState('Demo Traveler');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (voucher) {
      setPassengerName(voucher.passengerName || 'Demo Traveler');
      setCopied(false);
    }
  }, [voucher]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (voucher) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [voucher]);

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
  const cityDisplay = lang === 'bn' ? brand.cityBn : brand.cityEn;

  const handleCopy = async () => {
    if (!voucher) return;
    const summary = buildVoucherSummaryText(
      { ...voucher, passengerName: passengerName.trim() || 'Demo Traveler' },
      agencyDisplay,
      lang
    );
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="voucher-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl border border-[var(--border-warm)] bg-white text-[var(--foreground)] p-0 overflow-hidden shadow-elevated"
    >
      {voucher && (
        <div className="flex flex-col max-h-[90vh]">
          {/* White-Label Branded Header */}
          <div className="bg-gradient-teal text-white px-6 py-5 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <BrandLogo monogram={brand.monogram} size="lg" />
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-bold mb-1">
                  <Ticket className="w-3 h-3 text-[var(--orange-light)]" />
                  <span>
                    {lang === 'bn'
                      ? 'ব্র্যান্ডেড ডেমো ই-টিকিট / ভাউচার'
                      : 'Branded Demo E-Ticket / Voucher'}
                  </span>
                </div>
                <h2
                  id="voucher-modal-title"
                  className="font-display text-lg sm:text-xl font-extrabold truncate"
                >
                  {agencyDisplay}
                </h2>
                <p className="text-xs text-white/75 truncate">
                  {cityDisplay} · {brand.demoLicense}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close voucher modal"
              className="no-print w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 overflow-auto space-y-5">
            {/* PNR & Status Strip */}
            <div className="rounded-2xl bg-[var(--secondary-cream)] border border-[var(--border-warm)] p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {lang === 'bn' ? 'ডেমো PNR / রেফারেন্স' : 'Demo PNR / Reference'}
                </div>
                <div className="font-mono text-2xl font-extrabold text-[var(--teal-dark)] tracking-wider">
                  {voucher.pnr}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                {lang === 'bn' ? 'ডেমো কনফার্মড' : 'Demo Hold Ready'}
              </span>
            </div>

            {/* Editable Passenger Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="voucher-pax-name"
                className="block text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wide"
              >
                {lang === 'bn'
                  ? 'যাত্রীর নাম (পরিবর্তন করে টেস্ট করুন)'
                  : 'Passenger Name (Editable Preview)'}
              </label>
              <input
                id="voucher-pax-name"
                type="text"
                value={passengerName}
                onChange={(e) => setPassengerName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[var(--border-warm)] bg-[var(--secondary-cream)]/40 text-sm font-semibold text-[var(--foreground)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--teal)]"
              />
            </div>

            {/* Itinerary Details */}
            <div className="rounded-2xl border border-[var(--border-warm)] p-4 space-y-3">
              <div>
                <h3 className="font-display font-bold text-base text-[var(--foreground)]">
                  {voucher.title}
                </h3>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {voucher.subtitle}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--border-warm)]/60 text-xs">
                {voucher.details.map((item) => (
                  <div key={item.labelEn}>
                    <div className="text-[var(--muted-foreground)]">
                      {lang === 'bn' ? item.labelBn : item.labelEn}
                    </div>
                    <div className="font-bold text-[var(--foreground)] mt-0.5">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fare Breakdown */}
            <div className="rounded-2xl bg-[var(--secondary-cream)]/70 border border-[var(--border-warm)] p-4 space-y-2 text-sm">
              <div className="flex items-center justify-between text-[var(--muted-foreground)]">
                <span>{lang === 'bn' ? 'মূল ভাড়া (Base)' : 'Base Fare'}</span>
                <span className="font-mono font-semibold tabular-nums">
                  ৳{voucher.baseBDT.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--muted-foreground)]">
                <span>{lang === 'bn' ? 'ট্যাক্স ও ফি' : 'Taxes & Surcharges'}</span>
                <span className="font-mono font-semibold tabular-nums">
                  ৳{voucher.taxBDT.toLocaleString()}
                </span>
              </div>
              {voucher.markupBDT > 0 && (
                <div className="flex items-center justify-between text-[var(--orange-dark)]">
                  <span>
                    {lang === 'bn'
                      ? 'এজেন্সি সার্ভিস মার্কআপ (B2B ডেমো)'
                      : 'Agency Service Markup (B2B Demo)'}
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    +৳{voucher.markupBDT.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-[var(--border-warm)] font-extrabold text-base text-[var(--teal-dark)]">
                <span>{lang === 'bn' ? 'মোট (ডেমো)' : 'Total (Demo)'}</span>
                <span className="font-mono tabular-nums">
                  ৳{voucher.totalBDT.toLocaleString()}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-center text-[var(--muted-foreground)]">
              {lang === 'bn'
                ? 'DEMO VOUCHER — এটি শুধুমাত্র প্রদর্শনের জন্য; কোনো আসল টিকিট বা অর্থপ্রদান সম্পন্ন হয়নি।'
                : 'DEMO VOUCHER — Illustrative preview only. No live airline seat held or payment charged.'}
            </p>

            {/* Actions */}
            <div className="no-print flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-[var(--secondary-cream)] border border-[var(--border-warm)] text-[var(--foreground)] hover:border-[var(--teal)] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'কপি সারাংশ' : 'Copy Summary'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold bg-[var(--secondary-cream)] border border-[var(--border-warm)] text-[var(--foreground)] hover:border-[var(--teal)] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'প্রিন্ট ভাউচার' : 'Print'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onTrackVoucher(
                    voucher,
                    passengerName.trim() || 'Demo Traveler'
                  )
                }
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-sunset shadow-gold hover:brightness-105 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'লাইভ ট্র্যাক করুন' : 'Track PNR Live'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
