import type { FC } from 'react';

interface CloudProps {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
}

export const Cloud: FC<CloudProps> = ({ x, y, size, opacity }) => {
  return (
    <div
      className="absolute bg-white/80 rounded-full"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: `${size}px`,
        height: `${size / 2}px`,
        opacity: opacity,
        filter: 'blur(5px)',
        transition: 'left 100ms linear',
        willChange: 'left',
      }}
      aria-hidden="true"
    />
  );
};
