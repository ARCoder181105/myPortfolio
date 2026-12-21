import { portfolioConfig } from '@/config/portfolio';
import { Reveal } from './Reveal';

export function Capabilities() {
  return (
    <section id="skills" className="bg-paper text-ink">
      <div className="page-shell section-pad">
        <Reveal>
          <h2 className="type-head text-ink">Capabilities</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="type-lead mt-6 max-w-[42ch] text-ink-soft">
            Languages, frameworks, and tools I work with, grouped by layer.
          </p>
        </Reveal>

        <div className="mt-14 space-y-10 md:mt-20 md:space-y-12">
          {portfolioConfig.skills.map((group, index) => (
            <Reveal
              key={group.category}
              delay={index * 0.05}
              className="grid grid-cols-1 gap-2 md:grid-cols-12 md:gap-8"
            >
              <h3 className="type-body font-semibold leading-snug text-ink md:col-span-3">
                {group.category}
              </h3>

              <ul className="type-lead flex flex-wrap items-baseline gap-x-2 gap-y-1 font-medium text-ink md:col-span-9">
                {group.items.map((item, itemIndex) => (
                  <li key={item.name} className="flex items-baseline gap-2">
                    <span>{item.name}</span>
                    {itemIndex < group.items.length - 1 ? (
                      <span aria-hidden="true" className="text-ink-soft/70">
                        &middot;
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
