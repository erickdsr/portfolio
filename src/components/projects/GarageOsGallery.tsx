import { useRef, useState, type KeyboardEvent } from 'react';
import { FaChevronLeft, FaChevronRight, FaExpandAlt, FaTimes } from 'react-icons/fa';
import { garageOsPreviewScreens } from '../../data/garageOsScreens';

function GarageOsGallery() {
  const [activePreviewIndex, setActivePreviewIndex] = useState(0);
  const [previewDirection, setPreviewDirection] = useState<'next' | 'previous'>('next');
  const [loadedPreviewImages, setLoadedPreviewImages] = useState<Set<string>>(() => new Set());
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activePreview = garageOsPreviewScreens[activePreviewIndex];
  const screenCount = garageOsPreviewScreens.length;
  const hasMultipleScreens = screenCount > 1;
  const counter = `${String(activePreviewIndex + 1).padStart(2, '0')} / ${String(screenCount).padStart(2, '0')}`;

  const step = (direction: 'previous' | 'next') => {
    const offset = direction === 'previous' ? -1 : 1;
    setPreviewDirection(direction);
    setActivePreviewIndex((index) => (index + offset + screenCount) % screenCount);
  };

  const selectScreen = (index: number) => {
    if (index === activePreviewIndex) return;
    setPreviewDirection(index > activePreviewIndex ? 'next' : 'previous');
    setActivePreviewIndex(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!hasMultipleScreens || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? 'previous' : 'next');
  };

  const handleTouchEnd = (clientX: number) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (!hasMultipleScreens || start === null || Math.abs(start - clientX) < 48) return;
    step(start > clientX ? 'next' : 'previous');
  };

  const markImageLoaded = () => {
    setLoadedPreviewImages((images) => {
      if (images.has(activePreview.src)) return images;
      return new Set([...images, activePreview.src]);
    });
  };

  return (
    <div className="project-preview-column" onKeyDown={handleKeyDown}>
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
            {hasMultipleScreens && <span>{counter}</span>}
          </div>
          <div
            className="project-preview-frame"
            onTouchStart={(event) => { touchStartX.current = event.changedTouches[0].clientX; }}
            onTouchCancel={() => { touchStartX.current = null; }}
            onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
          >
            {hasMultipleScreens && (
              <button
                type="button"
                className="preview-arrow preview-arrow--previous"
                onClick={() => step('previous')}
                aria-label="Ver tela anterior"
              >
                <FaChevronLeft aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              className={`project-preview project-preview--${previewDirection}`}
              onClick={() => dialogRef.current?.showModal()}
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
                onLoad={markImageLoaded}
              />

              <span className="project-preview__overlay" aria-hidden="true">
                <span className="project-preview__action">
                  <FaExpandAlt />
                  Visualizar projeto
                </span>
              </span>
            </button>

            {hasMultipleScreens && (
              <button
                type="button"
                className="preview-arrow preview-arrow--next"
                onClick={() => step('next')}
                aria-label="Ver próxima tela"
              >
                <FaChevronRight aria-hidden="true" />
              </button>
            )}
          </div>

          {hasMultipleScreens && (
            <>
              <div className="preview-progress" aria-hidden="true">
                <span style={{ width: `${((activePreviewIndex + 1) / screenCount) * 100}%` }} />
              </div>

              <div className="preview-thumbnails" aria-label="Miniaturas das telas do preview">
                {garageOsPreviewScreens.map((screen, index) => (
                  <button
                    key={screen.label}
                    type="button"
                    className={index === activePreviewIndex ? 'active' : ''}
                    onClick={() => selectScreen(index)}
                    aria-pressed={index === activePreviewIndex}
                    aria-label={`Ver tela ${screen.label}`}
                  >
                    <img src={screen.src} alt="" loading="lazy" />
                    <span>{screen.label}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="preview-modal"
        aria-label="Preview ampliado do GarageOS"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div
          className="preview-modal__content"
          onTouchStart={(event) => { touchStartX.current = event.changedTouches[0].clientX; }}
          onTouchCancel={() => { touchStartX.current = null; }}
          onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
        >
          <button
            type="button"
            className="preview-modal__close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Fechar preview"
          >
            <FaTimes aria-hidden="true" />
          </button>

          {hasMultipleScreens && (
            <button
              type="button"
              className="preview-modal__arrow preview-modal__arrow--previous"
              onClick={() => step('previous')}
              aria-label="Ver tela anterior"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
          )}

          <div className={`preview-modal__image-shell preview-modal__image-shell--${previewDirection}`}>
            {!loadedPreviewImages.has(activePreview.src) && (
              <span className="project-preview__skeleton" aria-hidden="true" />
            )}

            <img
              key={activePreview.src}
              src={activePreview.src}
              alt={`${activePreview.alt} ampliada`}
              className="preview-modal__image"
              onLoad={markImageLoaded}
            />
          </div>

          {hasMultipleScreens && (
            <button
              type="button"
              className="preview-modal__arrow preview-modal__arrow--next"
              onClick={() => step('next')}
              aria-label="Ver próxima tela"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          )}

          <div className="preview-modal__caption" key={`modal-caption-${activePreview.label}`}>
            <div>
              <strong>{activePreview.label}</strong>
              <p>{activePreview.description}</p>
            </div>
            {hasMultipleScreens && <span>{counter}</span>}
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default GarageOsGallery;
