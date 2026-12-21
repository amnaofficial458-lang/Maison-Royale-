import React, { useId } from 'react';

interface CrownLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CrownLogo: React.FC<CrownLogoProps> = ({ className = '', size = 'md' }) => {
  const gradId = useId();
  const dimensions =
    size === 'sm' ? 'w-6 h-5' : size === 'lg' ? 'w-16 h-14' : 'w-9 h-7';

  return (
    <svg
      viewBox="0 0 64 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="6" x2="60" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAF0D2" />
          <stop offset="48%" stopColor="#D4B574" />
          <stop offset="100%" stopColor="#9A783A" />
        </linearGradient>
      </defs>

      {/* Delicate pearl fleurons */}
      <circle cx="32" cy="6.5" r="3" fill="#FCFDFE" stroke={`url(#${gradId})`} strokeWidth="1.2" />
      <circle cx="14.5" cy="14" r="2.2" fill={`url(#${gradId})`} />
      <circle cx="49.5" cy="14" r="2.2" fill={`url(#${gradId})`} />
      <circle cx="5" cy="21" r="1.9" fill={`url(#${gradId})`} />
      <circle cx="59" cy="21" r="1.9" fill={`url(#${gradId})`} />

      {/* Sculpted French royal crown */}
      <path
        d="M8.5 39L5.5 23.5L17.5 30L14.5 16.5L25.5 26.5L32 10.5L38.5 26.5L49.5 16.5L46.5 30L58.5 23.5L55.5 39H8.5Z"
        fill={`url(#${gradId})`}
        stroke="#FCF5E3"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Base diadem band with pearl & sapphire-navy jewel accents */}
      <rect
        x="8.5"
        y="42"
        width="47"
        height="5"
        rx="2.5"
        fill={`url(#${gradId})`}
        stroke="#FCF5E3"
        strokeWidth="0.6"
      />
      <circle cx="32" cy="31.5" r="2.5" fill="#102136" stroke="#FCF5E3" strokeWidth="0.9" />
      <circle cx="21" cy="33.5" r="1.6" fill="#FCFDFE" fillOpacity="0.95" />
      <circle cx="43" cy="33.5" r="1.6" fill="#FCFDFE" fillOpacity="0.95" />
      <circle cx="32" cy="44.5" r="1.15" fill="#FCFDFE" />
      <circle cx="22" cy="44.5" r="0.9" fill="#102136" />
      <circle cx="42" cy="44.5" r="0.9" fill="#102136" />
    </svg>
  );
};
