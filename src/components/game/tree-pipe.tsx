import type { FC } from 'react';

interface PipeProps {
  x: number;
  topPipeHeight: number;
  pipeWidth: number;
  gap: number;
  gameHeight: number;
}

const TreeTrunk: FC<{ width: number; height: number; style: React.CSSProperties }> = ({ width, height, style }) => (
  <div
    style={{
      width: `${width}px`,
      height: `${height}px`,
      backgroundColor: '#654321',
      borderLeft: '5px solid #553311',
      borderRight: '5px solid #553311',
      ...style,
    }}
    aria-hidden="true"
  />
);

const TreeLeaves: FC<{ width: number; style: React.CSSProperties }> = ({ width, style }) => (
  <div
    style={{
      position: 'absolute',
      width: `${width * 1.5}px`,
      height: '100px',
      left: '50%',
      transform: 'translateX(-50%)',
      ...style,
    }}
    aria-hidden="true"
  >
    <div style={{ position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '40px solid transparent', borderRight: '40px solid transparent', borderBottom: '80px solid #228B22' }} />
    <div style={{ position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderBottom: '60px solid #3CB371' }} />
    <div style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderBottom: '40px solid #90EE90' }} />
  </div>
);


export const TreePipe: FC<PipeProps> = ({ x, topPipeHeight, pipeWidth, gap, gameHeight }) => {
  const bottomPipeTop = topPipeHeight + gap;
  const bottomPipeHeight = gameHeight - bottomPipeTop;

  return (
    <div className="absolute h-full" style={{ left: `${x}px`, width: `${pipeWidth}px`}}>
      {/* Top Pipe (upside down tree) */}
      <div className="absolute w-full" style={{ top: 0, height: `${topPipeHeight}px` }}>
        <TreeTrunk width={pipeWidth / 2} height={topPipeHeight} style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)' }} />
        <TreeLeaves width={pipeWidth} style={{ bottom: '-20px' }}/>
      </div>

      {/* Bottom Pipe (right side up tree) */}
      <div className="absolute w-full" style={{ top: `${bottomPipeTop}px`, height: `${bottomPipeHeight}px` }}>
        <TreeTrunk width={pipeWidth / 2} height={bottomPipeHeight} style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)' }} />
        <TreeLeaves width={pipeWidth} style={{ top: '-20px' }}/>
      </div>
    </div>
  );
};

    