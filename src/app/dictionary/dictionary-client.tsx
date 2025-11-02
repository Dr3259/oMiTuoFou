'use client';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Search } from 'lucide-react';

type DictionaryEntry = {
  term: string;
  definition: string;
};

type DictionaryClientProps = {
  dictionary: DictionaryEntry[];
};

export function DictionaryClient({ dictionary }: DictionaryClientProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDictionary = dictionary.filter((entry) =>
    entry.term.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for a term..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search dictionary"
        />
      </div>

      <Accordion type="single" collapsible className="w-full">
        {filteredDictionary.map((entry) => (
          <AccordionItem value={entry.term} key={entry.term}>
            <AccordionTrigger className="font-headline text-lg hover:no-underline">
              {entry.term}
            </AccordionTrigger>
            <AccordionContent className="text-base">
              {entry.definition}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {filteredDictionary.length === 0 && (
        <p className="text-center text-muted-foreground">
          No terms found for "{searchTerm}".
        </p>
      )}
    </div>
  );
}
