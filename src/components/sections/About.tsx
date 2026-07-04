import { motion } from 'framer-motion';
import { CheckCircle2, User } from 'lucide-react';
import { ABOUT_POINTS } from '../../data/portfolio';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal';

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About Me"
        title="A little about my journey"
        subtitle="Curious learner, thoughtful builder, and a developer who cares about the details."
      />

      <div className="grid items-center gap-10 md:grid-cols-5 md:gap-16">
        {/* Avatar / visual */}
        <Reveal className="md:col-span-2" y={30}>
          <div className="relative mx-auto flex max-w-sm items-center justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass relative flex aspect-square w-full max-w-xs items-center justify-center rounded-xl2 shadow-glass-lg"
            >
              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-pastel-gradient shadow-glow">
                <User size={64} className="text-white" strokeWidth={1.5} />
              </div>
              <div className="absolute -right-3 -top-3 flex h-14 w-14 items-center justify-center rounded-full glass shadow-glass">
                <span className="font-heading text-2xl font-bold text-gradient">FA</span>
              </div>
            </motion.div>
          </div>
        </Reveal>

        {/* Points */}
        <div className="md:col-span-3">
          <StaggerGroup stagger={0.12} className="space-y-4">
            {ABOUT_POINTS.map((point) => (
              <StaggerItem key={point}>
                <div className="flex items-start gap-3 rounded-xl2 glass p-4 shadow-soft transition-transform hover:translate-x-1">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-pastel-purple" />
                  <p className="text-sm text-soft sm:text-base">{point}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </Section>
  );
}
