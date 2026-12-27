import React from 'react';

interface LogoProps {
  className?: string;
  compact?: boolean;
  showWordmark?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  compact = false,
  showWordmark = true,
}) => (
  <span
    className={`inline-flex ${compact ? 'flex-col gap-1' : 'items-center gap-2.5'} select-none ${className}`}
  >
    {/* Warm sunrise + ocean wave emblem matching Wanderly's sunny friendly feel */}
    <svg
      viewBox="0 0 40 40"
      className={`${compact ? 'w-10 h-10' : 'w-9 h-9'} shrink-0`}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="20" cy="18" r="11" fill="#FFCA57" />
      <path d="M5 24c4.5-6 9.5-6 14 0 4.5-7 10.5-7 16 0v3c0 4.4-3.6 8-8 8H13c-4.4 0-8-3.6-8-8v-3Z" fill="#0D5B6D" />
      <path d="M5 23.5c4.5-5 9.5-5 14 .5 4.5-5 10.5-5 16 0" stroke="#F27B57" strokeWidth="3" strokeLinecap="round" />
    </svg>
    {showWordmark && (
      <span
        className={`font-display font-extrabold tracking-tight text-ocean-900 leading-none ${
          compact ? 'text-[11px]' : 'text-lg'
        }`}
      >
        Interact<span className="text-coral-500">Up</span>
      </span>
    )}
  </span>
);
