import { motion } from 'framer-motion';
import { Download, Mail, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

const blobs = [
  { className: 'left-[-10%] top-[10%] h-72 w-72 bg-pastel-purple/40', delay: 0 },
  { className: 'right-[-8%] top-[5%] h-80 w-80 bg-pastel-pink/40', delay: 2 },
  { className: 'left-[20%] bottom-[5%] h-72 w-72 bg-pastel-lavender/40', delay: 4 },
  { className: 'right-[15%] bottom-[10%] h-64 w-64 bg-pastel-pink/30', delay: 1 },
];

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20 sm:px-8">
      {/* Floating blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {blobs.map((b, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full blur-3xl ${b.className}`}
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -40, 20, 0],
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: b.delay }}
          />
        ))}
      </div>

      <div className="mx-auto w-full max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-soft"
        >
          <Sparkles size={14} className="text-pastel-purple" />
          Welcome to my portfolio
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl"
        >
          Hi, I'm <span className="animated-gradient-text">Fathima Afeefa</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-5 text-lg font-medium text-soft sm:text-xl md:text-2xl"
        >
          Full Stack Web Developer <span className="text-pastel-purple">|</span> BCA (AI & ML) Student
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-6 max-w-2xl text-base text-soft sm:text-lg"
        >
          Passionate about building modern web applications, learning new technologies, and creating
          clean, responsive digital experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="#" variant="primary" icon={<Download size={16} />}>
            Download Resume
          </Button>
          <Button href="#contact" variant="secondary" icon={<Mail size={16} />}>
            Contact Me
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-16 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-pastel-purple/40 p-1.5"
          >
            <div className="h-2 w-1 rounded-full bg-pastel-purple/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
