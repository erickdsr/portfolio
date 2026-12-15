import { Database, TestTubeDiagonal, type LucideIcon } from 'lucide-react';
import type { IconType } from 'react-icons';
import { FaJava } from 'react-icons/fa';
import {
  SiAngular,
  SiCss,
  SiDocker,
  SiGit,
  SiGithub,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiJunit5,
  SiMysql,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiSonarqubeserver,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

type SkillCategory = 'backend' | 'frontend' | 'database' | 'quality' | 'tools';

type Skill = {
  name: string;
  icon: IconType | LucideIcon;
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
    subtitle: 'APIs, arquitetura e segurança',
    skills: [
      { name: 'Java', icon: FaJava, color: '#38BDF8' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'Spring Security', icon: SiSpringsecurity, color: '#6DB33F' },
      { name: 'Spring Data JPA', icon: SiSpring, color: '#6DB33F' },
      { name: 'Hibernate', icon: SiHibernate, color: '#BCAE79' },
    ],
  },
  {
    category: 'frontend',
    title: 'Frontend',
    subtitle: 'Desenvolvimento de interfaces web',
    skills: [
      { name: 'Angular', icon: SiAngular, color: '#DD0031' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#663399' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
    ],
  },
  {
    category: 'database',
    title: 'Banco de Dados',
    subtitle: 'Modelagem e persistência de dados',
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'SQL', icon: Database, color: '#7DD3FC' },
    ],
  },
  {
    category: 'quality',
    title: 'Testes e Qualidade',
    subtitle: 'Testes, validação e qualidade de código',
    skills: [
      { name: 'JUnit 5', icon: SiJunit5, color: '#25A162' },
      { name: 'Mockito', icon: TestTubeDiagonal, color: '#75AD37' },
      { name: 'SonarQube', icon: SiSonarqubeserver, color: '#499CD6' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    ],
  },
  {
    category: 'tools',
    title: 'DevOps',
    subtitle: 'Versionamento e containers',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#e5e7eb' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Docker Compose', icon: SiDocker, color: '#2496ED' },
    ],
  },
];
