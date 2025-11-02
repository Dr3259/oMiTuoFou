import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Heart } from 'lucide-react';

const donationAmounts = [5, 10, 25, 50];

export default function DonatePage() {
  const donationImage = PlaceHolderImages.find(
    (p) => p.id === 'donation-page-image'
  );

  return (
    <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
      <div className="space-y-4">
        <h1 className="text-3xl font-headline font-bold">
          支持觉悟之路
        </h1>
        <p className="text-lg text-muted-foreground">
          您的慷慨帮助我们为每个人维持这个充满和平与智慧的空间。
        </p>
        <p>
          觉悟之路是一个免费资源，所有寻求指导和宁静的人都可以使用。我们是一个小团队，致力于整理教义、开发有用的工具，并确保该平台仍然是一个宁静且易于访问的庇护所。
        </p>
        <p>
          您的贡献，无论大小，都直接支持我们的运营成本，并使我们能够继续我们的使命。感谢您成为我们社区的一员。
        </p>

        {donationImage && (
          <div className="relative mt-6 aspect-video overflow-hidden rounded-lg">
            <Image
              src={donationImage.imageUrl}
              alt={donationImage.description}
              fill
              className="object-cover"
              data-ai-hint={donationImage.imageHint}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        )}
      </div>

      <Card className="flex flex-col justify-center self-start">
        <CardHeader>
          <CardTitle className="font-headline">进行捐赠</CardTitle>
          <CardDescription>
            选择一个金额或输入自定义金额。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {donationAmounts.map((amount) => (
              <Button
                key={amount}
                variant="outline"
                size="lg"
                className="text-lg"
              >
                ${amount}
              </Button>
            ))}
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted-foreground">
              $
            </span>
            <Input
              type="number"
              placeholder="自定义"
              className="pl-7 text-lg"
              aria-label="自定义捐赠金额"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" size="lg">
            <Heart className="mr-2 h-5 w-5" />
            安全捐赠
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
