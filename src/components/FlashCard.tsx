import { useState } from 'react';
import { cn } from '@/lib/utils';

interface FlashCardProps {
  front: string;
  back: string;
  onAnswer?: (difficulty: 'again' | 'hard' | 'good' | 'easy') => void;
  showControls?: boolean;
  className?: string;
}

export const FlashCard = ({ front, back, onAnswer, showControls = true, className }: FlashCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleAnswer = (difficulty: 'again' | 'hard' | 'good' | 'easy') => {
    onAnswer?.(difficulty);
    setIsFlipped(false); // Reset for next card
  };

  return (
    <div className={cn("flex flex-col items-center gap-6", className)}>
      {/* Flashcard */}
      <div 
        className={cn("flashcard", isFlipped && "flipped")}
        onClick={handleFlip}
      >
        {/* Front of card */}
        <div className="flashcard-face">
          <div className="text-lg font-medium text-card-foreground">
            {front}
          </div>
        </div>
        
        {/* Back of card */}
        <div className="flashcard-face back">
          <div className="text-lg font-medium text-card-foreground">
            {back}
          </div>
        </div>
      </div>

      {/* Study Controls */}
      {showControls && isFlipped && (
        <div className="flex gap-3 animate-in fade-in duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnswer('again');
            }}
            className="study-button again"
          >
            Again
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnswer('hard');
            }}
            className="study-button hard"
          >
            Hard
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnswer('good');
            }}
            className="study-button good"
          >
            Good
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAnswer('easy');
            }}
            className="study-button easy"
          >
            Easy
          </button>
        </div>
      )}
      
      {/* Click hint when not flipped */}
      {!isFlipped && (
        <p className="text-sm text-muted-foreground animate-pulse">
          Click card to reveal answer
        </p>
      )}
    </div>
  );
};