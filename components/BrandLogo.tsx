'use client';

import React from 'react';

interface BrandLogoProps {
  monogram: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function BrandLogo({
  monogram,
  size = 'md',
  className = '',
}: BrandLogoProps) {
  const sizeClasses = {
    sm: 'w-9 h-9 text-xs rounded-lg',
    md: 'w-11 h-11 text-sm rounded-xl',
    lg: 'w-13 h-13 text-base rounded-2xl',
  };

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center bg-gradient-brand text-white font-display font-extrabold tracking-tight shadow-soft ring-1 ring-white/25 overflow-hidden shrink-0 select-none ${sizeClasses[size]} ${className}`}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="absolute inset-0 w-full h-full opacity-25"
      >
        <circle cx="38" cy="10" r="14" stroke="white" strokeWidth="1.5" />
        <path
          d="M4 34C14 24 26 20 44 18"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M10 42C20 34 30 30 46 29"
          stroke="white"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className="relative z-10 leading-none">{monogram}</span>
    </span>
  );
}
