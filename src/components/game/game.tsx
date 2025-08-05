'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Bird } from './bird';
import { StartScreen } from './start-screen';
import { GameOverScreen } from './game-over-screen';
import { fetchMotivationalMessage } from '@/app/actions';
import { Cloud } from './cloud';
import { DesertBackground, DesertPipe } from './desert-pipe';
import { Pipe } from './pipe';
import { TreePipe } from './tree-pipe';
import { ForestBackground } from './forest-pipe';
import { getGlobalHighScore, setGlobalHighScore } from '@/app/actions';


// Game constants
const GAME_WIDTH = 480;
const GAME_HEIGHT = 640;
const BIRD_SIZE = 40;
const BIRD_X = 80;
const GRAVITY = 0.5;
const JUMP_STRENGTH = -10;
const PIPE_WIDTH = 80;
const PIPE_GAP = 200;
const PIPE_SPEED = 3.5;
const PIPE_INTERVAL = 1400; // ms
const GROUND_HEIGHT = 20;
const NUM_CLOUDS = 5;
const HITBOX_MARGIN = 0; // px

type GameState = 'start' | 'playing' | 'gameOver';

type PipeState = {
  x: number;
  topPipeHeight: number;
  passed: boolean;
};

type CloudState = {
    x: number;
    y: number;
    size: number;
    opacity: number;
    speed: number;
};

type Theme = 'sky' | 'forest' | 'desert';

const getTheme = (score: number): Theme => {
  if (score >= 20) return 'desert';
  if (score >= 10) return 'forest';
  return 'sky';
};

const themeConfig = {
  sky: {
    background: 'from-sky-300 to-primary',
    PipeComponent: Pipe,
    groundStyle: {
        backgroundImage: 'linear-gradient(to right, #228B22 50%, #3CB371 50%)',
        backgroundSize: '40px 100%',
        borderTop: '4px solid #8B4513',
    },
    showClouds: true,
    BackgroundComponent: null,
  },
  forest: {
    background: 'from-slate-400 to-emerald-700',
    PipeComponent: TreePipe,
    groundStyle: {
        backgroundImage: 'linear-gradient(to right, #556B2F 50%, #6B8E23 50%)',
        backgroundSize: '40px 100%',
        borderTop: '4px solid #2F4F4F',
    },
    showClouds: false,
    BackgroundComponent: ForestBackground,
  },
  desert: {
    background: 'from-amber-400 to-orange-600',
    PipeComponent: DesertPipe,
    groundStyle: {
        backgroundImage: 'linear-gradient(to right, #F4A460 50%, #D2B48C 50%)',
        backgroundSize: '40px 100%',
        borderTop: '4px solid #8B4513',
    },
    showClouds: false,
    BackgroundComponent: DesertBackground,
  },
};


