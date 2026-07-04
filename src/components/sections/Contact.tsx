import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Github, Linkedin, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../data/portfolio';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    (e.target as HTMLFormElement).reset();
  };

  const contactCards = [
    { icon: Mail, label: 'Email', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
    { icon: Phone, label: 'Phone', value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone}` },
    { icon: MapPin, label: 'Location', value: CONTACT_INFO.location, href: undefined },
  ];

  const socials = [
    { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { icon: Github, href: SOCIAL_LINKS.github, label: 'GitHub' },
    { icon: Mail, href: SOCIAL_LINKS.email, label: 'Email' },
  ];

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let's get in touch"
        subtitle="Have an opportunity or just want to say hi? My inbox is always open."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Left: info */}
        <Reveal y={30}>
          <div className="flex h-full flex-col gap-6">
            <div className="space-y-4">
              {contactCards.map((c) => {
                const Icon = c.icon;
                const content = (
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 rounded-xl2 glass p-5 shadow-soft"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pastel-gradient text-white shadow-glow">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-soft">{c.label}</p>
                      <p className="mt-0.5 text-sm font-medium text-[var(--text)]">{c.value}</p>
                    </div>
                  </motion.div>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={c.label}>{content}</div>
                );
              })}
            </div>

            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full glass text-[var(--text)] shadow-soft transition-colors hover:bg-pastel-purple/15"
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal y={30} delay={0.1}>
          <form onSubmit={handleSubmit} className="rounded-xl2 glass p-6 shadow-glass-lg sm:p-8">
            <div className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" type="text" placeholder="Your name" />
                <Field label="Email" name="email" type="email" placeholder="you@example.com" />
              </div>
              <Field label="Subject" name="subject" type="text" placeholder="What's this about?" />
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-soft">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Your message..."
                  className="w-full resize-none rounded-xl border border-pastel-purple/25 bg-white/40 px-4 py-3 text-sm text-[var(--text)] outline-none transition-all placeholder:text-soft/60 focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/30 dark:bg-white/5"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-pastel-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glass transition-shadow hover:shadow-glow"
              >
                {sent ? (
                  <>
                    <CheckCircle2 size={16} /> Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-soft">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-pastel-purple/25 bg-white/40 px-4 py-3 text-sm text-[var(--text)] outline-none transition-all placeholder:text-soft/60 focus:border-pastel-purple focus:ring-2 focus:ring-pastel-purple/30 dark:bg-white/5"
      />
    </div>
  );
}
