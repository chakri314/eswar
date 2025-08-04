import type { FC } from 'react';

interface PipeProps {
  x: number;
  topPipeHeight: number;
  pipeWidth: number;
  gap: number;
  gameHeight: number;
}

export const Pipe: FC<PipeProps> = ({ x, topPipeHeight, pipeWidth, gap, gameHeight }) => {
  const bottomPipeTop = topPipeHeight + gap;
  const bottomPipeHeight = gameHeight - bottomPipeTop;

  return (
    <div style={{ transform: `translateX(${x}px)` }} className="absolute h-full w-full">
      {/* Top Pipe */}
      <div
        className="absolute bg-yellow-400 border-2 border-yellow-600 shadow-xl"
        style={{
          width: `${pipeWidth}px`,
          height: `${topPipeHeight}px`,
          left: `${x}px`,
          borderRadius: '5px',
        }}
        aria-hidden="true"
      >
      </div>
      {/* Bottom Pipe */}
      <div
        className="absolute bg-yellow-400 border-2 border-yellow-600 shadow-xl"
        style={{
          top: `${bottomPipeTop}px`,
          width: `${pipeWidth}px`,
          height: `${bottomPipeHeight}px`,
          left: `${x}px`,
          borderRadius: '5px',
        }}
        aria-hidden="true"
      >
      </div>
    </div>
  );
};
