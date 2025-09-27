import { Card } from '@/components/StudySession';
import { Button } from '@/components/ui/button';
import { BookOpen, Play, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Deck {
  name: string;
  description: string;
  cards: Card[];
}

interface DeckSelectorProps {
  decks: Record<string, Deck>;
  onSelectDeck: (cards: Card[]) => void;
  className?: string;
}

export const DeckSelector = ({ decks, onSelectDeck, className }: DeckSelectorProps) => {
  return (
    <div className={cn("space-y-6", className)}>
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
          FlashMind
        </h1>
        <p className="text-muted-foreground">
          Master any subject with spaced repetition
        </p>
      </div>

      <div className="grid gap-4 max-w-2xl mx-auto">
        {Object.entries(decks).map(([key, deck]) => (
          <div
            key={key}
            className="group p-6 rounded-xl border bg-card hover:shadow-lg transition-all duration-300 hover:border-primary/50"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold">{deck.name}</h3>
                </div>
                <p className="text-muted-foreground text-sm">{deck.description}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {deck.cards.length} cards
                  </div>
                </div>
              </div>
              
              <Button
                onClick={() => onSelectDeck(deck.cards)}
                className="ml-4 group-hover:scale-105 transition-transform"
                size="sm"
              >
                <Play className="w-4 h-4 mr-1" />
                Study
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center text-sm text-muted-foreground">
        <p>🧠 Uses spaced repetition algorithm for optimal learning</p>
      </div>
    </div>
  );
};