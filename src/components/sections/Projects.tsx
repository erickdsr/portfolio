import { type MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { projects } from '../../data/projects';
import type { ProjectTransitionState } from '../../types';

function Projects() {
  const navigate = useNavigate();

  const handleOpenProject = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;

    event.preventDefault();

    const rect = event.currentTarget.getBoundingClientRect();

    navigate(path, {
      state: {
        originRect: {
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
        },
      } satisfies ProjectTransitionState,
    });
  };

  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <p className="section-label">Projetos</p>
        <h2>Projetos em destaque</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <span className="project-stack">{project.stack}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <Link
              to={`/project/${project.id}`}
              className="project-link"
              onClick={(event) => handleOpenProject(event, `/project/${project.id}`)}
            >
              Ver detalhes
              <span className="link-arrow">→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
