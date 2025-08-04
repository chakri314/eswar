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
        <svg viewBox="0 0 40 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.4285 28C7.14285 28 0 21.7778 0 14C0 6.22222 7.14285 0 15.4285 0C23.7143 0 34.2857 6.22222 34.2857 14C34.2857 21.7778 23.7143 28 15.4285 28Z" fill="#FFD700"/>
            <path d="M10 2C10 2 20 2 26 8" stroke="white" strokeWidth="4" strokeLinecap="round" />
            <path d="M37.1429 11.6667H30L34.2857 7L40 9.33333L37.1429 11.6667Z" fill="#F44336"/>
            <path d="M37.1429 16.3333H30L34.2857 21L40 18.6667L37.1429 16.3333Z" fill="#D32F2F"/>
            <path d="M10.2857 8.16667C12.4542 8.16667 14.2857 9.8731 14.2857 12.25C14.2857 14.6269 12.4542 16.3333 10.2857 16.3333C8.1172 16.3333 6.28571 14.6269 6.28571 12.25C6.28571 9.8731 8.1172 8.16667 10.2857 8.16667Z" fill="white" stroke="black" strokeWidth="1"/>
            <circle cx="9.5" cy="12" r="2" fill="black"/>
        </svg>
    </div>
  );
};
