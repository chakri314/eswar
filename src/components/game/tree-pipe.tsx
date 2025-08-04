import type { FC } from 'react';

interface PipeProps {
  x: number;
  topPipeHeight: number;
  pipeWidth: number;
  gap: number;
  gameHeight: number;
}

const PipePart: FC<{ width: number; height: number; isTop: boolean; bgColor: string; borderColor: string; highlightColor: string }> = ({ width, height, isTop, bgColor, borderColor, highlightColor }) => {
  const pipeEndHeight = 40;
  const pipeBodyHeight = height - pipeEndHeight;
  const pipeEndWidth = width + 10;
  const pipeEndOffset = (pipeEndWidth - width) / 2;

  return (
    <div className="absolute" style={{ width: `${width}px`, height: `${height}px`, ...(isTop ? { top: 0 } : { bottom: 0 }) }}>
      {/* Pipe Body */}
      <div
        className="absolute"
        style={{
          width: `${width}px`,
          height: `${pipeBodyHeight}px`,
          backgroundColor: bgColor,
          borderLeft: `3px solid ${borderColor}`,
          borderRight: `3px solid ${borderColor}`,
          ...(isTop ? { top: 0 } : { bottom: 0 }),
        }}
      >
        <div className="absolute top-0 left-2 w-2 h-full" style={{backgroundColor: highlightColor, opacity: 0.6}}></div>
      </div>
      {/* Pipe End */}
      <div
        className="absolute"
        style={{
          width: `${pipeEndWidth}px`,
          height: `${pipeEndHeight}px`,
          left: `-${pipeEndOffset}px`,
          backgroundColor: bgColor,
          border: `3px solid ${borderColor}`,
          borderRadius: '5px',
          ...(isTop ? { top: `${pipeBodyHeight}px` } : { bottom: `${pipeBodyHeight}px` }),
        }}
       >
         <div className="absolute top-1 left-1 w-2 h-full" style={{backgroundColor: highlightColor, opacity: 0.6}}></div>
      </div>
    </div>
  );
};

export const TreePipe: FC<PipeProps> = ({ x, topPipeHeight, pipeWidth, gap, gameHeight }) => {
  const bottomPipeTop = topPipeHeight + gap;
  const bottomPipeHeight = gameHeight - bottomPipeTop;

  return (
    <div className="absolute h-full" style={{ left: `${x}px`, width: `${pipeWidth}px`}}>
      {/* Top Pipe (upside down) */}
      <PipePart
        width={pipeWidth}
        height={topPipeHeight}
        isTop={true}
        bgColor="#8B4513"
        borderColor="#553311"
        highlightColor="#A0522D"
       />

      {/* Bottom Pipe */}
      <PipePart
        width={pipeWidth}
        height={bottomPipeHeight}
        isTop={false}
        bgColor="#8B4513"
        borderColor="#553311"
        highlightColor="#A0522D"
      />
    </div>
  );
};
