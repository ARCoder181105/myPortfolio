'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { portfolioConfig } from '@/config/portfolio';
import { Reveal } from './Reveal';
import { socialItems } from './SocialLinks';

const fieldClass =
  'h-12 rounded-none border-0 bg-surface px-4 text-[17px] text-ink shadow-none placeholder:text-ink-soft/60 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-0';

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const socials = socialItems(portfolioConfig.social, undefined);
  const { email, location } = portfolioConfig.personal;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed');

      toast({
        title: 'Message sent',
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please email me directly.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="bg-ink text-paper-on-dark">
      <div className="page-shell section-pad">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="type-head text-paper-on-dark">Let&apos;s talk</h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="type-lead mt-6 max-w-[36ch] text-soft-on-dark md:mt-8">
                Have a role, project, or question? Send a note and I&apos;ll get
                back to you.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <a
                href={`mailto:${email}`}
                className="type-lead mt-8 inline-block break-all font-medium text-paper-on-dark underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-white hover:decoration-white sm:mt-10"
              >
                {email}
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-1">
                {socials.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-soft-on-dark transition-colors hover:text-paper-on-dark"
                  >
                    <Icon className="h-5 w-5" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>

              <p className="type-small mt-6 text-soft-on-dark">{location}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="bg-paper p-5 text-ink sm:p-8 lg:p-10">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-ink">
                        Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className={fieldClass}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-ink">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-sm font-medium text-ink">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      required
                      className={fieldClass}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium text-ink">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message..."
                      rows={5}
                      required
                      data-lenis-prevent
                      className="min-h-[140px] resize-none rounded-none border-0 bg-surface px-4 py-3 text-[17px] text-ink shadow-none placeholder:text-ink-soft/60 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-0"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-12 w-full gap-2 rounded-none bg-accent text-base font-semibold text-accent-ink hover:bg-ink hover:text-paper-on-dark disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send message'
                    )}
                  </Button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
