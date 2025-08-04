import type { FC } from 'react';

interface PipeProps {
  x: number;
  topPipeHeight: number;
  pipeWidth: number;
  gap: number;
  gameHeight: number;
}

export const DesertPipe: FC<PipeProps> = ({ x, topPipeHeight, pipeWidth, gap, gameHeight }) => {
  const bottomPipeTop = topPipeHeight + gap;
  const bottomPipeHeight = gameHeight - bottomPipeTop;

  return (
    <div className="absolute h-full w-full" style={{ left: `${x}px` }}>
      {/* Top Pipe */}
      <div
        className="absolute bg-orange-400 border-2 border-orange-600 shadow-xl"
        style={{
          top: 0,
          width: `${pipeWidth}px`,
          height: `${topPipeHeight}px`,
          borderRadius: '5px',
        }}
        aria-hidden="true"
      >
      </div>
      {/* Bottom Pipe */}
      <div
        className="absolute bg-orange-400 border-2 border-orange-600 shadow-xl"
        style={{
          top: `${bottomPipeTop}px`,
          width: `${pipeWidth}px`,
          height: `${bottomPipeHeight}px`,
          borderRadius: '5px',
        }}
        aria-hidden="true"
      >
      </div>
    </div>
  );
};
