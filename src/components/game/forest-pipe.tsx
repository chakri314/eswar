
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
    const trunkWidth = height * 0.1;
    const trunkHeight = height * 0.4;
    const foliageWidth = height * 0.6;
    const foliageHeight = height * 0.7;

    return (
        <div className="absolute" style={{ left: `${x}px`, bottom: `${y}px`, width: `${foliageWidth}px`, height: `${height}px` }}>
            {/* Trunk */}
            <div
                className="absolute bottom-0"
                style={{
                    left: `calc(50% - ${trunkWidth / 2}px)`,
                    width: `${trunkWidth}px`,
                    height: `${trunkHeight}px`,
                    backgroundColor: '#5D4037',
                    borderRadius: '2px',
                }}
            />
            {/* Foliage */}
            <div
                className="absolute bottom-0"
                style={{
                    left: `calc(50% - ${foliageWidth / 2}px)`,
                    bottom: `${trunkHeight * 0.8}px`,
                    width: `${foliageWidth}px`,
                    height: `${foliageHeight}px`,
                    backgroundColor: '#2E7D32',
                    borderRadius: '50% 50% 30% 30% / 60% 60% 40% 40%',
                    transformOrigin: 'bottom center',
                }}
            >
                <div
                    className="absolute"
                    style={{
                        top: '-10%',
                        left: '10%',
                        width: '80%',
                        height: '100%',
                        backgroundColor: '#388E3C',
                        borderRadius: '50% 50% 40% 40% / 70% 70% 30% 30%',
                        transform: 'rotate(5deg)',
                    }}
                />
                 <div
                    className="absolute"
                    style={{
                        top: '-5%',
                        left: '5%',
                        width: '90%',
                        height: '95%',
                        backgroundColor: '#43A047',
                        borderRadius: '50%',
                        transform: 'rotate(-3deg)',
                    }}
                />
            </div>
        </div>
    );
};
