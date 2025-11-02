import { SummarizerForm } from './summarizer-form';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SummarizerPage() {
  const summarizerImage = PlaceHolderImages.find(
    (p) => p.id === 'summarizer-page-image'
  );
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          教义摘要器
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          在下方粘贴佛经文本，即可获得英文或简体中文的简明摘要。
        </p>
      </div>
      {summarizerImage && (
          <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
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
