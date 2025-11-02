'use client';
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { buddhistQuotes } from '@/lib/quotes';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages, ImagePlaceholder } from '@/lib/placeholder-images';

export default function Home() {
  const [quote, setQuote] = useState({ text: '', author: '' });
  const [bgImage, setBgImage] = useState<ImagePlaceholder | undefined>(undefined);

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
    // Select a random background image on the client side
    const randomImageIndex = Math.floor(Math.random() * PlaceHolderImages.length);
    setBgImage(PlaceHolderImages[randomImageIndex]);
  }, []);

  return (
    <div className="relative flex min-h-[calc(100vh-12rem)] flex-col items-center justify-center rounded-xl">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover -z-10 rounded-lg"
          data-ai-hint={bgImage.imageHint}
          priority
        />
      )}
      <Card className="w-full max-w-2xl bg-card/80 text-center shadow-xl backdrop-blur-sm dark:bg-card/60">
        <CardHeader>
          <CardTitle className="font-headline text-3xl font-semibold text-primary">
            每日智慧
          </CardTitle>
        </CardHeader>
        <CardContent>
          <blockquote className="my-6 text-2xl font-body italic">
            <p>"{quote.text}"</p>
          </blockquote>
          <p className="text-lg text-muted-foreground">
            - {quote.author}
          </p>
          <Button
            variant="ghost"
            size="icon"
            onClick={getRandomQuote}
            className="mt-8 text-muted-foreground hover:text-primary"
            aria-label="获取新名言"
          >
            <RefreshCw className="h-5 w-5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
