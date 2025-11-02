import { SummarizerForm } from './summarizer-form';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SummarizerPage() {
  const summarizerImage = PlaceHolderImages.find(
    (p) => p.id === 'summarizer-page-image'
  );
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          教义摘要器
        </h1>
        <p className="text-muted-foreground">
          在下方粘贴佛经文本，即可获得英文或简体中文的简明摘要。
        </p>
      </div>
      {summarizerImage && (
          <div className="relative aspect-video overflow-hidden rounded-lg">
            <Image
              src={summarizerImage.imageUrl}
              alt={summarizerImage.description}
              fill
              className="object-cover"
              data-ai-hint={summarizerImage.imageHint}
              sizes="100vw"
            />
          </div>
        )}
      <SummarizerForm />
    </div>
  );
}
