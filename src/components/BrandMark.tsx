import React from 'react';
import { AGENCY_CONFIG } from '../config/agencyConfig';

interface BrandMarkProps {
  tone?: 'dark' | 'light';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ tone = 'dark' }) => {
  const stemColor = tone === 'light' ? '#FAF7F2' : '#0D3B49';
  const textColor = tone === 'light' ? 'text-ivory' : 'text-petrol-deep';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="32"
        viewBox="0 0 28 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Architectural P stem and bowl */}
        <path
          d="M6 4H16.5C20.6421 4 24 7.13401 24 11C24 14.866 20.6421 18 16.5 18H9.5"
          stroke={stemColor}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M6 4V20"
          stroke={stemColor}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Copper plumb line and bob hanging from the stem */}
        <line
          x1="6"
          y1="20"
          x2="6"
          y2="24.5"
          stroke="#B86B38"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M3.5 24.5H8.5L6 30L3.5 24.5Z"
          fill="#B86B38"
        />
      </svg>
      <span className={`font-display text-xl font-semibold tracking-tight ${textColor}`}>
        {AGENCY_CONFIG.brand.name}
      </span>
    </span>
  );
};
