import { SummarizerForm } from './summarizer-form';

export default function SummarizerPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Teachings Summarizer
        </h1>
        <p className="text-muted-foreground">
          Paste a Buddhist text below to receive a concise summary in English or
          Simplified Chinese.
        </p>
      </div>
      <SummarizerForm />
    </div>
  );
}
