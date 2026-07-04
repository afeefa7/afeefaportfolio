import { motion } from 'framer-motion';
import { SKILLS } from '../../data/portfolio';
import { Section, SectionHeading } from '../ui/Section';
import { StaggerGroup, StaggerItem } from '../ui/Reveal';

export function Skills() {
  return (
    <Section id="skills" className="bg-base-soft">
      <SectionHeading
        eyebrow="Skills"
        title="Technologies I work with"
        subtitle="A growing toolkit across the full stack — from frontend to databases."
      />

      <StaggerGroup stagger={0.1} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((cat) => {
          const Icon = cat.icon;
          return (
            <StaggerItem key={cat.title}>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-xl2 glass p-6 shadow-glass"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pastel-gradient text-white shadow-glow">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-heading text-lg font-bold">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, idx) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05, type: 'spring', stiffness: 300, damping: 20 }}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="cursor-default rounded-full border border-pastel-purple/30 bg-pastel-purple/10 px-3.5 py-1.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-pastel-purple/25"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}
