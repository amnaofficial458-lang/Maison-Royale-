import React from 'react';

interface CrownLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CrownLogo: React.FC<CrownLogoProps> = ({ className = '', size = 'md' }) => {
  const dimensions =
    size === 'sm' ? 'w-6 h-5' : size === 'lg' ? 'w-16 h-13' : 'w-9 h-7';

  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="maisonGoldGrad" x1="4" y1="6" x2="60" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F2DFB0" />
          <stop offset="45%" stopColor="#C9A45C" />
          <stop offset="100%" stopColor="#946F2D" />
        </linearGradient>
      </defs>
      {/* Top fleurons / pearls */}
      <circle cx="32" cy="7" r="3" fill="url(#maisonGoldGrad)" />
      <circle cx="14" cy="14" r="2.3" fill="url(#maisonGoldGrad)" />
      <circle cx="50" cy="14" r="2.3" fill="url(#maisonGoldGrad)" />
      <circle cx="5" cy="21" r="2" fill="url(#maisonGoldGrad)" />
      <circle cx="59" cy="21" r="2" fill="url(#maisonGoldGrad)" />

      {/* Sculpted Royal Crown silhouette */}
      <path
        d="M8 38L5.5 23L17 29.5L14.5 16.5L25.5 26L32 10.5L38.5 26L49.5 16.5L47 29.5L58.5 23L56 38H8Z"
        fill="url(#maisonGoldGrad)"
        stroke="#F6E9C8"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Base Diadem Band */}
      <rect
        x="8"
        y="40.5"
        width="48"
        height="4.5"
        rx="2.25"
        fill="url(#maisonGoldGrad)"
      />
      <circle cx="32" cy="31" r="2.2" fill="#FAF7F2" fillOpacity="0.9" />
      <circle cx="21" cy="33" r="1.4" fill="#FAF7F2" fillOpacity="0.8" />
      <circle cx="43" cy="33" r="1.4" fill="#FAF7F2" fillOpacity="0.8" />
    </svg>
  );
};
