import { DictionaryClient } from './dictionary-client';
import { buddhistDictionary } from '@/lib/dictionary';

export default function DictionaryPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">佛教词典</h1>
        <p className="text-muted-foreground">
          查找佛教术语和概念的含义。
        </p>
      </div>
      <DictionaryClient dictionary={buddhistDictionary} />
    </div>
  );
}
