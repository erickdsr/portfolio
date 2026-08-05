import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  FaBoxOpen,
  FaBolt,
  FaBuilding,
  FaChartLine,
  FaChartPie,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaClipboardCheck,
  FaCodeBranch,
  FaCog,
  FaCubes,
  FaDatabase,
  FaDesktop,
  FaDocker,
  FaExchangeAlt,
  FaExpandAlt,
  FaFileCode,
  FaGithub,
  FaKey,
  FaLayerGroup,
  FaLock,
  FaProjectDiagram,
  FaRoute,
  FaShieldAlt,
  FaShoppingCart,
  FaSitemap,
  FaStar,
  FaTimes,
  FaUsers,
  FaUserTie,
} from 'react-icons/fa';
import type { IconType } from 'react-icons';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import garageOsCategorias from '../assets/garageos/Tela_Categorias.png';
import garageOsClientes from '../assets/garageos/Tela_Clientes.png';
import garageOsCompras from '../assets/garageos/Tela_Compras.png';
import garageOsFornecedores from '../assets/garageos/Tela_Fornecedores.png';
import garageOsFuncionarios from '../assets/garageos/Tela_Funcionarios.png';
import garageOsHome from '../assets/garageos/Tela_Home.png';
import garageOsLogin from '../assets/garageos/Tela_Login.png';
import garageOsMovimentacoes from '../assets/garageos/Tela.Movimetacoes.png';
import garageOsProdutos from '../assets/garageos/Tela_Produtos.png';
import garageOsVendas from '../assets/garageos/Tela_Vendas.png';
import ArchitectureFlowDiagram from '../components/diagrams/ArchitectureFlowDiagram';
import DatabaseDiagram from '../components/diagrams/DatabaseDiagram';
import { projects } from '../data/projects';

type TabKey = 'architecture' | 'highlights';
type ArchitectureTabKey = 'frontend' | 'backend' | 'database';
type HighlightTabKey = 'metrics' | 'features' | 'patterns';
type TransitionState = {
  originRect?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
};
type PreviewScreen = {
  label: string;
  src: string;
  alt: string;
  description: string;
};

const repositoryUrls: Record<string, string> = {
  'Oficina-System': 'https://github.com/erickdsr/oficina-system',
  portfolio: 'https://github.com/erickdsr/portfolio',
};

const garageOsPreviewScreens: PreviewScreen[] = [
  {
    label: 'Login',
    src: garageOsLogin,
    alt: 'Tela de login do sistema GarageOS',
    description: 'Autenticacao JWT com controle de acesso por perfis.',
  },
  {
    label: 'Home',
    src: garageOsHome,
    alt: 'Tela inicial do sistema GarageOS',
    description: 'Dashboard com indicadores operacionais e atalhos para os fluxos principais.',
  },
  {
    label: 'Clientes',
    src: garageOsClientes,
    alt: 'Tela de clientes do sistema GarageOS',
    description: 'Cadastro e gerenciamento da carteira de clientes da oficina.',
  },
  {
    label: 'Funcionarios',
    src: garageOsFuncionarios,
    alt: 'Tela de funcionarios do sistema GarageOS',
    description: 'Gestao de usuarios internos com dados funcionais e operacionais.',
  },
  {
    label: 'Fornecedores',
    src: garageOsFornecedores,
    alt: 'Tela de fornecedores do sistema GarageOS',
    description: 'Cadastro e acompanhamento dos parceiros que abastecem o estoque.',
  },
  {
    label: 'Categorias',
    src: garageOsCategorias,
    alt: 'Tela de categorias do sistema GarageOS',
    description: 'Organizacao do catalogo para manter produtos segmentados e faceis de localizar.',
  },
  {
    label: 'Produtos',
    src: garageOsProdutos,
    alt: 'Tela de produtos do sistema GarageOS',
    description: 'Gestao completa de catalogo, precos, categorias e dados de estoque.',
  },
  {
    label: 'Compras',
    src: garageOsCompras,
    alt: 'Tela de compras do sistema GarageOS',
    description: 'Fluxo de compras com registro de itens e entrada controlada no estoque.',
  },
  {
    label: 'Vendas',
    src: garageOsVendas,
    alt: 'Tela de vendas do sistema GarageOS',
    description: 'Processo de vendas com itens, formas de pagamento e baixa de estoque.',
  },
  {
    label: 'Movimentacoes',
    src: garageOsMovimentacoes,
    alt: 'Tela de movimentacoes do sistema GarageOS',
    description: 'Historico de entradas e saidas para rastrear cada alteracao no estoque.',
  },
];

function ProjectDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('architecture');
  const [activeArchitectureTab, setActiveArchitectureTab] = useState<ArchitectureTabKey>('frontend');
  const [activeHighlightTab, setActiveHighlightTab] = useState<HighlightTabKey>('metrics');
  const [animationPhase, setAnimationPhase] = useState<'idle' | 'entering' | 'closing'>('idle');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activePreviewIndex, setActivePreviewIndex] = useState(0);
  const [previewDirection, setPreviewDirection] = useState<'next' | 'previous'>('next');
  const [loadedPreviewImages, setLoadedPreviewImages] = useState<Set<string>>(() => new Set());
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const transitionState = (location.state as TransitionState | null) ?? {};
  const project = projects.find((item) => item.id === id);
  const activePreview = garageOsPreviewScreens[activePreviewIndex];

  const handlePreviewStep = useCallback((direction: 'previous' | 'next') => {
    setPreviewDirection(direction);
    setActivePreviewIndex((currentIndex) => {
      if (direction === 'previous') {
        return currentIndex === 0 ? garageOsPreviewScreens.length - 1 : currentIndex - 1;
      }

      return currentIndex === garageOsPreviewScreens.length - 1 ? 0 : currentIndex + 1;
    });
  }, []);

  const handlePreviewSelect = useCallback((index: number) => {
    setPreviewDirection(index > activePreviewIndex ? 'next' : 'previous');
    setActivePreviewIndex(index);
  }, [activePreviewIndex]);

  const handleTouchStart = (clientX: number) => {
    touchStartX.current = clientX;
  };

  const handleTouchEnd = (clientX: number) => {
    if (touchStartX.current === null) {
      return;
    }

    const distance = touchStartX.current - clientX;
    touchStartX.current = null;

    if (Math.abs(distance) < 48) {
      return;
    }

    handlePreviewStep(distance > 0 ? 'next' : 'previous');
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    handleChange();

    mediaQuery.addEventListener?.('change', handleChange);

    return () => mediaQuery.removeEventListener?.('change', handleChange);
  }, []);

  useEffect(() => {
    if (!project || !transitionState.originRect || prefersReducedMotion) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setAnimationPhase('entering');
    });

    const timer = window.setTimeout(() => {
      setAnimationPhase('idle');
    }, 240);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [prefersReducedMotion, project, transitionState.originRect]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (previewOpen) {
          setPreviewOpen(false);
        }
      }

      if (event.key === 'ArrowLeft') {
        handlePreviewStep('previous');
      }

      if (event.key === 'ArrowRight') {
        handlePreviewStep('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handlePreviewStep, previewOpen]);

  useEffect(() => {
    if (!previewOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [previewOpen]);

  useEffect(() => {
    const preloadIndexes = [
      activePreviewIndex,
      activePreviewIndex === 0 ? garageOsPreviewScreens.length - 1 : activePreviewIndex - 1,
      activePreviewIndex === garageOsPreviewScreens.length - 1 ? 0 : activePreviewIndex + 1,
    ];

    preloadIndexes.forEach((index) => {
      const image = new Image();
      image.src = garageOsPreviewScreens[index].src;
      image.onload = () => {
        setLoadedPreviewImages((currentImages) => {
          if (currentImages.has(image.src)) {
            return currentImages;
          }

          const nextImages = new Set(currentImages);
          nextImages.add(image.src);
          return nextImages;
        });
      };
    });
  }, [activePreviewIndex]);

  const handleBack = () => {
    if (!project || prefersReducedMotion) {
      navigate('/', { replace: true, state: { focusProjects: true } });
      return;
    }

    setAnimationPhase('closing');

    window.setTimeout(() => {
      navigate('/', { replace: true, state: { focusProjects: true } });
    }, 240);
  };

  const animationStyle = useMemo(() => {
    if (!transitionState.originRect || prefersReducedMotion) {
      return undefined;
    }

    const width = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const height = typeof window !== 'undefined' ? window.innerHeight : 800;
    const originX = transitionState.originRect.x + transitionState.originRect.width / 2;
    const originY = transitionState.originRect.y + transitionState.originRect.height / 2;
    const entryTranslateX = width / 2 - originX;
    const entryTranslateY = height / 2 - originY;
    const exitTranslateX = originX - width / 2;
    const exitTranslateY = originY - height / 2;

    return {
      '--origin-x': `${originX}px`,
      '--origin-y': `${originY}px`,
      '--entry-translate-x': `${entryTranslateX}px`,
      '--entry-translate-y': `${entryTranslateY}px`,
      '--exit-translate-x': `${exitTranslateX}px`,
      '--exit-translate-y': `${exitTranslateY}px`,
      '--origin-scale': `${Math.max(0.14, Math.min(transitionState.originRect.width / width, transitionState.originRect.height / height))}`,
    } as CSSProperties;
  }, [prefersReducedMotion, transitionState.originRect]);

  if (!project) {
    return (
      <div className="project-details-shell">
        <section className="section project-details-page" aria-labelledby="project-details-title">
          <button type="button" className="back-link" onClick={handleBack}>
            ← Voltar para os projetos
          </button>
          <div className="project-details-card">
            <h2 id="project-details-title">Projeto não encontrado</h2>
            <p className="project-details-description">
              Não foi possível localizar este projeto no momento.
            </p>
          </div>
        </section>
      </div>
    );
  }

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'architecture', label: 'Arquitetura' },
    { key: 'highlights', label: 'Destaques' },
  ];
  const architectureTabs: {
    key: ArchitectureTabKey;
    label: string;
    badge: string;
    Icon: IconType;
  }[] = [
    { key: 'frontend', label: 'Frontend', badge: '7 módulos', Icon: FaDesktop },
    { key: 'backend', label: 'Backend', badge: '12 módulos', Icon: FaCog },
    { key: 'database', label: 'Banco de Dados', badge: '14 tabelas', Icon: FaDatabase },
  ];
  const activeArchitectureIndex = architectureTabs.findIndex((tab) => tab.key === activeArchitectureTab);
  const highlightTabs: {
    key: HighlightTabKey;
    label: string;
    badge: string;
    Icon: IconType;
  }[] = [
    { key: 'metrics', label: 'Métricas', badge: '6 indicadores', Icon: FaChartPie },
    { key: 'features', label: 'Funcionalidades', badge: '10 recursos', Icon: FaBolt },
    { key: 'patterns', label: 'Padrões Utilizados', badge: '10 práticas', Icon: FaProjectDiagram },
  ];
  const activeHighlightIndex = highlightTabs.findIndex((tab) => tab.key === activeHighlightTab);
  const projectMetrics = [
    { value: '14', label: 'Tabelas', description: 'Modelo relacional organizado por módulos.', Icon: FaDatabase },
    { value: '40+', label: 'Endpoints', description: 'API REST cobrindo os fluxos principais.', Icon: FaRoute },
    { value: '9', label: 'Módulos', description: 'Áreas funcionais separadas por domínio.', Icon: FaCubes },
    { value: 'JWT', label: 'Segurança', description: 'Autenticação stateless para rotas protegidas.', Icon: FaShieldAlt },
    { value: 'Docker', label: 'Container', description: 'Ambiente preparado para execução isolada.', Icon: FaDocker },
    { value: 'REST', label: 'API', description: 'Contrato HTTP claro entre frontend e backend.', Icon: FaExchangeAlt },
  ];
  const projectFeatures = [
    { title: 'Login com JWT', description: 'Autenticação segura com sessão baseada em token.', Icon: FaLock },
    { title: 'Clientes', description: 'Cadastro e gerenciamento da carteira de clientes.', Icon: FaUsers },
    { title: 'Fornecedores', description: 'Controle de parceiros e origem dos produtos.', Icon: FaBuilding },
    { title: 'Produtos', description: 'Catálogo com categorias, preço e dados operacionais.', Icon: FaBoxOpen },
    { title: 'Estoque', description: 'Acompanhamento de quantidade e movimentações.', Icon: FaChartLine },
    { title: 'Compras', description: 'Registro de entradas e itens adquiridos.', Icon: FaShoppingCart },
    { title: 'Vendas', description: 'Fluxo comercial com itens e formas de pagamento.', Icon: FaChartPie },
    { title: 'Funcionários', description: 'Gestão de usuários internos do sistema.', Icon: FaUserTie },
    { title: 'Dashboard', description: 'Visão rápida de indicadores operacionais.', Icon: FaChartLine },
    { title: 'Controle de Permissões', description: 'Perfis de acesso para proteger funcionalidades.', Icon: FaKey },
  ];
  const projectPatterns = [
    { title: 'MVC', description: 'Separa apresentação, regras e dados em responsabilidades claras.', Icon: FaSitemap },
    { title: 'Arquitetura em Camadas', description: 'Organiza controller, service e repository por função.', Icon: FaLayerGroup },
    { title: 'DTO Pattern', description: 'Modela entradas e saídas sem expor entidades internas.', Icon: FaExchangeAlt },
    { title: 'Repository Pattern', description: 'Centraliza o acesso aos dados e desacopla a persistência.', Icon: FaDatabase },
    { title: 'REST API', description: 'Expõe recursos por rotas HTTP previsíveis e objetivas.', Icon: FaRoute },
    { title: 'SOLID', description: 'Guia classes mais coesas, extensíveis e fáceis de manter.', Icon: FaCodeBranch },
    { title: 'Clean Code', description: 'Prioriza nomes claros, baixo acoplamento e leitura simples.', Icon: FaFileCode },
    { title: 'Tratamento Global de Exceções', description: 'Padroniza erros e respostas da API em um único fluxo.', Icon: FaClipboardCheck },
    { title: 'Validações', description: 'Protege regras de entrada antes da persistência.', Icon: FaCheckCircle },
    { title: 'Swagger/OpenAPI', description: 'Documenta endpoints e contratos para consumo da API.', Icon: FaFileCode },
  ];

  const renderArchitectureContent = () => {
    switch (activeArchitectureTab) {
      case 'database':
        return (
          <div className="architecture-diagram-card">
            <div className="architecture-diagram-header">
              <h4>Diagrama de relacionamento (DER)</h4>
              <p>
                Estrutura relacional com PostgreSQL, utilizando o DBeaver como gerenciador, organizando por módulos e responsabilidades.
              </p>
            </div>
            <DatabaseDiagram />
          </div>
        );
      case 'frontend':
        return (
          <div className="architecture-diagram-card">
            <div className="architecture-diagram-header">
              <h4>Arquitetura do Frontend</h4>
              <p>
                Interface desenvolvida com React e TypeScript, organizada em páginas, componentes reutilizáveis, gerenciamento de estado e serviços responsáveis pela comunicação com a API REST.
              </p>
            </div>
            <ArchitectureFlowDiagram type="frontend" />
          </div>
        );
      default:
        return (
          <div className="architecture-diagram-card">
            <div className="architecture-diagram-header">
              <h4>Arquitetura do Backend</h4>
              <p>API REST desenvolvida com Spring Boot, organizada em camadas de controle, serviço e persistência, utilizando DTOs, Spring Data JPA, autenticação JWT e tratamento global de exceções.</p>
            </div>
            <ArchitectureFlowDiagram type="backend" />
          </div>
        );
    }
  };

  const renderHighlightsContent = () => {
    switch (activeHighlightTab) {
      case 'features':
        return (
          <div className="technical-card-grid technical-card-grid--features">
            {projectFeatures.map(({ title, description, Icon }) => (
              <article className="technical-card" key={title}>
                <span className="technical-card__icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        );
      case 'patterns':
        return (
          <div className="technical-card-grid technical-card-grid--patterns">
            {projectPatterns.map(({ title, description, Icon }) => (
              <article className="technical-card" key={title}>
                <span className="technical-card__icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        );
      default:
        return (
          <div className="metrics-grid">
            {projectMetrics.map(({ value, label, description, Icon }) => (
              <article className="metric-card" key={label}>
                <span className="metric-card__icon" aria-hidden="true">
                  <Icon />
                </span>
                <strong>{value}</strong>
                <span>{label}</span>
                <p>{description}</p>
              </article>
            ))}
          </div>
        );
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'architecture':
        return (
          <div className="tab-panel architecture-panel">
            <div className="architecture-panel__intro">
              <h3>
                <FaProjectDiagram aria-hidden="true" />
                Arquitetura da Aplicação
              </h3>
              <p>
                Explore como o sistema foi organizado em Frontend, Backend e Banco de Dados.
              </p>
            </div>

            <div className="architecture-nav-shell">
              <div
                className="architecture-subtabs"
                role="tablist"
                aria-label="Subcategorias de arquitetura"
                style={{ '--active-architecture-tab': Math.max(activeArchitectureIndex, 0) } as CSSProperties}
              >
                {architectureTabs.map(({ key, label, badge, Icon }) => {
                  const isActive = activeArchitectureTab === key;

                  return (
                    <button
                      key={key}
                      id={`architecture-tab-${key}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`architecture-panel-${key}`}
                      className={`architecture-subtab ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveArchitectureTab(key)}
                    >
                      <span className="architecture-subtab__main">
                        <Icon className="architecture-subtab__icon" aria-hidden="true" />
                        <span>{label}</span>
                      </span>
                      <span className="architecture-subtab__badge">{badge}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={activeArchitectureTab}
              id={`architecture-panel-${activeArchitectureTab}`}
              className="architecture-content-shell"
              role="tabpanel"
              aria-labelledby={`architecture-tab-${activeArchitectureTab}`}
            >
              {renderArchitectureContent()}
            </div>
          </div>
        );
      case 'highlights':
        return (
          <div className="tab-panel architecture-panel">
            <div className="architecture-panel__intro">
              <h3>
                <FaStar aria-hidden="true" />
                Destaques Técnicos
              </h3>
              <p>
                Indicadores, recursos e padrões que demonstram a estrutura profissional do GarageOS.
              </p>
            </div>

            <div className="architecture-nav-shell">
              <div
                className="architecture-subtabs"
                role="tablist"
                aria-label="Categorias de destaques"
                style={{ '--active-architecture-tab': Math.max(activeHighlightIndex, 0) } as CSSProperties}
              >
                {highlightTabs.map(({ key, label, badge, Icon }) => {
                  const isActive = activeHighlightTab === key;

                  return (
                    <button
                      key={key}
                      id={`highlight-tab-${key}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`highlight-panel-${key}`}
                      className={`architecture-subtab ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveHighlightTab(key)}
                    >
                      <span className="architecture-subtab__main">
                        <Icon className="architecture-subtab__icon" aria-hidden="true" />
                        <span>{label}</span>
                      </span>
                      <span className="architecture-subtab__badge">{badge}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={activeHighlightTab}
              id={`highlight-panel-${activeHighlightTab}`}
              className="architecture-content-shell highlights-content-shell"
              role="tabpanel"
              aria-labelledby={`highlight-tab-${activeHighlightTab}`}
            >
              {renderHighlightsContent()}
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`project-details-shell ${animationPhase === 'entering' ? 'is-entering' : ''} ${animationPhase === 'closing' ? 'is-closing' : ''}`}
      style={animationStyle}
    >
      <section className="section project-details-page" aria-labelledby="project-details-title">
        <button type="button" className="back-link" onClick={handleBack}>
          ← Voltar para os projetos
        </button>

        <div className="project-details-card">
          <div className="project-preview-column">
            <div className="project-preview-shell">
              <div className="preview-toolbar">
                <span />
                <span />
                <span />
              </div>
              <div className="preview-content">
                <p className="preview-label">Preview do projeto</p>
                <div className="preview-heading" key={`heading-${activePreview.label}`}>
                  <h3>GarageOS</h3>
                  <span>{String(activePreviewIndex + 1).padStart(2, '0')} / {String(garageOsPreviewScreens.length).padStart(2, '0')}</span>
                </div>
                <div
                  className="project-preview-frame"
                  onTouchStart={(event) => handleTouchStart(event.changedTouches[0].clientX)}
                  onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
                >
                  <button
                    type="button"
                    className="preview-arrow preview-arrow--previous"
                    onClick={() => handlePreviewStep('previous')}
                    aria-label="Ver tela anterior"
                  >
                    <FaChevronLeft aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    className={`project-preview project-preview--${previewDirection}`}
                    onClick={() => setPreviewOpen(true)}
                    aria-label={`Abrir preview da tela ${activePreview.label} do GarageOS`}
                  >
                    {!loadedPreviewImages.has(activePreview.src) && (
                      <span className="project-preview__skeleton" aria-hidden="true" />
                    )}

                    <img
                      key={activePreview.src}
                      src={activePreview.src}
                      alt={activePreview.alt}
                      className="project-preview__image"
                      onLoad={() => {
                        setLoadedPreviewImages((currentImages) => {
                          const nextImages = new Set(currentImages);
                          nextImages.add(activePreview.src);
                          return nextImages;
                        });
                      }}
                    />

                    <span className="project-preview__overlay" aria-hidden="true">
                      <span className="project-preview__action">
                        <FaExpandAlt />
                        Visualizar projeto
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    className="preview-arrow preview-arrow--next"
                    onClick={() => handlePreviewStep('next')}
                    aria-label="Ver proxima tela"
                  >
                    <FaChevronRight aria-hidden="true" />
                  </button>
                </div>

                <div className="preview-progress" aria-hidden="true">
                  <span style={{ width: `${((activePreviewIndex + 1) / garageOsPreviewScreens.length) * 100}%` }} />
                </div>

                <div className="preview-thumbnails" aria-label="Miniaturas das telas do preview">
                  {garageOsPreviewScreens.map((screen, index) => (
                    <button
                      key={screen.label}
                      type="button"
                      className={index === activePreviewIndex ? 'active' : ''}
                      onClick={() => handlePreviewSelect(index)}
                      aria-label={`Ver tela ${screen.label}`}
                    >
                      <img src={screen.src} alt="" loading="eager" />
                      <span>{screen.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="project-info-column">
            <div className="project-details-header">
              <span className="project-category-pill">{project.stack}</span>
              <h2 id="project-details-title">{project.title}</h2>
              <p className="project-details-description">{project.longDescription}</p>
            </div>

            <div className="project-tech-list">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-primary-nav">
              <div className="tabs" role="tablist" aria-label="Informações do projeto">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`tab-button ${activeTab === tab.key ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <a
                className="tab-button project-code-link"
                href={repositoryUrls[project.id] ?? 'https://github.com/erickdsr'}
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub aria-hidden="true" />
                Ver repositório no GitHub
              </a>
            </div>

            {renderTabContent()}
          </div>
        </div>

        {previewOpen && (
          <div
            className="preview-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Preview ampliado do GarageOS"
            onClick={() => setPreviewOpen(false)}
          >
            <div
              className="preview-modal__content"
              onClick={(event) => event.stopPropagation()}
              onTouchStart={(event) => handleTouchStart(event.changedTouches[0].clientX)}
              onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
            >
              <button
                type="button"
                className="preview-modal__close"
                onClick={() => setPreviewOpen(false)}
                aria-label="Fechar preview"
              >
                <FaTimes aria-hidden="true" />
              </button>

              <button
                type="button"
                className="preview-modal__arrow preview-modal__arrow--previous"
                onClick={() => handlePreviewStep('previous')}
                aria-label="Ver tela anterior"
              >
                <FaChevronLeft aria-hidden="true" />
              </button>

              <div className={`preview-modal__image-shell preview-modal__image-shell--${previewDirection}`}>
                {!loadedPreviewImages.has(activePreview.src) && (
                  <span className="project-preview__skeleton" aria-hidden="true" />
                )}

                <img
                  key={activePreview.src}
                  src={activePreview.src}
                  alt={`${activePreview.alt} ampliada`}
                  className="preview-modal__image"
                  onLoad={() => {
                    setLoadedPreviewImages((currentImages) => {
                      const nextImages = new Set(currentImages);
                      nextImages.add(activePreview.src);
                      return nextImages;
                    });
                  }}
                />
              </div>

              <button
                type="button"
                className="preview-modal__arrow preview-modal__arrow--next"
                onClick={() => handlePreviewStep('next')}
                aria-label="Ver proxima tela"
              >
                <FaChevronRight aria-hidden="true" />
              </button>

              <div className="preview-modal__caption" key={`modal-caption-${activePreview.label}`}>
                <div>
                  <strong>{activePreview.label}</strong>
                  <p>{activePreview.description}</p>
                </div>
                <span>{String(activePreviewIndex + 1).padStart(2, '0')} / {String(garageOsPreviewScreens.length).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default ProjectDetails;
