import { useState } from 'react';
import { DeckSelector } from '@/components/DeckSelector';
import { StudySession, Card } from '@/components/StudySession';
import { sampleDecks } from '@/data/sampleCards';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const Index = () => {
  const [currentDeck, setCurrentDeck] = useState<Card[] | null>(null);
  const [isStudying, setIsStudying] = useState(false);

  const handleSelectDeck = (cards: Card[]) => {
    setCurrentDeck(cards);
    setIsStudying(true);
  };

  const handleBackToDeckSelector = () => {
    setCurrentDeck(null);
    setIsStudying(false);
  };

  const handleSessionComplete = (results: { correct: number; total: number }) => {
    console.log('Session completed:', results);
    // Could show completion statistics here
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {isStudying && currentDeck ? (
          <div className="space-y-6">
            {/* Back button */}
            <div className="flex items-center">
              <Button
                variant="ghost"
                onClick={handleBackToDeckSelector}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Decks
              </Button>
            </div>

            {/* Study Session */}
            <StudySession
              cards={currentDeck}
              onSessionComplete={handleSessionComplete}
            />
          </div>
        ) : (
          <DeckSelector
            decks={sampleDecks}
            onSelectDeck={handleSelectDeck}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
