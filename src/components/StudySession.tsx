import { useState, useEffect } from 'react';
import { FlashCard } from './FlashCard';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { RotateCcw, BookOpen } from 'lucide-react';

export interface Card {
  id: string;
  front: string;
  back: string;
  interval: number; // days until next review
  repetitions: number;
  easeFactor: number;
}

interface StudySessionProps {
  cards: Card[];
  onSessionComplete?: (results: { correct: number; total: number }) => void;
}

export const StudySession = ({ cards, onSessionComplete }: StudySessionProps) => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [studiedCards, setStudiedCards] = useState<Card[]>([]);
  const [sessionStats, setSessionStats] = useState({ again: 0, hard: 0, good: 0, easy: 0 });
  const [isComplete, setIsComplete] = useState(false);

  const currentCard = cards[currentCardIndex];
  const progress = ((currentCardIndex) / cards.length) * 100;

  // Simple spaced repetition algorithm (SM-2 inspired)
  const calculateNextReview = (card: Card, quality: number): Card => {
    let { interval, repetitions, easeFactor } = card;

    if (quality >= 3) {
      if (repetitions === 0) {
        interval = 1;
      } else if (repetitions === 1) {
        interval = 6;
      } else {
        interval = Math.round(interval * easeFactor);
      }
      repetitions += 1;
    } else {
      repetitions = 0;
      interval = 1;
    }

    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    easeFactor = Math.max(1.3, easeFactor);

    return { ...card, interval, repetitions, easeFactor };
  };

  const handleAnswer = (difficulty: 'again' | 'hard' | 'good' | 'easy') => {
    const qualityMap = { again: 0, hard: 2, good: 3, easy: 5 };
    const quality = qualityMap[difficulty];
    
    const updatedCard = calculateNextReview(currentCard, quality);
    setStudiedCards(prev => [...prev, updatedCard]);
    
    setSessionStats(prev => ({
      ...prev,
      [difficulty]: prev[difficulty] + 1
    }));

    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    } else {
      setIsComplete(true);
      const correctAnswers = sessionStats.good + sessionStats.easy + 1; // +1 for current answer if good/easy
      onSessionComplete?.({ correct: correctAnswers, total: cards.length });
    }
  };

  const resetSession = () => {
    setCurrentCardIndex(0);
    setStudiedCards([]);
    setSessionStats({ again: 0, hard: 0, good: 0, easy: 0 });
    setIsComplete(false);
  };

  if (isComplete) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <div className="animate-bounce-in">
          <BookOpen className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Session Complete!</h2>
          <p className="text-muted-foreground mb-6">
            You studied {cards.length} cards
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 w-full max-w-md">
          <div className="p-4 rounded-lg bg-card border">
            <div className="text-2xl font-bold text-green-400">{sessionStats.good + sessionStats.easy}</div>
            <div className="text-sm text-muted-foreground">Got Right</div>
          </div>
          <div className="p-4 rounded-lg bg-card border">
            <div className="text-2xl font-bold text-red-400">{sessionStats.again + sessionStats.hard}</div>
            <div className="text-sm text-muted-foreground">Need Review</div>
          </div>
        </div>

        <Button onClick={resetSession} className="gap-2">
          <RotateCcw className="w-4 h-4" />
          Study Again
        </Button>
      </div>
    );
  }

  if (!currentCard) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-2xl font-bold mb-4">No cards to study</h2>
        <p className="text-muted-foreground">Add some flashcards to get started!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-6 animate-fade-in">
      {/* Progress */}
      <div className="w-full max-w-md space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Card {currentCardIndex + 1} of {cards.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Flashcard */}
      <FlashCard
        front={currentCard.front}
        back={currentCard.back}
        onAnswer={handleAnswer}
        className="animate-slide-up"
      />
    </div>
  );
};