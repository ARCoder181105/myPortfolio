import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

import { portfolioConfig } from '@/config/portfolio';
import { Reveal } from '@/components/portfolio/redesign/Reveal';

export function Experience() {
  const { experience } = portfolioConfig;

  return (
    <section id="experience" className="section-pad bg-paper">
      <div className="page-shell">
        <Reveal className="grid grid-cols-12 items-end gap-y-6 md:gap-x-10">
          <div className="col-span-12 md:col-span-7">
            <h2 className="type-head text-ink">Experience</h2>
          </div>
          <p className="type-lead col-span-12 max-w-[40ch] text-ink-soft md:col-span-5 md:justify-self-end md:pb-1">
            Open-source work at production scale, one reviewed change at a
            time.
          </p>
        </Reveal>

        <div className="mt-14 space-y-16 md:mt-20 md:space-y-20">
          {experience.map((role, index) => (
            <Reveal
              key={role.id}
              as="article"
              delay={index * 0.05}
              className="grid grid-cols-12 gap-y-4 md:gap-x-10"
            >
              <div className="col-span-12 md:col-span-4">
                <h3 className="type-title text-ink">{role.position}</h3>
                <p className="type-body mt-2 font-semibold text-accent">
                  {role.company}
                </p>
                {role.logo && (
                  <Image
                    src={`/${role.logo}`}
                    alt="Google Summer of Code"
                    width={205}
                    height={26}
                    className="mt-4 h-6 w-auto opacity-90"
                  />
                )}
                <p className="type-small mt-2 text-ink-soft">
                  {role.startDate === role.endDate
                    ? role.startDate
                    : `${role.startDate} to ${role.endDate}`}{' '}
                  · {role.location}
                </p>
              </div>

              <div className="col-span-12 md:col-span-8">
                <p className="type-body max-w-[62ch] text-ink-soft">
                  {role.description}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {role.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="type-body flex gap-3 text-ink-soft"
                    >
                      <span
                        className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-accent"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words">{achievement}</span>
                    </li>
                  ))}
                </ul>
                {role.url && (
                  <a
                    href={role.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
                  >
                    Read the final report
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
