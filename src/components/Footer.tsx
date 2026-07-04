import { Heart } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';

export function Footer() {
  const handleClick = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden px-6 py-12 sm:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pastel-purple/40 to-transparent" />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-6 text-center">
          <button
            onClick={() => handleClick('home')}
            className="font-heading text-lg font-bold tracking-tight"
          >
            <span className="text-gradient">Fathima</span>
            <span className="ml-1 text-[var(--text)]">Afeefa</span>
          </button>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleClick(link.id)}
                className="text-sm text-soft transition-colors hover:text-[var(--text)]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="h-px w-24 bg-gradient-to-r from-transparent via-pastel-purple/40 to-transparent" />

          <p className="flex items-center gap-1.5 text-sm text-soft">
            © 2026 Fathima Afeefa. Built with
            <Heart size={14} className="text-pastel-pink" fill="currentColor" />
            React + Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
