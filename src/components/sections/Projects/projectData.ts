export interface Project {
  id: string;
  title: string;
  description: string;
  stack: 'Back-end' | 'Front-end' | 'Full Stack';
  skills: readonly string[];
  image?: { src: string; alt: string };
  repositories?: readonly { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    id: 'Oficina-System',
    title: 'Sistema ERP',
    description: 'Sistema integrado de gestão empresarial, com gerenciamento de produtos, funcionários, estoques, compras e vendas.',
    stack: 'Full Stack',
    skills: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    repositories: [
      { label: 'App', url: 'https://github.com/erickdsr/ERP-APP' },
      { label: 'API', url: 'https://github.com/erickdsr/ERP-API' },
    ],
  },
  {
    id: 'portfolio',
    title: 'Portfólio pessoal',
    description: 'Aplicação web desenvolvida com Vite, React e TypeScript, com arquitetura componentizada, estilização modular e responsividade.',
    stack: 'Front-end',
    skills: ['React', 'TypeScript', 'Vite'],
    repositories: [
      { label: 'Repositório', url: 'https://github.com/erickdsr/portfolio' },
    ],
  },
];
