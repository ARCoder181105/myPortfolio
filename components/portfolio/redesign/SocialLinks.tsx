import { Github, Linkedin, Mail } from 'lucide-react';
import { PortfolioConfig } from '@/config/portfolio';

export const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function socialItems(social: PortfolioConfig['social'], email?: string) {
  return [
    social.github && { href: social.github, label: 'GitHub', icon: Github },
    social.linkedin && { href: social.linkedin, label: 'LinkedIn', icon: Linkedin },
    social.twitter && { href: social.twitter, label: 'X', icon: XIcon },
    email && { href: `mailto:${email}`, label: 'Email', icon: Mail },
  ].filter(Boolean) as { href: string; label: string; icon: React.ComponentType<{ className?: string }> }[];
}
