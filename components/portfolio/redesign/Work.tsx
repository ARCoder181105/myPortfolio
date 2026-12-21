import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';

import { portfolioConfig } from '@/config/portfolio';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/portfolio/redesign/Reveal';
import { cn } from '@/lib/utils';

export function Work() {
  const featured = portfolioConfig.projects.filter((project) => project.featured);

  return (
    <section id="work" className="section-pad bg-paper">
      <div className="page-shell">
        <Reveal className="grid grid-cols-12 items-end gap-y-6 md:gap-x-10">
          <div className="col-span-12 md:col-span-7">
            <h2 className="type-head text-ink">Selected work</h2>
          </div>
          <p className="type-lead col-span-12 max-w-[42ch] text-ink-soft md:col-span-5 md:justify-self-end md:pb-1">
            Distributed systems, developer tools, and AI products, built end
            to end and measured.
          </p>
        </Reveal>

        <div className="mt-12 space-y-20 md:mt-24 md:space-y-36">
          {featured.map((project, index) => {
            const mediaRight = index % 2 === 1;

            return (
              <Reveal
                key={project.id}
                as="article"
                className="group grid grid-cols-12 gap-y-6 md:items-center md:gap-x-10 md:gap-y-8"
              >
                <div
                  className={cn(
                    'col-span-12 md:col-span-7',
                    mediaRight && 'md:order-2'
                  )}
                >
                  <div className="relative -mx-5 aspect-[16/10] overflow-hidden rounded-none bg-surface sm:mx-0">
                    {project.image ? (
                      <Image
                        src={`/${project.image}`}
                        alt={`${project.title} screenshot`}
                        fill
                        sizes="(min-width: 768px) 58vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full flex-col bg-ink p-6 sm:p-8 md:p-10">
                        <p className="font-display text-[clamp(2.75rem,7vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-paper-on-dark">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className={cn(
                    'col-span-12 md:col-span-5',
                    mediaRight && 'md:order-1'
                  )}
                >
                  <h3 className="type-title text-ink">{project.title}</h3>
                  <p className="type-body mt-4 text-ink-soft">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className="rounded-none border-0 bg-surface px-2.5 py-1 text-[13px] font-medium leading-snug text-ink-soft hover:bg-surface"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                      >
                        Live demo
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                      >
                        Code
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
