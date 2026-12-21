import { portfolioConfig } from '@/config/portfolio';
import { Reveal } from '@/components/portfolio/redesign/Reveal';

export function Education() {
  const { education, certifications } = portfolioConfig;

  return (
    <section id="education" className="section-pad bg-surface text-ink">
      <div className="page-shell">
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-10">
          <Reveal className="col-span-12 md:col-span-5">
            <h2 className="type-head text-ink">Education</h2>
            <p className="type-body mt-6 max-w-[26ch] text-ink-soft">
              My degree in computer engineering, and what I have earned
              alongside it.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="col-span-12 md:col-span-7">
            <div className="space-y-10">
              {education.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-12 gap-y-2 md:gap-x-6"
                >
                  <div className="col-span-12 sm:col-span-8">
                    <h3 className="type-title text-ink">{item.degree}</h3>
                    <p className="type-body mt-1 text-ink">
                      {item.institution}
                    </p>
                  </div>
                  <div className="col-span-12 sm:col-span-4 sm:text-right">
                    <p className="type-small font-medium text-ink-soft">
                      {item.year}
                    </p>
                    <p className="type-small text-ink-soft">
                      {item.location}
                    </p>
                  </div>
                  <p className="type-body col-span-12 text-ink-soft">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-16">
              <h3 className="type-lead font-semibold text-ink">
                Achievements and coursework
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-y-3 lg:grid-cols-2 lg:gap-x-10">
                {certifications.map((certification) => (
                  <li
                    key={certification}
                    className="type-body flex gap-3 text-ink-soft"
                  >
                    <span
                      className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-accent"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 break-words">{certification}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
