import { DictionaryClient } from './dictionary-client';
import { buddhistDictionary } from '@/lib/dictionary';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DictionaryPage() {
  const dictionaryImage = PlaceHolderImages.find(
    (p) => p.id === 'dictionary-page-image'
  );
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">佛教词典</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          查找佛教术语和概念的含义。
        </p>
      </div>
       {dictionaryImage && (
          <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
            <Image
              src={dictionaryImage.imageUrl}
              alt={dictionaryImage.description}
              fill
              className="object-cover"
              data-ai-hint={dictionaryImage.imageHint}
              sizes="100vw"
            />
          </div>
        )}
      <DictionaryClient dictionary={buddhistDictionary} />
    </div>
  );
}
