'use client';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LotusIcon } from './icons';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { useState } from 'react';


const links = [
  { href: '/', label: '主页' },
  { href: '/meditation', label: '冥想' },
  { href: '/summarizer', label: '教义' },
  { href: '/dictionary', label: '词典' },
  { href: '/figures', label: '佛学人物' },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  const MobileNav = () => (
     <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu />
          <span className="sr-only">打开菜单</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px]">
        <nav className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <LotusIcon className="h-6 w-6 text-primary" />
            <span className="font-semibold sm:inline-block">觉悟之路</span>
          </Link>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                'text-lg font-medium text-muted-foreground transition-colors hover:text-foreground',
                pathname === link.href && 'text-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );

  const DesktopNav = () => (
    <nav className="hidden items-center gap-6 text-sm md:flex">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            'text-muted-foreground transition-colors hover:text-foreground',
            pathname === link.href && 'text-foreground'
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="hidden items-center gap-2 md:flex">
            <LotusIcon className="h-6 w-6 text-primary" />
            <span className="font-semibold sm:inline-block">觉悟之路</span>
          </Link>
           <div className="hidden md:block">
             <DesktopNav />
           </div>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <MobileNav />
        </div>
         <div className="hidden items-center gap-4 md:flex">
          <Link href="/donate">
            <Button>捐赠</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
