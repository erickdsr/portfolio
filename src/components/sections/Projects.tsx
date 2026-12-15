import { projects } from '../../data/projects';

function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="section-heading">
        <p className="section-label">Projetos</p>
        <h2 id="projects-title">Projetos em destaque</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <span className="project-stack">{project.stack}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
