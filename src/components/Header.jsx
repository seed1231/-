import { useEffect, useState } from 'react';
import {
  Bed,
  BookOpenText,
  CalendarDots,
  Compass,
  House,
  MapTrifold,
} from '@phosphor-icons/react';

export const PAGES = [
  { id: 'home', hash: '#/', label: '旅程總覽', shortLabel: '總覽', Icon: House },
  { id: 'map', hash: '#/map', label: '地圖與座標', shortLabel: '地圖', Icon: MapTrifold },
  { id: 'itinerary', hash: '#/itinerary', label: '每日行程', shortLabel: '行程', Icon: CalendarDots },
  { id: 'full', hash: '#/full', label: '一頁全覽', shortLabel: '全覽', Icon: BookOpenText },
  { id: 'dossier', hash: '#/dossier', label: '住宿與餐桌', shortLabel: '住・食', Icon: Bed },
];

export function Header({ currentPage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isSolid = currentPage !== 'home' || scrolled;

  return (
    <>
      <header className={`site-header ${isSolid ? 'is-scrolled' : ''}`}>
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

          <div className="header-meta">
            <span className="season-pill">2027.04.25 — 05.16</span>
          </div>
        </div>
      </header>

      {/* Mobile thumb-friendly bottom tab bar (visible on <= 820px) */}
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
              <Icon size={21} weight={active ? 'fill' : 'regular'} aria-hidden="true" />
              <span>{shortLabel}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
