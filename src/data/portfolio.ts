import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  GraduationCap,
  Briefcase,
  type LucideIcon,
} from 'lucide-react';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_POINTS = [
  'Currently pursuing Bachelor of Computer Applications specializing in Artificial Intelligence & Machine Learning.',
  'Full Stack Web Development Intern building real-world applications end to end.',
  'Passionate about React, JavaScript, Python, AI, and modern web technologies.',
  'Fast learner with strong problem-solving skills and an eye for clean, responsive design.',
  'Looking for opportunities to grow as a software developer and contribute to impactful products.',
];

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Full Stack Web Development Intern',
    company: 'Zephyr Company',
    location: 'Mangalore',
    period: 'July 2026 – Present',
    responsibilities: [
      'Developing responsive web applications for real-world use cases.',
      'Frontend and backend development across the full stack.',
      'Working with HTML, CSS, JavaScript, MERN, and Python.',
      'Debugging and optimizing application performance.',
      'Collaborating with development teams to ship features.',
    ],
  },
];

export interface EducationItem {
  degree: string;
  specialization: string;
  institution: string;
  graduation: string;
  icon: LucideIcon;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Applications',
    specialization: 'Artificial Intelligence & Machine Learning',
    institution: 'The Yenepoya College',
    graduation: '2028',
    icon: GraduationCap,
  },
];

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const SKILLS: SkillCategory[] = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Java', 'Python', 'JavaScript'],
  },
  {
    title: 'Frontend',
    icon: Layout,
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express', 'PHP', 'Python', 'Java'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MySQL'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['Git', 'VS Code'],
  },
];

export interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  github: string;
  demo: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Portfolio Website',
    description:
      'A modern, responsive personal portfolio built with React, Tailwind CSS, and Framer Motion — featuring glassmorphism, dark mode, and smooth animations.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    image: 'https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
  },
  {
    title: 'Full Stack Web App',
    description:
      'A full-stack web application with authentication, REST APIs, and a responsive UI — built on the MERN stack with a clean component architecture.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    image: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
  },
  {
    title: 'AI Mini Project',
    description:
      'A machine learning mini project exploring classification using Python — from data preprocessing to model training and evaluation.',
    technologies: ['Python', 'Scikit-learn', 'Pandas'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
  },
  {
    title: 'MERN Application',
    description:
      'A CRUD application built with the MERN stack featuring a RESTful API, state management, and a polished, responsive frontend.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    image: 'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg?auto=compress&cs=tinysrgb&w=800',
    github: '#',
    demo: '#',
  },
];

export const CERTIFICATIONS_COUNT = 3;

export const CONTACT_INFO = {
  email: 'fathima.afeefa@example.com',
  phone: '+91 00000 00000',
  location: 'Mangalore, Karnataka',
};

export const SOCIAL_LINKS = {
  linkedin: '#',
  github: '#',
  email: 'mailto:fathima.afeefa@example.com',
};

export const EXPERIENCE_ICON = Briefcase;
