import { portfolioConfig } from '@/config/portfolio';
import { Reveal } from './Reveal';

const featuredCount = portfolioConfig.projects.filter(
  (project) => project.featured
).length;

const proof = [
  { value: '9.22', label: 'CGPA, computer engineering' },
  { value: '800+', label: 'DSA problems solved' },
  { value: `${featuredCount}`, label: 'Systems built end to end' },
];

export function About() {
  return (
    <section id="about" className="bg-ink text-paper-on-dark">
      <div className="page-shell section-pad">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="type-head text-paper-on-dark">About</h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="type-statement mt-8 max-w-[46ch] text-paper-on-dark">
                {portfolioConfig.about.introduction}
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-14 grid grid-cols-3 gap-4 sm:gap-6">
                {proof.map((figure) => (
                  <div key={figure.label}>
                    <p className="type-figure text-paper-on-dark">
                      {figure.value}
                    </p>
                    <p className="type-small mt-3 text-soft-on-dark">
                      {figure.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pl-6 xl:pl-12">
            <Reveal delay={0.12}>
              <ul className="space-y-6">
                {portfolioConfig.about.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="type-body flex gap-4 font-medium text-paper-on-dark"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.55em] h-2 w-2 shrink-0 bg-accent"
                    />
                    <span className="min-w-0 break-words">{highlight}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
