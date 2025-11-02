'use client';
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { buddhistQuotes } from '@/lib/quotes';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [quote, setQuote] = useState({ text: '', author: '' });

  const getDailyQuote = () => {
    const today = new Date().toDateString();
    // Simple pseudo-randomness based on date string to get a consistent quote for the day.
    const index =
      today.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) %
      buddhistQuotes.length;
    return buddhistQuotes[index];
  };

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * buddhistQuotes.length);
    setQuote(buddhistQuotes[randomIndex]);
  };

  useEffect(() => {
    setQuote(getDailyQuote());
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]">
      <Card className="w-full max-w-2xl text-center shadow-lg bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-primary">
            Daily Wisdom
          </CardTitle>
        </CardHeader>
        <CardContent>
          <blockquote className="text-2xl font-body italic my-6">
            <p>"{quote.text}"</p>
          </blockquote>
          <p className="text-lg font-semibold text-muted-foreground">
            - {quote.author}
          </p>
          <Button
            variant="ghost"
            size="icon"
            onClick={getRandomQuote}
            className="mt-8 text-muted-foreground hover:text-primary"
            aria-label="Get a new quote"
          >
            <RefreshCw className="h-5 w-5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
