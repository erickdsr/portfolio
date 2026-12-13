import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { FaGithub } from 'react-icons/fa';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import GarageOsDetails from '../components/projects/GarageOsDetails';
import GarageOsGallery from '../components/projects/GarageOsGallery';
import { projects } from '../data/projects';
import type { ProjectTransitionState } from '../types';
import './ProjectDetails.css';

const transitionDuration = 240;

function getAnimationStyle(origin: ProjectTransitionState['originRect']): CSSProperties {
  const { innerWidth: width, innerHeight: height } = window;
  const x = origin.x + origin.width / 2;
  const y = origin.y + origin.height / 2;
  const exitX = x - width / 2;
  const exitY = y - height / 2;
  const scale = Math.max(0.14, Math.min(origin.width / width, origin.height / height));

  return {
    '--origin-x': `${x}px`,
    '--origin-y': `${y}px`,
    '--entry-translate-x': `${-exitX}px`,
    '--entry-translate-y': `${-exitY}px`,
    '--exit-translate-x': `${exitX}px`,
    '--exit-translate-y': `${exitY}px`,
    '--origin-scale': scale,
  } as CSSProperties;
}

function ProjectDetailsPage({ id }: { id?: string }) {
  const project = projects.find((item) => item.id === id);
  const location = useLocation();
  const navigate = useNavigate();
  const origin = (location.state as ProjectTransitionState | null)?.originRect;
  const [animationStyle] = useState(() => origin && getAnimationStyle(origin));
  const [closing, setClosing] = useState(false);
  const main = useRef<HTMLElement>(null);
  const isGarageOs = project?.id === 'Oficina-System';

  useEffect(() => {
    main.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!closing) return;

    const timer = window.setTimeout(() => {
      navigate('/#projects', { replace: true });
    }, transitionDuration);

    return () => window.clearTimeout(timer);
  }, [closing, navigate]);

  const handleBack = () => {
    if (!animationStyle || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      navigate('/#projects', { replace: true });
      return;
    }

    setClosing(true);
  };

  const animationClass = closing ? 'is-closing' : animationStyle ? 'is-entering' : '';
  const repositoryLink = project && (
    <a className="tab-button project-code-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">
      <FaGithub aria-hidden="true" />
      Ver repositório no GitHub
    </a>
  );

  return (
    <main ref={main} className={`project-details-shell ${animationClass}`} style={animationStyle} tabIndex={-1}>
      <section className="section project-details-page" aria-labelledby="project-details-title">
        <button type="button" className="back-link" onClick={handleBack}>
          ← Voltar para os projetos
        </button>

        <div className="project-details-card">
          {isGarageOs && <GarageOsGallery />}

          <div className="project-info-column">
            {project ? (
              <>
                <div className="project-details-header">
                  <span className="project-category-pill">{project.stack}</span>
                  <h1 id="project-details-title">{project.title}</h1>
                  <p className="project-details-description">{project.longDescription}</p>
                </div>

                <div className="project-tech-list">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>

                {isGarageOs ? (
                  <GarageOsDetails repositoryLink={repositoryLink} />
                ) : (
                  <>
                    <div className="project-primary-nav">{repositoryLink}</div>
                    <div className="tab-panel">
                      <h2>Desafio</h2>
                      <p>{project.challenge}</p>
                      <h2>Solução</h2>
                      <p>{project.solution}</p>
                      <h2>Destaques</h2>
                      <ul className="detail-list">
                        {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                      </ul>
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="project-details-header">
                <h1 id="project-details-title">Projeto não encontrado</h1>
                <p className="project-details-description">Não foi possível localizar este projeto no momento.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function ProjectDetails() {
  const { id } = useParams();
  return <ProjectDetailsPage key={id} id={id} />;
}

export default ProjectDetails;
