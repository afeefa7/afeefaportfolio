import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolio';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal';

export function Experience() {
  return (
    <Section id="experience" className="bg-base-soft">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've been working"
        subtitle="Hands-on full stack development in a real-world team environment."
      />

      <div className="relative mx-auto max-w-3xl">
        {/* Vertical line */}
        <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-pastel-purple via-pastel-pink to-transparent md:left-1/2 md:-translate-x-1/2" />

        {EXPERIENCE.map((item, i) => (
          <Reveal key={item.role} delay={i * 0.1}>
            <div className="relative mb-12 pl-14 md:pl-0">
              {/* Node */}
              <div className="absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-pastel-gradient shadow-glow md:left-1/2 md:-translate-x-1/2">
                <Briefcase size={14} className="text-white" />
              </div>

              <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass rounded-xl2 p-6 shadow-glass"
                >
                  <span className="inline-block rounded-full bg-pastel-pink/20 px-3 py-1 text-xs font-semibold text-pastel-purple">
                    {item.period}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-bold">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text)]">
                    {item.company}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-soft">
                    <MapPin size={12} /> {item.location}
                  </p>

                  <StaggerGroup stagger={0.08} className="mt-4 space-y-2">
                    {item.responsibilities.map((r) => (
                      <StaggerItem key={r}>
                        <div className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pastel-purple" />
                          <p className="text-sm text-soft">{r}</p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </motion.div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
