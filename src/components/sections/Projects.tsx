import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../../data/portfolio';
import { Section, SectionHeading } from '../ui/Section';
import { StaggerGroup, StaggerItem } from '../ui/Reveal';

export function Projects() {
  return (
    <Section id="projects" className="bg-base-soft">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built"
        subtitle="A selection of projects spanning full stack, AI, and modern web development."
      />

      <StaggerGroup stagger={0.12} className="grid gap-8 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <StaggerItem key={project.title}>
            <motion.article
              whileHover={{ y: -8 }}
              className="group h-full overflow-hidden rounded-xl2 glass shadow-glass"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden sm:h-56">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-soft)] via-transparent to-transparent" />
              </div>

              {/* Body */}
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold">{project.title}</h3>
                <p className="mt-2 text-sm text-soft">{project.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-pastel-purple/15 px-3 py-1 text-xs font-medium text-pastel-purple"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-semibold text-[var(--text)] transition-all hover:scale-105 hover:bg-pastel-purple/15"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-pastel-gradient px-4 py-2 text-sm font-semibold text-white shadow-glass transition-all hover:scale-105 hover:shadow-glow"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
