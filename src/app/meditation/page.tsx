import { MeditationTimer } from './meditation-timer';

export default function MeditationPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">冥想计时器</h1>
        <p className="text-muted-foreground">
          找到你内心的平静。选择一个时长，选择一个声音，然后开始你的练习。
        </p>
      </div>
      <MeditationTimer />
    </div>
  );
}
