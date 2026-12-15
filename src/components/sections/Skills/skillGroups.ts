import type { IconType } from 'react-icons';
import { FaJava } from 'react-icons/fa';
import {
  SiCss,
  SiDocker,
  SiGit,
  SiGithub,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPostgresql,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si';

type SkillCategory = 'backend' | 'frontend' | 'database' | 'tools';

type Skill = {
  name: string;
  icon: IconType;
  color: string;
};

export type SkillGroup = {
  category: SkillCategory;
  title: string;
  subtitle: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'backend',
    title: 'Backend',
    subtitle: 'APIs, Arquitetura e Segurança',
    skills: [
      { name: 'Java', icon: FaJava, color: '#38BDF8' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'Spring MVC', icon: SiSpring, color: '#6DB33F' },
      { name: 'Spring Security', icon: SiSpringsecurity, color: '#6DB33F' },
      { name: 'Hibernate', icon: SiHibernate, color: '#BCAE79' },
    ],
  },
  {
    category: 'frontend',
    title: 'Front-end',
    subtitle: 'Interfaces modernas',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
    ],
  },
  {
    category: 'database',
    title: 'Banco de Dados',
    subtitle: 'Persistência de dados',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  {
    category: 'tools',
    title: 'Ferramentas',
    subtitle: 'Produtividade e DevOps',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#e5e7eb' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Swagger / OpenAPI', icon: SiSwagger, color: '#6BA539' },
      { name: 'Vite', icon: SiVite, color: '#A78BFA' },
    ],
  },
];
