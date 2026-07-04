import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: ReactNode;
  className?: string;
  type?: 'button' | 'submit';
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  icon,
  className = '',
  type = 'button',
}: ButtonProps) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-pastel-purple/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent';

  const variants = {
    primary:
      'bg-pastel-gradient text-white shadow-glass hover:shadow-glow hover:scale-[1.03] active:scale-95',
    secondary:
      'glass text-[var(--text)] hover:bg-pastel-purple/15 hover:scale-[1.03] active:scale-95',
    ghost: 'text-soft hover:text-[var(--text)] hover:scale-[1.03] active:scale-95',
  };

  const content = (
    <>
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
      {children}
    </>
  );

  const motionProps = {
    whileTap: { scale: 0.95 },
  };

  if (href) {
    return (
      <motion.a href={href} className={`${base} ${variants[variant]} ${className}`} {...motionProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={`${base} ${variants[variant]} ${className}`} {...motionProps}>
      {content}
    </motion.button>
  );
}
