import { useModalDialog } from '../hooks/useModalDialog';
import { useEffect, useRef } from 'react';
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react';

export function ImageLightbox({ state, onClose, onStep }) {
  const dialogRef = useModalDialog(Boolean(state?.images.length));
  const start = useRef(null);
  useEffect(() => {
    if (!state) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft' && state.images.length > 1) onStep(-1);
      else if (e.key === 'ArrowRight' && state.images.length > 1) onStep(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state, onClose, onStep]);

  if (!state || !state.images.length) return null;
  const current = state.images[state.index] || state.images[0];
  const hasGallery = state.images.length > 1;

  return (
    <dialog ref={dialogRef} onCancel={onClose}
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

      <figure className="lightbox-figure"
        onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0] : null; }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={e => {
          const from = start.current;
          start.current = null;
          if (!from || !hasGallery || window.visualViewport?.scale > 1) return;
          const dx = e.changedTouches[0].clientX - from.clientX;
          const dy = e.changedTouches[0].clientY - from.clientY;
          if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) onStep(dx < 0 ? 1 : -1);
        }}>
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
    </dialog>
  );
}
