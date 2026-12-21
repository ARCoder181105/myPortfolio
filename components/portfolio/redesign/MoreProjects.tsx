import { ArrowUpRight, Github } from 'lucide-react';

import { portfolioConfig } from '@/config/portfolio';
import { Reveal } from '@/components/portfolio/redesign/Reveal';

export function MoreProjects() {
  const more = portfolioConfig.projects.filter((project) => !project.featured);

  return (
    <section id="more-work" className="section-pad bg-surface">
      <div className="page-shell">
        <Reveal className="grid grid-cols-12 items-end gap-y-6 md:gap-x-10">
          <div className="col-span-12 md:col-span-7">
            <h2 className="type-head text-ink">More projects</h2>
          </div>
          <p className="type-lead col-span-12 max-w-[42ch] text-ink-soft md:col-span-5 md:justify-self-end md:pb-1">
            Earlier web builds and side projects.
          </p>
        </Reveal>

        <div className="mt-8 md:mt-12">
          {more.map((project) => (
            <Reveal key={project.id} as="article" className="group">
              <div className="grid grid-cols-12 gap-y-5 py-8 md:gap-x-8 md:py-12">
                <div className="col-span-12 md:col-span-8">
                  <h3 className="type-title text-ink transition-colors duration-200 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="type-body mt-3 max-w-[62ch] text-ink-soft">
                    {project.description}
                  </p>
                  <p className="type-small mt-4 text-ink-soft">
                    {project.tags.join(' · ')}
                  </p>
                </div>

                <div className="col-span-12 flex items-start gap-6 md:col-span-4 md:justify-end md:self-end">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      Live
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
          ))}
        </div>
      </div>
    </section>
  );
}
