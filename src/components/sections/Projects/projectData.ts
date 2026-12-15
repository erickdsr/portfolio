interface Project {
  id: string;
  title: string;
  description: string;
  stack: string;
}

export const projects: Project[] = [
  {
    id: 'Oficina-System',
    title: 'Oficina System',
    description: 'Sistema ERP desenvolvido para gestão de distribuidoras de peças automotivas.',
    stack: 'Java / Spring Boot / React / PostgreSQL',
  },
  {
    id: 'portfolio',
    title: 'Portfólio pessoal',
    description: 'Site moderno e responsivo para apresentar minhas habilidades, projetos e contatos.',
    stack: 'React / TypeScript / Vite',
  },
];
