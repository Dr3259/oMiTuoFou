import { MeditationTimer } from './meditation-timer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function MeditationPage() {
  const meditationImage = PlaceHolderImages.find(
    (p) => p.id === 'meditation-page-image'
  );
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">冥想计时器</h1>
        <p className="text-muted-foreground">
          找到你内心的平静。选择一个时长，选择一个声音，然后开始你的练习。
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <MeditationTimer />
        {meditationImage && (
          <div className="relative aspect-video overflow-hidden rounded-lg self-center">
            <Image
              src={meditationImage.imageUrl}
              alt={meditationImage.description}
              fill
              className="object-cover"
              data-ai-hint={meditationImage.imageHint}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        )}
      </div>
    </div>
  );
}
