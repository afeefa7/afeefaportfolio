import { motion } from 'framer-motion';
import { CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../../data/portfolio';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function Education() {
  return (
    <Section id="education">
      <SectionHeading
        eyebrow="Education"
        title="My academic background"
        subtitle="Building strong foundations in computer applications and AI."
      />

      <div className="mx-auto max-w-3xl">
        {EDUCATION.map((edu, i) => {
          const Icon = edu.icon;
          return (
            <Reveal key={edu.degree} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="relative overflow-hidden rounded-xl2 glass p-8 shadow-glass-lg md:p-10"
              >
                {/* Decorative gradient blob */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-pastel-pink/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-pastel-purple/20 blur-3xl" />

                <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-pastel-gradient shadow-glow">
                    <Icon size={36} className="text-white" strokeWidth={1.5} />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-heading text-xl font-bold sm:text-2xl">{edu.degree}</h3>
                    <p className="mt-2 text-sm font-medium text-pastel-purple">
                      Specialization: {edu.specialization}
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-sm text-soft">
                      <GraduationCap size={16} /> {edu.institution}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-pastel-purple/15 px-3 py-1.5 text-xs font-semibold text-pastel-purple">
                        <CalendarDays size={14} /> Expected {edu.graduation}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-pastel-pink/15 px-3 py-1.5 text-xs font-semibold text-pastel-purple">
                        <MapPin size={14} /> Mangalore, Karnataka
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