const Game = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [birdY, setBirdY] = useState(GAME_HEIGHT / 2 - BIRD_SIZE / 2); // for rendering
  const [pipes, setPipes] = useState<PipeState[]>([]);
  const [clouds, setClouds] = useState<CloudState[]>([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [motivationalMessage, setMotivationalMessage] = useState('');
  const [loadingMessage, setLoadingMessage] = useState(true);
  const [groundX, setGroundX] = useState(0);

  // Refs for game logic to avoid stale state in game loop
  const birdYRef = useRef(birdY);
  const birdVelocityRef = useRef(0);
  const pipesRef = useRef(pipes);
  const cloudsRef = useRef(clouds);
  const scoreRef = useRef(score);
  const gameStateRef = useRef(gameState);
  const gameLoopRef = useRef<number>();
  const lastPipeTimeRef = useRef(0);
  const highScoreRef = useRef(highScore);
  const groundXRef = useRef(groundX);

  // Sync refs with state
  useEffect(() => { birdYRef.current = birdY; }, [birdY]);
  useEffect(() => { pipesRef.current = pipes; }, [pipes]);
  useEffect(() => { cloudsRef.current = clouds; }, [clouds]);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { gameStateRef.current = gameState; }, [gameState]);
  useEffect(() => { highScoreRef.current = highScore; }, [highScore]);
  useEffect(() => { groundXRef.current = groundX; }, [groundX]);
  
  // Load high score from Firestore
  useEffect(() => {
    const fetchHighScore = async () => {
      const hs = await getGlobalHighScore();
      setHighScore(hs);
    };
    fetchHighScore();
  }, []);

  // Initialize clouds
  useEffect(() => {
    const initialClouds = Array.from({ length: NUM_CLOUDS }).map(() => ({
      x: Math.random() * GAME_WIDTH,
      y: Math.random() * (GAME_HEIGHT / 2),
      size: Math.random() * 50 + 50,
      opacity: Math.random() * 0.5 + 0.3,
      speed: Math.random() * 0.3 + 0.1,
    }));
    setClouds(initialClouds);
  }, []);

  const fetchMessage = useCallback(async (situation: 'loading' | 'gameover') => {
    setLoadingMessage(true);
    const message = await fetchMotivationalMessage({ situation });
    setMotivationalMessage(message);
    setLoadingMessage(false);
  }, []);

  const flap = useCallback(() => {
    if (gameStateRef.current === 'playing') {
      birdVelocityRef.current = JUMP_STRENGTH;
    }
  }, []);

  const setGameOver = useCallback(() => {
      if (gameStateRef.current !== 'gameOver') {
          setGameState('gameOver');
          fetchMessage('gameover');
          if (scoreRef.current > highScoreRef.current) {
            setHighScore(scoreRef.current);
            setGlobalHighScore(scoreRef.current);
          }
      }
  }, [fetchMessage]);

  const resetGame = useCallback(() => {
    setGameState('start');
    setBirdY(GAME_HEIGHT / 2 - BIRD_SIZE / 2);
    birdVelocityRef.current = 0;
    setPipes([]);
    setScore(0);
    setGroundX(0);
    lastPipeTimeRef.current = 0;
    fetchMessage('loading');
    const fetchHighScore = async () => {
      const hs = await getGlobalHighScore();
      setHighScore(hs);
    };
    fetchHighScore();
  }, [fetchMessage]);

  const startGame = useCallback(() => {
    setGameState('playing');
  }, []);

  const gameLoop = useCallback(() => {
    if (gameStateRef.current !== 'playing') {
        if(gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
        return;
    }

    const currentTheme = getTheme(scoreRef.current);

    // Cloud movement
    if (themeConfig[currentTheme].showClouds) {
        let newClouds = cloudsRef.current.map(cloud => {
            let newX = cloud.x - cloud.speed;
            if (newX + cloud.size < 0) {
                newX = GAME_WIDTH;
                cloud.y = Math.random() * (GAME_HEIGHT / 2);
            }
            return { ...cloud, x: newX };
        });
        setClouds(newClouds);
    }


    // Ground movement
    setGroundX(gX => (gX - PIPE_SPEED) % 40);

    // Bird physics
    birdVelocityRef.current += GRAVITY;
    birdYRef.current += birdVelocityRef.current;
    setBirdY(birdYRef.current);

    // Collision checks
    const birdTop = birdYRef.current + HITBOX_MARGIN;
    const birdBottom = birdYRef.current + BIRD_SIZE - HITBOX_MARGIN;
    const birdLeft = BIRD_X + HITBOX_MARGIN;
    const birdRight = BIRD_X + BIRD_SIZE - HITBOX_MARGIN;


    if (birdYRef.current >= GAME_HEIGHT - GROUND_HEIGHT - BIRD_SIZE || birdYRef.current <= 0) {
      setGameOver();
      return;
    }

    // Pipe logic
    let newPipes = [...pipesRef.current];
    let newScore = scoreRef.current;
    const now = performance.now();

    // Generate new pipes
    if (now - lastPipeTimeRef.current > PIPE_INTERVAL) {
      const topPipeHeight = Math.random() * (GAME_HEIGHT - PIPE_GAP - 100 - 50) + 50;
      newPipes.push({ x: GAME_WIDTH, topPipeHeight, passed: false });
      lastPipeTimeRef.current = now;
    }

    newPipes = newPipes.map(pipe => {
      const newX = pipe.x - PIPE_SPEED;
      const pipeLeft = newX;
      const pipeRight = newX + PIPE_WIDTH;
      const topPipeBottom = pipe.topPipeHeight;
      const bottomPipeTop = pipe.topPipeHeight + PIPE_GAP;

      // Pipe collision
      if (
        birdRight > pipeLeft &&
        birdLeft < pipeRight &&
        (birdTop < topPipeBottom || birdBottom > bottomPipeTop)
      ) {
        setGameOver();
      }
      // Score
      if (!pipe.passed && newX + PIPE_WIDTH < BIRD_X) {
        newScore++;
        return { ...pipe, x: newX, passed: true };
      }
      return { ...pipe, x: newX };
    }).filter(p => p.x > -PIPE_WIDTH);
    
    setPipes(newPipes);
    if (newScore !== scoreRef.current) {
        setScore(newScore);
    }
    
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [setGameOver]);

  useEffect(() => {
    const handleAction = () => {
      if (gameStateRef.current === 'start') {
        startGame();
      } else if (gameStateRef.current === 'playing') {
        flap();
      }
    };
    
    const handleKeyPress = (e: KeyboardEvent) => { if (e.code === 'Space' || e.key === ' ') handleAction(); };
    window.addEventListener('keydown', handleKeyPress);
    window.addEventListener('mousedown', handleAction);
    window.addEventListener('touchstart', handleAction);
    
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      window.removeEventListener('mousedown', handleAction);
      window.removeEventListener('touchstart', handleAction);
    };
  }, [flap, startGame]);

  useEffect(() => {
    if (gameState === 'playing') {
      lastPipeTimeRef.current = performance.now();
      birdYRef.current = GAME_HEIGHT / 2 - BIRD_SIZE / 2;
      setBirdY(GAME_HEIGHT / 2 - BIRD_SIZE / 2);
      birdVelocityRef.current = 0;
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    } else {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameState, gameLoop]);

  useEffect(() => {
    if (gameState === 'start') {
        fetchMessage('loading');
    }
  }, [gameState, fetchMessage]);


  const birdRotation = Math.min(Math.max(-20, birdVelocityRef.current * 4), 90);
  const activeTheme = getTheme(score);
  const { PipeComponent, background, groundStyle, showClouds, BackgroundComponent } = themeConfig[activeTheme];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-b ${background} shadow-2xl rounded-lg border-4 border-foreground/10 select-none transition-all duration-1000 ease-in-out`}
      style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      role="application"
      aria-label="Brave Bird Game"
    >
      {BackgroundComponent && <BackgroundComponent />}
      {showClouds && clouds.map((cloud, index) => (
        <Cloud
          key={index}
          x={cloud.x}
          y={cloud.y}
          size={cloud.size}
          opacity={cloud.opacity}
          speed={cloud.speed}
        />
      ))}

      <div className="absolute top-5 left-1/2 -translate-x-1/2 text-6xl font-extrabold text-primary-foreground/70 z-10" style={{textShadow: '3px 3px 6px rgba(0,0,0,0.2)'}}>
        {gameState === 'playing' && score}
      </div>

      <Bird y={birdY} rotation={birdRotation} x={BIRD_X} size={BIRD_SIZE} />
      {pipes.map((pipe, index) => (
        <PipeComponent
          key={index}
          x={pipe.x}
          topPipeHeight={pipe.topPipeHeight}
          pipeWidth={PIPE_WIDTH}
          gap={PIPE_GAP}
          gameHeight={GAME_HEIGHT}
        />
      ))}
      
      <div 
        className="absolute bottom-0 w-full z-10"
        style={{ 
          height: GROUND_HEIGHT,
          backgroundImage: groundStyle.backgroundImage,
          backgroundSize: groundStyle.backgroundSize,
          borderTop: groundStyle.borderTop,
          backgroundPositionX: `${groundX}px`,
          willChange: 'background-position-x'
        }}
        aria-hidden="true"
      />
      
      {gameState === 'start' && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/20">
          <StartScreen onStart={startGame} message={motivationalMessage} loadingMessage={loadingMessage} />
        </div>
      )}

      {gameState === 'gameOver' && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/20">
          <GameOverScreen onRestart={resetGame} score={score} highScore={highScore} message={motivationalMessage} loadingMessage={loadingMessage} />
        </div>
      )}
    </div>
  );
};
export default Game;
