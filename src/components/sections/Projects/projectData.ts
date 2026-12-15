export interface Project {
  id: string;
  title: string;
  description: string;
  stack: 'Back-end' | 'Front-end' | 'Full Stack';
  skills: readonly string[];
  image?: { src: string; alt: string };
  repositoryUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'Oficina-System',
    title: 'Oficina System',
    description: 'Sistema ERP desenvolvido para gestão de distribuidoras de peças automotivas.',
    stack: 'Full Stack',
    skills: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    repositoryUrl: 'https://github.com/erickdsr/oficina-system',
  },
  {
    id: 'portfolio',
    title: 'Portfólio pessoal',
    description: 'Site moderno e responsivo para apresentar minhas habilidades, projetos e contatos.',
    stack: 'Front-end',
    skills: ['React', 'TypeScript', 'Vite'],
    repositoryUrl: 'https://github.com/erickdsr/portfolio',
  },
];
