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
    <div style={{ left: `${x}px` }} className="absolute h-full w-full">
      {/* Top Pipe */}
      <div
        className="absolute top-0 bg-accent"
        style={{
          left: `${x}px`,
          width: `${pipeWidth}px`,
          height: `${topPipeHeight}px`,
        }}
        aria-hidden="true"
      >
      </div>
      {/* Bottom Pipe */}
      <div
        className="absolute bg-accent"
        style={{
          left: `${x}px`,
          top: `${bottomPipeTop}px`,
          width: `${pipeWidth}px`,
          height: `${bottomPipeHeight}px`,
        }}
        aria-hidden="true"
      >
      </div>
    </div>
  );
};
