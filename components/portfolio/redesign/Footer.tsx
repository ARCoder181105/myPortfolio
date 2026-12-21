import { portfolioConfig } from '@/config/portfolio';
import { socialItems } from '@/components/portfolio/redesign/SocialLinks';

export function Footer() {
  const socials = socialItems(
    portfolioConfig.social,
    portfolioConfig.personal.email
  );

  return (
    <footer className="bg-ink text-paper-on-dark">
      <div className="page-shell py-8 md:py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="type-small flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="font-medium text-paper-on-dark">Pune, India</p>
            <p className="text-soft-on-dark">© {new Date().getFullYear()}</p>
          </div>

          <nav
            aria-label="Footer"
            className="type-small flex flex-wrap items-center gap-x-6 gap-y-1"
          >
            {socials.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="inline-flex min-h-[44px] items-center text-soft-on-dark transition-colors hover:text-paper-on-dark"
              >
                {label}
              </a>
            ))}
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center font-medium text-paper-on-dark transition-colors hover:text-soft-on-dark"
            >
              Back to top
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
