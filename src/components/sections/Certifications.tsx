import { motion } from 'framer-motion';
import { Award, Lock } from 'lucide-react';
import { CERTIFICATIONS_COUNT } from '../../data/portfolio';
import { Section, SectionHeading } from '../ui/Section';
import { StaggerGroup, StaggerItem } from '../ui/Reveal';

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading
        eyebrow="Certifications"
        title="Credentials & achievements"
        subtitle="New certifications are on the way — stay tuned."
      />

      <StaggerGroup stagger={0.12} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: CERTIFICATIONS_COUNT }).map((_, i) => (
          <StaggerItem key={i}>
            <motion.div
              whileHover={{ y: -6 }}
              className="group relative h-56 overflow-hidden rounded-xl2 glass p-6 shadow-glass"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-pastel-lavender/20 blur-2xl transition-opacity group-hover:opacity-80" />

              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="relative mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-pastel-purple/15">
                    <Award size={28} className="text-pastel-purple" strokeWidth={1.5} />
                  </div>
                  <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-pastel-pink/30">
                    <Lock size={11} className="text-pastel-purple" />
                  </div>
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--text)]">Coming Soon</h3>
                <p className="mt-1 text-xs text-soft">Certification in progress</p>
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
