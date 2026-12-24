import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Bed,
  BookOpenText,
  CalendarDots,
  Checks,
  Compass,
  House,
  MagnifyingGlass,
  MapTrifold,
} from '@phosphor-icons/react';

export const PAGES = [
  { id: 'home', hash: '#/', label: '旅程總覽', shortLabel: '總覽', Icon: House },
  { id: 'map', hash: '#/map', label: '地圖與座標', shortLabel: '地圖', Icon: MapTrifold },
  { id: 'itinerary', hash: '#/itinerary', label: '每日行程', shortLabel: '行程', Icon: CalendarDots },
  { id: 'full', hash: '#/full', label: '一頁全覽', shortLabel: '全覽', Icon: BookOpenText },
  { id: 'dossier', hash: '#/dossier', label: '住宿與餐桌', shortLabel: '住・食', Icon: Bed },
];

export function Header({
  currentPage,
  keepVisible,
  onNavigate,
  onOpenSearch,
  onOpenChecklist,
  checklistDone = 0,
  checklistTotal = 12,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const progressRef = useRef(null);
  const lastYRef = useRef(0);

  useEffect(() => {
    setHidden(false);
    document.documentElement.classList.remove('header-is-hidden');
    lastYRef.current = window.scrollY;
  }, [currentPage, keepVisible]);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastYRef.current;
      setScrolled(y > 36);

      // Material Design 3 Headroom auto-hide: hide on scroll down, reveal cleanly on scroll up
      if (y <= 48 || keepVisible) {
        setHidden(false);
        document.documentElement.classList.remove('header-is-hidden');
      } else if (delta > 8 && y > 84) {
        setHidden(true);
        document.documentElement.classList.add('header-is-hidden');
      } else if (delta < -6) {
        setHidden(false);
        document.documentElement.classList.remove('header-is-hidden');
      }
      lastYRef.current = y;

      if (progressRef.current) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docH > 80 ? Math.min(1, Math.max(0, y / docH)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.documentElement.classList.remove('header-is-hidden');
    };
  }, [currentPage, keepVisible]);

  const isSolid = currentPage !== 'home' || scrolled;

  return (
    <>
      <header className={`site-header ${isSolid ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`}>
        <div className="shell header-inner">
          <a
            href="#/"
            className="brand-mark"
            aria-label="中歐旅行手冊首頁"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
          >
            <span className="brand-crest" aria-hidden="true">
              <Compass size={18} weight="regular" />
            </span>
            <span className="brand-title">中歐旅行手冊</span>
          </a>

          <nav className="desktop-nav" aria-label="主要頁面導覽">
            {PAGES.map(({ id, hash, label, Icon }) => {
              const active = currentPage === id;
              return (
                <a
                  key={id}
                  href={hash}
                  className={`nav-link ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(id);
                  }}
                >
                  <Icon size={16} weight={active ? 'fill' : 'regular'} aria-hidden="true" />
                  <span>{label}</span>
                </a>
              );
            })}
          </nav>

          <div className="header-tools">
            <button
              type="button"
              className="hdr-tool-btn is-search"
              onClick={onOpenSearch}
              aria-label="全站快速搜尋（快捷鍵 Command+K）"
            >
              <MagnifyingGlass size={15} weight="bold" aria-hidden="true" />
              <span className="hdr-tool-label">搜尋</span>
              <kbd className="hdr-kbd">⌘K</kbd>
            </button>

            <button
              type="button"
              className={`hdr-tool-btn is-checklist ${checklistDone === checklistTotal ? 'is-complete' : ''}`}
              onClick={onOpenChecklist}
              aria-label={`開啟行前預訂清單，已完成 ${checklistDone} / ${checklistTotal} 項`}
            >
              <Checks size={15} weight="bold" aria-hidden="true" />
              <span>
                行前 {checklistDone}/{checklistTotal}
              </span>
            </button>
          </div>
        </div>

        {/* 60fps Champagne Gold Scroll Progress Line */}
        <div className="header-scroll-track" aria-hidden="true">
          <div ref={progressRef} className="header-scroll-fill" />
        </div>
      </header>

      {/* Mobile thumb-friendly bottom tab bar (visible on <= 960px) */}
      <nav className="mobile-tab-bar" aria-label="行動版頁面切換">
        {PAGES.map(({ id, hash, shortLabel, Icon }) => {
          const active = currentPage === id;
          return (
            <a
              key={id}
              href={hash}
              className={`mobile-tab-item ${active ? 'is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(id);
              }}
            >
              {active && scrolled ? <ArrowUp size={21} weight="bold" aria-hidden="true" /> :
                <Icon size={21} weight={active ? 'fill' : 'regular'} aria-hidden="true" />}
              <span>{shortLabel}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
