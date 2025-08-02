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
        className="absolute top-0 bg-accent border-4 border-accent-foreground/50 rounded-b-md shadow-lg"
        style={{
          left: `${x}px`,
          width: `${pipeWidth}px`,
          height: `${topPipeHeight}px`,
        }}
        aria-hidden="true"
      >
        <div 
          className="absolute -bottom-2 w-[calc(100%+8px)] h-8 bg-accent border-4 border-accent-foreground/50 rounded-md"
          style={{left: '-4px'}}
        />
      </div>
      {/* Bottom Pipe */}
      <div
        className="absolute bg-accent border-4 border-accent-foreground/50 rounded-t-md shadow-lg"
        style={{
          left: `${x}px`,
          top: `${bottomPipeTop}px`,
          width: `${pipeWidth}px`,
          height: `${bottomPipeHeight}px`,
        }}
        aria-hidden="true"
      >
        <div 
          className="absolute -top-2 w-[calc(100%+8px)] h-8 bg-accent border-4 border-accent-foreground/50 rounded-md"
          style={{left: '-4px'}}
        />
      </div>
    </div>
  );
};
