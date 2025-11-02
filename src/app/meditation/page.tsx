import { MeditationTimer } from './meditation-timer';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function MeditationPage() {
  const meditationImage = PlaceHolderImages.find(
    (p) => p.id === 'meditation-page-image'
  );
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">冥想计时器</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          找到你内心的平静。选择一个时长，选择一个声音，然后开始你的练习。
        </p>
      </div>
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <MeditationTimer />
        {meditationImage && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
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
