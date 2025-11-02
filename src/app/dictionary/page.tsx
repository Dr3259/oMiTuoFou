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
      <div>
        <h1 className="text-3xl font-headline font-bold">佛教词典</h1>
        <p className="text-muted-foreground">
          查找佛教术语和概念的含义。
        </p>
      </div>
       {dictionaryImage && (
          <div className="relative aspect-video overflow-hidden rounded-lg">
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
