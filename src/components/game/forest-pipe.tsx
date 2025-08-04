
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
        opacity: 0.8,
      }}
    />
  );
  

export const ForestBackground: FC = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
             {/* Background Mountains */}
            <Mountain x={-100} y={-50} height={200} width={400} color="#2F4F4F" />
            <Mountain x={100} y={-80} height={250} width={500} color="#556B2F" />
            <Mountain x={250} y={-100} height={180} width={350} color="#2F4F4F" />

            {/* Foreground Trees */}
            <Tree x={20} y={10} height={120} />
            <Tree x={120} y={5} height={150} />
            <Tree x={250} y={15} height={100} />
            <Tree x={380} y={8} height={130} />

        </div>
    )
}

const Tree: FC<{ x: number; y: number; height: number }> = ({ x, y, height }) => {
    const boxSize = height / 10;
    const trunkHeight = 6;
    const foliageWidth = 5;
    const foliageHeight = 5;

    const renderBlock = (bx: number, by: number, color: string, isTrunk = false) => (
        <div
            className="absolute"
            style={{
                left: `${bx * boxSize}px`,
                bottom: `${by * boxSize}px`,
                width: `${boxSize}px`,
                height: `${boxSize}px`,
                backgroundColor: color,
                border: `1px solid rgba(0,0,0,0.2)`,
            }}
        />
    );

    return (
        <div className="absolute" style={{ left: `${x}px`, bottom: `${y}px` }}>
            {/* Trunk */}
            {Array.from({ length: trunkHeight }).map((_, i) =>
                renderBlock(Math.floor(foliageWidth / 2), i, '#654321', true)
            )}
            
            {/* Foliage */}
            {Array.from({ length: foliageHeight }).map((_, fy) =>
                 Array.from({ length: foliageWidth }).map((_, fx) => {
                    const dist = Math.sqrt(Math.pow(fx - foliageWidth / 2, 2) + Math.pow(fy - foliageHeight / 2, 2));
                    if (dist > foliageWidth / 2.2) return null;
                    const color = (fx + fy * foliageWidth) % 2 === 0 ? '#228B22' : '#006400';
                    return renderBlock(fx, fy + trunkHeight, color);
                })
            )}
             {/* Canopy top */}
             {Array.from({ length: foliageWidth-2 }).map((_, fx) => {
                const color = (fx) % 2 === 0 ? '#228B22' : '#006400';
                return renderBlock(fx+1, trunkHeight + foliageHeight, color);
            })}
        </div>
    );
};
