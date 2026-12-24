import { useLayoutEffect, useRef } from 'react';

// Keep controls inside the visible area when a phone keyboard opens.
export function useModalDialog(open) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (!open) return;
    const dialog = ref.current;
    dialog.showModal();
    const viewport = window.visualViewport;
    function fit() {
      dialog.style.setProperty('--dialog-height', (viewport?.height ?? window.innerHeight) + 'px');
      dialog.style.setProperty('--dialog-top', (viewport?.offsetTop ?? 0) + 'px');
    }
    fit();
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    return () => {
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      dialog.close();
    };
  }, [open]);
  return ref;
}
