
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
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: color,
        clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
      }}
    />
  );
  

export const ForestBackground: FC = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
             {/* Background Mountains */}
            <Mountain x={-50} y={-50} height={200} width={400} color="#2F4F4F" />
            <Mountain x={150} y={-80} height={250} width={500} color="#556B2F" />
            <Mountain x={300} y={-100} height={180} width={350} color="#2F4F4F" />

            {/* Foreground Trees */}
            <Tree x={20} y={10} height={120} />
            <Tree x={120} y={5} height={150} />
            <Tree x={250} y={15} height={100} />
            <Tree x={380} y={8} height={130} />

        </div>
    )
}

const Tree: FC<{ x: number; y: number; height: number }> = ({ x, y, height }) => {
    const trunkHeight = height * 0.4;
    const trunkWidth = height * 0.1;
    const foliageHeight = height * 0.7;
    const foliageWidth = height * 0.4;
  
    return (
        <div className="absolute" style={{ left: `${x}px`, bottom: `${y}px`, height: `${height}px`, width: `${foliageWidth}px` }}>
            {/* Trunk */}
            <div
                className="absolute"
                style={{
                    bottom: 0,
                    left: `50%`,
                    transform: 'translateX(-50%)',
                    width: `${trunkWidth}px`,
                    height: `${trunkHeight}px`,
                    backgroundColor: '#8B4513',
                }}
            />
            {/* Foliage */}
            <div
                className="absolute"
                style={{
                    bottom: `${trunkHeight * 0.8}px`,
                    left: '0px',
                    width: '100%',
                    height: `${foliageHeight}px`,
                    backgroundColor: '#228B22',
                    borderRadius: '50% 50% 20% 20% / 70% 70% 30% 30%',
                }}
            />
            <div
                className="absolute"
                style={{
                    bottom: `${trunkHeight * 0.9}px`,
                    left: `${foliageWidth * 0.1}px`,
                    width: `${foliageWidth * 0.8}`,
                    height: `${foliageHeight * 0.8}`,
                    backgroundColor: '#3CB371',
                    borderRadius: '50%',
                }}
            />
        </div>
    );
};
