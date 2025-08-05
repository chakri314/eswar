import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface StartScreenProps {
  onStart: () => void;
  message: string;
  loadingMessage: boolean;
}

export const StartScreen = ({ onStart, message, loadingMessage }: StartScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-card/80 backdrop-blur-sm rounded-lg shadow-xl animate-in fade-in zoom-in-95">
      <h1 className="text-7xl font-bold text-primary font-headline mb-4" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>Brave Bird</h1>
      <div className="h-16 flex items-center justify-center mb-6">
        {loadingMessage ? (
          <div className="animate-pulse text-foreground/80">Thinking of a good quote...</div>
        ) : (
          <p className="text-lg text-foreground/90 italic">"{message}"</p>
        )}
      </div>
      <Button onClick={onStart} size="lg" className="shadow-lg">
        <Play className="mr-2 h-6 w-6" />
        Start Game
      </Button>
      <div className="mt-8 text-sm text-muted-foreground">
        <p>Click or Press Space to Flap</p>
        <p className="mt-2">The bird shouldn't touch the pipes</p>
      </div>
    </div>
  );
};
