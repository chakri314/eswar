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
        <svg viewBox="0 0 38 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 26C6.26801 26 0 20.1797 0 13C0 5.8203 6.26801 0 14 0C21.732 0 32 5.8203 32 13C32 20.1797 21.732 26 14 26Z" fill="#FFD700"/>
            <path d="M21 8C21 5.23858 18.7614 3 16 3C13.2386 3 11 5.23858 11 8C11 9.47559 12.0294 11.2333 13.1557 12.5186C13.5683 12.983 14.7915 14.6195 16 14.5C17.2085 14.3805 18.4317 12.983 18.8443 12.5186C19.9706 11.2333 21 9.47559 21 8Z" fill="#F4A261"/>
            <path d="M38 12.3333L31 15L31 9L38 12.3333Z" fill="#D5202E"/>
            <ellipse cx="9" cy="11" rx="5" ry="5" fill="white" stroke="black" strokeOpacity="0.5"/>
            <circle cx="8" cy="11" r="2" fill="black"/>
        </svg>
    </div>
  );
};
