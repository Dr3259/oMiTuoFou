import { DictionaryClient } from './dictionary-client';
import { buddhistDictionary } from '@/lib/dictionary';

export default function DictionaryPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Buddhist Dictionary</h1>
        <p className="text-muted-foreground">
          Look up the meaning of Buddhist terms and concepts.
        </p>
      </div>
      <DictionaryClient dictionary={buddhistDictionary} />
    </div>
  );
}
