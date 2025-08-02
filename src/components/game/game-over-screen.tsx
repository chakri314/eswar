import { RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GameOverScreenProps {
  onRestart: () => void;
  score: number;
  highScore: number;
  message: string;
  loadingMessage: boolean;
}

export const GameOverScreen = ({ onRestart, score, highScore, message, loadingMessage }: GameOverScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-card/80 backdrop-blur-sm rounded-lg shadow-xl animate-in fade-in zoom-in-95">
      <h2 className="text-5xl font-bold text-destructive font-headline mb-2">Game Over</h2>
      <div className="flex justify-around w-full mb-4">
        <div className="text-center">
          <p className="text-xl text-foreground">Score</p>
          <p className="text-3xl font-bold">{score}</p>
        </div>
        <div className="text-center">
          <p className="text-xl text-foreground">Best</p>
          <p className="text-3xl font-bold">{highScore}</p>
        </div>
      </div>
       <div className="h-16 flex items-center justify-center mb-6">
        {loadingMessage ? (
           <div className="animate-pulse text-foreground/80">Thinking of what to say...</div>
        ) : (
          <p className="text-lg text-foreground/90 italic">"{message}"</p>
        )}
      </div>
      <Button onClick={onRestart} size="lg" className="shadow-lg">
        <RotateCw className="mr-2 h-6 w-6" />
        Restart
      </Button>
    </div>
  );
};
