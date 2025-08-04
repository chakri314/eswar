
import type { FC } from 'react';

interface MountainProps {
  x: number;
  y: number;
  height: number;
  width: number;
  color: string;
}

const Mountain: FC<MountainProps> = ({ x, y, height, width, color }) => (
  <div
    className="absolute bottom-0"
    style={{
      left: `${x}px`,
      bottom: `${y}px`,
      width: 0,
      height: 0,
      borderLeft: `${width / 2}px solid transparent`,
      borderRight: `${width / 2}px solid transparent`,
      borderBottom: `${height}px solid ${color}`,
    }}
  />
);

export const ForestBackground: FC = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
             {/* Background Mountains */}
            <Mountain x={-50} y={20} height={150} width={300} color="#2F4F4F" />
            <Mountain x={150} y={20} height={200} width={400} color="#556B2F" />
            <Mountain x={300} y={20} height={120} width={250} color="#2F4F4F" />

            {/* Foreground Trees */}
            <Tree x={20} y={20} height={80} />
            <Tree x={120} y={20} height={100} />
            <Tree x={250} y={20} height={70} />
            <Tree x={380} y={20} height={90} />

        </div>
    )
}

const Tree: FC<{ x: number; y: number; height: number }> = ({ x, y, height }) => {
    const trunkHeight = height * 0.4;
    const trunkWidth = height * 0.1;
    const foliageHeight = height * 0.7;
    const foliageWidth = height * 0.4;
  
    return (
      <div className="absolute" style={{ left: `${x}px`, bottom: `${y}px`, height: `${height}px` }}>
        {/* Trunk */}
        <div
          className="absolute"
          style={{
            bottom: 0,
            left: `${(foliageWidth - trunkWidth) / 2}px`,
            width: `${trunkWidth}px`,
            height: `${trunkHeight}px`,
            backgroundColor: '#8B4513',
          }}
        />
        {/* Foliage */}
        <div
          className="absolute"
          style={{
            bottom: `${trunkHeight - 10}px`,
            left: '0px',
            width: '0',
            height: '0',
            borderLeft: `${foliageWidth / 2}px solid transparent`,
            borderRight: `${foliageWidth / 2}px solid transparent`,
            borderBottom: `${foliageHeight}px solid #228B22`,
          }}
        />
      </div>
    );
  };