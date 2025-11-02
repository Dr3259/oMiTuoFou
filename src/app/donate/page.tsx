import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Heart } from 'lucide-react';

const donationAmounts = [5, 10, 25, 50];

export default function DonatePage() {
  const donationImage = PlaceHolderImages.find(
    (p) => p.id === 'donation-page-image'
  );

  return (
    <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
      <div className="space-y-4">
        <h1 className="text-3xl font-headline font-bold">
          Support Enlightenment Path
        </h1>
        <p className="text-lg text-muted-foreground">
          Your generosity helps us maintain this space of peace and wisdom for
          everyone.
        </p>
        <p>
          Enlightenment Path is a free resource, available to all who seek
          guidance and tranquility. We are a small team dedicated to curating
          teachings, developing helpful tools, and ensuring the platform remains a
          serene and accessible sanctuary.
        </p>
        <p>
          Your contribution, no matter the size, directly supports our
          operational costs and allows us to continue our mission. Thank you for
          being a part of our community.
        </p>

        {donationImage && (
          <div className="relative mt-6 aspect-video overflow-hidden rounded-lg">
            <Image
              src={donationImage.imageUrl}
              alt={donationImage.description}
              fill
              className="object-cover"
              data-ai-hint={donationImage.imageHint}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        )}
      </div>

      <Card className="flex flex-col justify-center self-start">
        <CardHeader>
          <CardTitle className="font-headline">Make a Donation</CardTitle>
          <CardDescription>
            Choose an amount or enter a custom one.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {donationAmounts.map((amount) => (
              <Button
                key={amount}
                variant="outline"
                size="lg"
                className="text-lg"
              >
                ${amount}
              </Button>
            ))}
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted-foreground">
              $
            </span>
            <Input
              type="number"
              placeholder="Custom"
              className="pl-7 text-lg"
              aria-label="Custom donation amount"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" size="lg">
            <Heart className="mr-2 h-5 w-5" />
            Donate Securely
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
