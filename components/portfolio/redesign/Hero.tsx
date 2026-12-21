'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioConfig } from '@/config/portfolio';
import { Button } from '@/components/ui/button';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STATS = [
  { value: '800+', label: 'DSA problems solved' },
  {
    value: String(
      portfolioConfig.projects.filter((project) => project.featured).length
    ),
    label: 'Systems built end to end',
  },
  { value: '126', label: 'PRs merged, Google Summer of Code 2026' },
];

const LEAD =
  'Software engineer and competitive programmer in Pune. I build distributed systems in Go, AI pipelines with RAG and agents, and full-stack tools that make large codebases legible.';

function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function HeroTitle({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const lines = ['Aditya', 'Rana'];

  return (
    <h1 id="hero-title" className={`type-display text-ink ${className ?? ''}`}>
      {lines.map((line, index) => (
        <span
          key={line}
          className="-mb-[0.12em] block overflow-hidden pb-[0.12em]"
        >
          <motion.span
            className="block"
            initial={reduce ? false : { y: '120%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: 0.9,
              ease: EASE,
              delay: 0.05 + index * 0.1,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function ProofStats() {
  return (
    <div className="grid grid-cols-3 gap-x-4 sm:gap-x-8">
      {STATS.map((stat) => (
        <div key={stat.label}>
          <p className="type-figure text-ink">{stat.value}</p>
          <p className="type-small mt-2 text-ink-soft">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

function HeroActions() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-7">
      <Button
        asChild
        className="h-12 flex-1 whitespace-nowrap rounded-none bg-accent px-5 text-[15px] font-semibold text-accent-ink hover:bg-ink hover:text-paper-on-dark sm:flex-none sm:px-6"
      >
        <a href="#work">See selected work</a>
      </Button>

      <a
        href={`mailto:${portfolioConfig.personal.email}`}
        className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent"
      >
        Email me
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-paper">
      <div className="page-shell">
        <div className="grid grid-cols-1 gap-y-7 pb-0 pt-7 sm:pt-9 md:min-h-[600px] md:grid-cols-12 md:grid-rows-[auto_1fr_auto] md:gap-x-10 md:gap-y-6 md:pb-10 md:pt-10 lg:min-h-[calc(100svh-4rem)]">
          <HeroTitle className="order-1 md:order-none md:col-span-7 md:col-start-1 md:row-start-1" />

          <FadeIn
            delay={0.25}
            className="order-2 flex flex-col gap-6 md:order-none md:col-span-7 md:col-start-1 md:row-start-2 md:gap-7 md:self-end"
          >
            <p className="type-lead max-w-[44ch] text-ink-soft">{LEAD}</p>
            <HeroActions />
          </FadeIn>

          <FadeIn
            delay={0.35}
            className="order-3 md:order-none md:col-span-7 md:col-start-1 md:row-start-3"
          >
            <ProofStats />
          </FadeIn>

          <FadeIn
            delay={0.4}
            className="relative order-4 -mx-5 aspect-[4/5] w-[calc(100%+2.5rem)] overflow-hidden bg-surface sm:-mx-8 sm:w-[calc(100%+4rem)] md:order-none md:col-span-5 md:col-start-8 md:row-span-3 md:row-start-1 md:mx-0 md:aspect-auto md:h-full md:w-auto"
          >
            <Image
              src="/me.webp"
              alt="Portrait of Aditya Rana"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[50%_20%] grayscale contrast-[1.06]"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
