'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Bird } from './bird';
import { Pipe } from './pipe';
import { StartScreen } from './start-screen';
import { GameOverScreen } from './game-over-screen';
import { fetchMotivationalMessage } from '@/app/actions';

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

type GameState = 'start' | 'playing' | 'gameOver';

type PipeState = {
  x: number;
  topPipeHeight: number;
  passed: boolean;
};

const Game = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [birdY, setBirdY] = useState(GAME_HEIGHT / 2 - BIRD_SIZE / 2); // for rendering
  const [pipes, setPipes] = useState<PipeState[]>([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [motivationalMessage, setMotivationalMessage] = useState('');
  const [loadingMessage, setLoadingMessage] = useState(true);

  // Refs for game logic to avoid stale state in game loop
  const birdYRef = useRef(birdY);
  const birdVelocityRef = useRef(0);
  const pipesRef = useRef(pipes);
  const scoreRef = useRef(score);
  const gameStateRef = useRef(gameState);
  const gameLoopRef = useRef<number>();
  const lastPipeTimeRef = useRef(0);
  const highScoreRef = useRef(highScore);

  // Sync refs with state
  useEffect(() => { birdYRef.current = birdY; }, [birdY]);
  useEffect(() => { pipesRef.current = pipes; }, [pipes]);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { gameStateRef.current = gameState; }, [gameState]);
  useEffect(() => { highScoreRef.current = highScore; }, [highScore]);
  
  // Load high score from local storage
  useEffect(() => {
    const savedHighScore = localStorage.getItem('floppyBirdHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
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
            localStorage.setItem('floppyBirdHighScore', scoreRef.current.toString());
          }
      }
  }, [fetchMessage]);

  const resetGame = useCallback(() => {
    setGameState('start');
    setBirdY(GAME_HEIGHT / 2 - BIRD_SIZE / 2);
    birdVelocityRef.current = 0;
    setPipes([]);
    setScore(0);
    lastPipeTimeRef.current = 0;
    fetchMessage('loading');
  }, [fetchMessage]);

  const startGame = useCallback(() => {
      setGameState('playing');
  }, []);

  const gameLoop = useCallback(() => {
    if (gameStateRef.current !== 'playing') return;

    // Bird physics
    birdVelocityRef.current += GRAVITY;
    birdYRef.current += birdVelocityRef.current;
    setBirdY(birdYRef.current);

    // Collision checks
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
      // Pipe collision
      if (
        BIRD_X < newX + PIPE_WIDTH &&
        BIRD_X + BIRD_SIZE > newX &&
        (birdYRef.current < pipe.topPipeHeight || birdYRef.current + BIRD_SIZE > pipe.topPipeHeight + PIPE_GAP)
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
    
    const handleKeyPress = (e: KeyboardEvent) => { if (e.code === 'Space') handleAction(); };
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

  return (
    <div
      className="relative overflow-hidden bg-gradient-to-b from-sky-300 to-primary shadow-2xl rounded-lg border-4 border-foreground/10 select-none"
      style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      role="application"
      aria-label="Floppy Bird Game"
    >
      <div className="absolute top-5 left-1/2 -translate-x-1/2 text-6xl font-extrabold text-primary-foreground/70 z-10" style={{textShadow: '3px 3px 6px rgba(0,0,0,0.2)'}}>
        {score}
      </div>

      <Bird y={birdY} rotation={birdRotation} x={BIRD_X} size={BIRD_SIZE} />
      {pipes.map((pipe, index) => (
        <Pipe
          key={index}
          x={pipe.x}
          topPipeHeight={pipe.topPipeHeight}
          pipeWidth={PIPE_WIDTH}
          gap={PIPE_GAP}
          gameHeight={GAME_HEIGHT}
        />
      ))}
      
      <div 
        className="absolute bottom-0 w-full" 
        style={{ 
          height: GROUND_HEIGHT,
          backgroundColor: '#D2691E',
          borderTop: '4px solid #8B4513'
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
