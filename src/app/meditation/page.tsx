import { MeditationTimer } from './meditation-timer';

export default function MeditationPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Meditation Timer</h1>
        <p className="text-muted-foreground">
          Find your inner peace. Select a duration, choose a sound, and begin
          your practice.
        </p>
      </div>
      <MeditationTimer />
    </div>
  );
}
