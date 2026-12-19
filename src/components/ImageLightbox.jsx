import { useEffect } from 'react';
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react';

export function ImageLightbox({ state, onClose, onStep }) {
  useEffect(() => {
    if (!state) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && state.images.length > 1) onStep(-1);
      else if (e.key === 'ArrowRight' && state.images.length > 1) onStep(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, onClose, onStep]);

  if (!state || !state.images.length) return null;
  const current = state.images[state.index] || state.images[0];
  const hasGallery = state.images.length > 1;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt || '大圖預覽'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button type="button" className="lightbox-close" onClick={onClose} aria-label="關閉大圖預覽">
        <X size={20} weight="bold" aria-hidden="true" />
      </button>

      {hasGallery && (
        <button
          type="button"
          className="lightbox-nav is-prev"
          onClick={() => onStep(-1)}
          aria-label="上一張圖片"
        >
          <CaretLeft size={24} weight="bold" aria-hidden="true" />
        </button>
      )}

      <figure className="lightbox-figure">
        <img src={current.src} alt={current.alt || '中歐實景攝影'} />
        {(current.alt || hasGallery) && (
          <figcaption>
            <span>{current.alt || '實景攝影'}</span>
            {hasGallery && (
              <small>
                {state.index + 1} / {state.images.length}
              </small>
            )}
          </figcaption>
        )}
      </figure>

      {hasGallery && (
        <button
          type="button"
          className="lightbox-nav is-next"
          onClick={() => onStep(1)}
          aria-label="下一張圖片"
        >
          <CaretRight size={24} weight="bold" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
