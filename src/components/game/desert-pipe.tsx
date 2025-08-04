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

export const DesertPipe: FC<PipeProps> = ({ x, topPipeHeight, pipeWidth, gap, gameHeight }) => {
  const bottomPipeTop = topPipeHeight + gap;
  const bottomPipeHeight = gameHeight - bottomPipeTop;

  return (
    <div className="absolute h-full" style={{ left: `${x}px`, width: `${pipeWidth}px` }}>
      {/* Top Pipe */}
      <PipePart
        width={pipeWidth}
        height={topPipeHeight}
        isTop={true}
        bgColor="#F4A460"
        borderColor="#D2691E"
        highlightColor="#FFDAB9"
       />

      {/* Bottom Pipe */}
      <PipePart
        width={pipeWidth}
        height={bottomPipeHeight}
        isTop={false}
        bgColor="#F4A460"
        borderColor="#D2691E"
        highlightColor="#FFDAB9"
      />
    </div>
  );
};

const Sun: FC = () => (
    <div
      className="absolute"
      style={{
        top: '5%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '80px',
        height: '80px',
        backgroundColor: '#FDB813',
        borderRadius: '50%',
        boxShadow: '0 0 40px #FDB813, 0 0 80px #FDB813',
      }}
    />
  );
  
  const Mesa: FC<{ x: number; y: number; width: number; height: number; color: string; zIndex: number }> = ({ x, y, width, height, color, zIndex }) => (
    <div
      className="absolute bottom-0"
      style={{
        left: `${x}px`,
        bottom: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: color,
        clipPath: 'polygon(0% 100%, 0% 20%, 15% 0%, 85% 0%, 100% 20%, 100% 100%)',
        zIndex: zIndex,
      }}
    />
  );
  
  const Cactus: FC<{ x: number; y: number; height: number; zIndex: number }> = ({ x, y, height, zIndex }) => {
    const trunkWidth = height * 0.15;
    const armWidth = height * 0.12;
    const armHeight = height * 0.5;
  
    const cactusColor = '#556B2F';
    const highlightColor = '#6B8E23';
  
    return (
      <div className="absolute" style={{ left: `${x}px`, bottom: `${y}px`, width: `${trunkWidth * 3}px`, height: `${height}px`, zIndex: zIndex, transform: 'translateX(-50%)' }}>
        {/* Main Trunk */}
        <div
          className="absolute bottom-0"
          style={{
            left: '50%',
            transform: 'translateX(-50%)',
            width: `${trunkWidth}px`,
            height: '100%',
            backgroundColor: cactusColor,
            borderRadius: '10px 10px 0 0',
          }}
        >
          <div className="absolute top-0 left-1 w-1 h-full" style={{backgroundColor: highlightColor}}></div>
        </div>
        
        {/* Left Arm */}
        <div
          className="absolute"
          style={{
            left: `calc(50% - ${trunkWidth / 2}px)`,
            transform: 'translateX(-100%)',
            bottom: `${height * 0.35}px`,
            width: `${armWidth}px`,
            height: `${armHeight}px`,
          }}
        >
            <div className="absolute bottom-0 w-full bg-transparent" style={{height: '50%', borderBottom: `10px solid ${cactusColor}`, borderLeft: `10px solid ${cactusColor}`, borderRadius: '0 0 0 20px'}}></div>
            <div className="absolute top-0 w-full bg-transparent" style={{height: '50%', borderTop: `10px solid ${cactusColor}`, borderLeft: `10px solid ${cactusColor}`, borderRadius: '20px 0 0 0'}}></div>
        </div>

        {/* Right Arm */}
        <div
          className="absolute"
          style={{
            left: `calc(50% + ${trunkWidth / 2}px)`,
            bottom: `${height * 0.5}px`,
            width: `${armWidth}px`,
            height: `${armHeight * 0.8}px`,
          }}
        >
          <div className="absolute bottom-0 w-full bg-transparent" style={{height: '50%', borderBottom: `10px solid ${cactusColor}`, borderRight: `10px solid ${cactusColor}`, borderRadius: '0 0 20px 0'}}></div>
            <div className="absolute top-0 w-full bg-transparent" style={{height: '50%', borderTop: `10px solid ${cactusColor}`, borderRight: `10px solid ${cactusColor}`, borderRadius: '0 20px 0 0'}}></div>
        </div>
      </div>
    );
  };
  
  const SandDune: FC<{ y: number; height: number; color: string; zIndex: number }> = ({ y, height, color, zIndex }) => (
    <div
      className="absolute bottom-0 w-full"
      style={{
        bottom: `${y}px`,
        height: `${height}px`,
        backgroundColor: color,
        borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
        zIndex: zIndex,
      }}
    />
  );
  
  export const DesertBackground: FC = () => (
    <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400 to-orange-200" />
        <Sun />
        
        {/* Background Mesas */}
        <Mesa x={-50} y={80} width={250} height={300} color="#D2B48C" zIndex={1} />
        <Mesa x={300} y={100} width={200} height={250} color="#C19A6B" zIndex={1} />

        {/* Mid-ground Dunes */}
        <SandDune y={0} height={150} color="#E6CCB2" zIndex={2} />
        <SandDune y={0} height={80} color="#D5B89A" zIndex={3} />

        {/* Foreground Cacti and Rocks */}
        <Cactus x={80} y={100} height={80} zIndex={4} />
        <Cactus x={420} y={120} height={100} zIndex={4} />
        
        {/* Foreground ground */}
        <div className="absolute bottom-0 w-full h-20 bg-[#B08968]" style={{zIndex: 5}}></div>
    </div>
);
