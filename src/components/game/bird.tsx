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
      className="absolute bg-accent rounded-full border-2 border-accent-foreground/50 shadow-lg"
      style={{
        top: `${y}px`,
        left: `${x}px`,
        width: `${size}px`,
        height: `${size}px`,
        transform: `rotate(${rotation}deg) translateZ(0)`,
        transition: 'transform 100ms linear',
      }}
      aria-label="bird"
    />
  );
};
