import type { FC } from 'react';

interface BirdProps {
  y: number;
  rotation: number;
  x: number;
  size: number;
}

export const Bird: FC<BirdProps> = ({ y, rotation, x, size }) => {
  return (
    <div
      className="absolute"
      style={{
        top: `${y}px`,
        left: `${x}px`,
        width: `${size}px`,
        height: `${size}px`,
        transform: `rotate(${rotation}deg) translateZ(0)`,
        transition: 'transform 100ms linear',
        willChange: 'transform, top',
      }}
      aria-label="bird"
    >
      <svg viewBox="0 0 38 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="bird-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--accent), 0.8)" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
            <radialGradient id="eye-gradient" cx="50%" cy="50%" r="50%" fx="25%" fy="25%">
                <stop offset="0%" stopColor="hsl(var(--card))" />
                <stop offset="95%" stopColor="hsl(var(--card), 0.5)" />
            </radialGradient>
        </defs>
        <path d="M14.9095 27.2106C13.2536 27.6182 11.4394 27.2473 10.1118 26.155C8.78423 25.0628 8.0583 23.3643 8.13578 21.6139L8.73977 8.43389C8.81725 6.68353 9.70423 5.06883 11.1611 4.02113C12.618 2.97344 14.5029 2.61563 16.1953 3.06106L23.5152 5.16321C25.2076 5.60864 26.5898 6.78446 27.3061 8.40115C28.0224 10.0178 27.9944 11.8842 27.2285 13.447L21.372 25.034C20.606 26.5969 19.1413 27.6749 17.4435 27.9701L14.9095 27.2106Z" fill="url(#bird-gradient)"/>
        <path d="M23.5152 5.16321L29.8398 12.0194L37.1597 9.91724L23.5152 5.16321Z" fill="hsl(var(--primary))" stroke="hsl(var(--primary-foreground), 0.2)" strokeWidth="0.5" />
        <path d="M16 11L14 15L10 13L16 11Z" fill="hsl(var(--primary), 0.8)" />
        <ellipse cx="23.9515" cy="9.17838" rx="2.32489" ry="2.25902" fill="url(#eye-gradient)"/>
        <ellipse cx="24.3878" cy="9.0238" rx="0.871832" ry="0.847131" fill="hsl(var(--foreground))"/>
      </svg>
    </div>
  );
};
