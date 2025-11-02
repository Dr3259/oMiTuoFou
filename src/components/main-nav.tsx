'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Home,
  BookText,
  BrainCircuit,
  HeartHandshake,
  Music,
} from 'lucide-react';
import { LotusIcon } from '@/components/icons';

const links = [
  { href: '/', label: '主页', icon: Home },
  { href: '/meditation', label: '冥想', icon: Music },
  { href: '/summarizer', label: '教义', icon: BookText },
  { href: '/dictionary', label: '词典', icon: BrainCircuit },
  { href: '/donate', label: '捐赠', icon: HeartHandshake },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2">
          <LotusIcon className="h-8 w-8 text-primary" />
          <div className="group-data-[collapsible=icon]:hidden">
            <h1 className="font-headline text-xl font-semibold">
              觉悟之路
            </h1>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} passHref legacyBehavior>
                <SidebarMenuButton
                  isActive={pathname === link.href}
                  tooltip={link.label}
                >
                  <link.icon className="h-5 w-5" />
                  <span>{link.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
