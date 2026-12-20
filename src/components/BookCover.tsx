import React from 'react';
import type { BookCoverStyle } from '../types';

interface BookCoverProps {
  title: string;
  author: string;
  cover: BookCoverStyle;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BookCoverProps['size']>, string> = {
  xs: 'w-11 h-16 rounded-[2px] p-1.5',
  sm: 'w-16 h-24 rounded-[3px] p-2',
  md: 'w-28 h-40 rounded-[3px] p-3',
  lg: 'w-36 h-52 rounded-[4px] p-4',
  xl: 'w-44 h-64 rounded-[4px] p-5',
};

function renderMotif(cover: BookCoverStyle) {
  const stroke = cover.accent;
  switch (cover.motif) {
    case 'circle':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-75">
          <circle cx="50" cy="50" r="32" fill="none" stroke={stroke} strokeWidth="1.2" />
          <circle cx="50" cy="50" r="18" fill={stroke} fillOpacity="0.18" />
          <line x1="18" y1="50" x2="82" y2="50" stroke={stroke} strokeWidth="0.9" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-80">
          <path
            d="M 22 86 L 22 44 A 28 28 0 0 1 78 44 L 78 86"
            fill="none"
            stroke={stroke}
            strokeWidth="1.3"
          />
          <path
            d="M 32 86 L 32 46 A 18 18 0 0 1 68 46 L 68 86"
            fill={stroke}
            fillOpacity="0.16"
          />
        </svg>
      );
    case 'lines':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-75">
          {[22, 34, 46, 58, 70, 82].map((y, idx) => (
            <line
              key={y}
              x1={idx % 2 === 0 ? '18' : '28'}
              y1={y}
              x2={idx % 2 === 0 ? '82' : '72'}
              y2={y}
              stroke={stroke}
              strokeWidth={idx === 2 ? '1.6' : '0.9'}
            />
          ))}
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-80">
          <rect x="18" y="16" width="64" height="68" fill="none" stroke={stroke} strokeWidth="1.1" />
          <rect
            x="28"
            y="26"
            width="44"
            height="48"
            fill={stroke}
            fillOpacity="0.1"
            stroke={stroke}
            strokeWidth="0.8"
          />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-80">
          <polygon points="50,14 84,50 50,86 16,50" fill="none" stroke={stroke} strokeWidth="1.2" />
          <polygon points="50,30 68,50 50,70 32,50" fill={stroke} fillOpacity="0.2" />
        </svg>
      );
    case 'split':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-80">
          <line x1="50" y1="14" x2="50" y2="86" stroke={stroke} strokeWidth="1.1" />
          <circle cx="50" cy="50" r="24" fill="none" stroke={stroke} strokeWidth="1" />
          <path d="M 50 26 A 24 24 0 0 1 50 74 Z" fill={stroke} fillOpacity="0.2" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-80">
          {[32, 46, 60, 74].map((y) => (
            <path
              key={y}
              d={`M 14 ${y} Q 32 ${y - 10} 50 ${y} T 86 ${y}`}
              fill="none"
              stroke={stroke}
              strokeWidth="1.1"
            />
          ))}
        </svg>
      );
    case 'dot':
    default:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-85">
          <circle cx="50" cy="50" r="14" fill={stroke} fillOpacity="0.82" />
          <circle cx="50" cy="50" r="30" fill="none" stroke={stroke} strokeWidth="0.9" strokeDasharray="3 4" />
        </svg>
      );
  }
}

export const BookCover: React.FC<BookCoverProps> = ({
  title,
  author,
  cover,
  size = 'md',
  className = '',
}) => {
  const isTiny = size === 'xs' || size === 'sm';

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden select-none shadow-[0_10px_24px_-12px_rgba(28,25,23,0.38)] transition-transform duration-300 ${SIZE_CLASSES[size]} ${className}`}
      style={{
        backgroundColor: cover.bg,
        color: cover.fg,
      }}
      aria-label={`${title} by ${author}`}
    >
      {/* Subtle clothbound spine crease */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[10%]"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.22) 0%, rgba(255,255,255,0.08) 45%, rgba(0,0,0,0) 100%)',
        }}
      />
      {/* Delicate hairline inner border */}
      {!isTiny && (
        <div
          className="pointer-events-none absolute inset-1.5 border opacity-20"
          style={{ borderColor: cover.fg }}
        />
      )}

      {/* Top author / title */}
      <div className="relative z-10 text-center">
        {!isTiny && (
          <p
            className={`uppercase opacity-75 mb-1 leading-tight ${
              size === 'md'
                ? 'text-[6.8px] tracking-[0.11em]'
                : 'text-[7.5px] tracking-[0.15em]'
            }`}
            style={{ color: cover.fg }}
          >
            {author}
          </p>
        )}
        <p
          className={`font-serif font-medium leading-[1.06] tracking-[-0.01em] ${
            size === 'xs'
              ? 'text-[7px] line-clamp-2'
              : size === 'sm'
              ? 'text-[9px] line-clamp-2'
              : size === 'md'
              ? 'text-[13px] line-clamp-3'
              : size === 'lg'
              ? 'text-[17px] line-clamp-3'
              : 'text-[21px] line-clamp-3'
          }`}
        >
          {title}
        </p>
      </div>

      {/* Motif */}
      <div
        className={`relative z-10 mx-auto ${
          size === 'xs'
            ? 'w-5 h-5'
            : size === 'sm'
            ? 'w-8 h-8'
            : size === 'md'
            ? 'w-12 h-12'
            : size === 'lg'
            ? 'w-16 h-16'
            : 'w-20 h-20'
        }`}
      >
        {renderMotif(cover)}
      </div>

      {/* Bottom edition rule */}
      <div className="relative z-10 flex items-center justify-center">
        <span
          className="h-px w-6 opacity-45"
          style={{ backgroundColor: cover.accent }}
        />
      </div>
    </div>
  );
};
