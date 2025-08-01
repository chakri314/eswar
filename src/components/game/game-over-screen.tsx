import { RotateCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface GameOverScreenProps {
  onRestart: () => void;
  score: number;
  message: string;
  loadingMessage: boolean;
}

export const GameOverScreen = ({ onRestart, score, message, loadingMessage }: GameOverScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-card/80 backdrop-blur-sm rounded-lg shadow-xl animate-in fade-in zoom-in-95">
      <h2 className="text-5xl font-bold text-destructive font-headline mb-2">Game Over</h2>
      <p className="text-2xl text-foreground mb-4">Your Score: <span className="font-bold">{score}</span></p>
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
