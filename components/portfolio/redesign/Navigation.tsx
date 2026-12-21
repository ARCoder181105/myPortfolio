'use client';

import { useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const resume = portfolioConfig.personal.resume;

  return (
    <header className="sticky top-0 z-50 bg-paper">
      <div className="page-shell flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center font-display text-[1.625rem] font-extrabold leading-none tracking-[-0.035em] text-ink sm:text-[1.75rem]"
        >
          Aditya Rana
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-ink-soft transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Button
            asChild
            className="h-11 rounded-none bg-accent px-5 text-sm font-semibold text-accent-ink hover:bg-ink hover:text-paper-on-dark"
          >
            <a href={resume} target="_blank" rel="noopener noreferrer">
              Résumé
              <ArrowUpRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-accent md:hidden"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
              <span className="sr-only">Open menu</span>
            </button>
          </SheetTrigger>

          <SheetContent
            side="right"
            data-lenis-prevent
            className="flex w-full flex-col overflow-y-auto border-0 bg-paper p-6 shadow-none sm:max-w-sm sm:p-8"
          >
            <SheetHeader className="mb-6 text-left">
              <SheetTitle className="font-display text-[1.875rem] font-extrabold leading-none tracking-[-0.035em] text-ink">
                Aditya Rana
              </SheetTitle>
              <SheetDescription className="sr-only">
                Site navigation
              </SheetDescription>
            </SheetHeader>

            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[54px] items-center font-display text-[2.125rem] font-bold leading-none tracking-[-0.03em] text-ink transition-colors hover:text-accent sm:text-[2.375rem]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-4 pt-10">
              <Button
                asChild
                className="h-12 w-full rounded-none bg-accent px-6 text-[15px] font-semibold text-accent-ink hover:bg-ink hover:text-paper-on-dark"
              >
                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  Résumé
                  <ArrowUpRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>

              <a
                href={`mailto:${portfolioConfig.personal.email}`}
                onClick={() => setOpen(false)}
                className="type-small break-all text-ink-soft transition-colors hover:text-accent"
              >
                {portfolioConfig.personal.email}
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
