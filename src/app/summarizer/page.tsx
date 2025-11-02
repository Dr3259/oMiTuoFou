import { SummarizerForm } from './summarizer-form';

export default function SummarizerPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          教义摘要器
        </h1>
        <p className="text-muted-foreground">
          在下方粘贴佛经文本，即可获得英文或简体中文的简明摘要。
        </p>
      </div>
      <SummarizerForm />
    </div>
  );
}
