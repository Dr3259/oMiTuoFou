import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { buddhistFigures } from '@/lib/buddhist-figures';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function FiguresPage() {
  const figuresImage = PlaceHolderImages.find(
    (p) => p.id === 'figures-page-image'
  );
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">佛学人物</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          了解佛教中重要人物的事迹与教诲。
        </p>
      </div>
      {figuresImage && (
        <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
          <Image
            src={figuresImage.imageUrl}
            alt={figuresImage.description}
            fill
            className="object-cover"
            data-ai-hint={figuresImage.imageHint}
            sizes="100vw"
          />
        </div>
      )}

      <Accordion type="single" collapsible className="w-full">
        {buddhistFigures.map((figure) => {
          const figureImage = PlaceHolderImages.find(
            (p) => p.id === figure.imageId
          );
          return (
            <AccordionItem value={figure.name} key={figure.name}>
              <AccordionTrigger className="font-headline text-2xl hover:no-underline">
                {figure.name}
              </AccordionTrigger>
              <AccordionContent className="space-y-6 text-base">
                <div className="grid gap-6 md:grid-cols-3">
                  <div className="space-y-4 md:col-span-2">
                    <p className="text-lg text-muted-foreground">
                      {figure.description}
                    </p>
                    {figureImage && (
                      <div className="relative aspect-square overflow-hidden rounded-lg shadow-md md:hidden">
                        <Image
                          src={figureImage.imageUrl}
                          alt={figureImage.description}
                          fill
                          className="object-cover"
                          data-ai-hint={figureImage.imageHint}
                          sizes="100vw"
                        />
                      </div>
                    )}
                     <div className="space-y-4">
                      {figure.stories.map((story) => (
                        <div key={story.title}>
                          <h3 className="font-headline text-xl font-semibold">
                            {story.title}
                          </h3>
                          <p className="mt-2 text-foreground/90">
                            {story.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {figureImage && (
                    <div className="relative hidden aspect-square overflow-hidden rounded-lg shadow-md md:block">
                      <Image
                        src={figureImage.imageUrl}
                        alt={figureImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={figureImage.imageHint}
                        sizes="33vw"
                      />
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
