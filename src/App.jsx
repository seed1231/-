import { MobileHome } from './components/MobileHome';
import { useCompactLayout } from './hooks/useCompactLayout';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUp } from '@phosphor-icons/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { JourneyPhilosophy } from './components/JourneyPhilosophy';
import { AtlasShowcase } from './components/AtlasShowcase';
import { ChapterRail } from './components/ChapterRail';
import { MasterOverview } from './components/MasterOverview';
import { ItinerarySection } from './components/ItinerarySection';
import { FullTourBrochure } from './components/FullTourBrochure';
import { DossierSection } from './components/DossierSection';
import { Footer } from './components/Footer';
import { CommandSearch } from './components/CommandSearch';
import { calendarItems } from './data/serviceReviews';
import { ChecklistDrawer, checklistStats } from './components/ChecklistDrawer';
import { ImageLightbox } from './components/ImageLightbox';
import { IntroPreloader } from './components/IntroPreloader';
import { LuxuryCursor } from './components/LuxuryCursor';
import { InteractivePassportStage } from './components/InteractivePassportStage';
import { getInitialDayIndex, useTripState } from './hooks/useTripState';
import { useReducedMotion } from './hooks/useReducedMotion';
import { usePackingState } from './hooks/usePackingState';

const VALID_PAGES = new Set(['home', 'map', 'itinerary', 'full', 'dossier']);
const CHECKLIST_STORAGE_KEY = 'ce2027_checklist_v1';

function loadChecklist() {
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function parsePageFromHash() {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (VALID_PAGES.has(raw)) return raw;
  const params = new URLSearchParams(window.location.search);
  if (params.get('day') && !window.location.hash) return 'itinerary';
  return 'home';
}

export default function App() {
  const compact = useCompactLayout();
  const [destination, setDestination] = useState({ serial: 0 });
  const reducedMotion = useReducedMotion();
  const mainRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(parsePageFromHash);
  const [dossierTab, setDossierTab] = useState('stays');

  const [showBackTop, setShowBackTop] = useState(false);

  // Interactive Awwwards Overlays
  const [searchOpen, setSearchOpen] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(() => window.location.hash === '#/checklist');
  const [checkedMap, setCheckedMap] = useState(loadChecklist);
  const [lightboxState, setLightboxState] = useState(null);
  const packingState = usePackingState();

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global Cmd+K / Ctrl+K Command Palette Shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if (document.querySelector('.drawer-backdrop[open], .lightbox-backdrop[open]')) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Resilient Image Loader: auto-retry transiently failed images on mobile networks (up to 2 retries)
  useEffect(() => {
    const onImgError = (e) => {
      const target = e.target;
      if (!(target instanceof HTMLImageElement)) return;
      // Map tiles handle their own provider fallback; never mutate tile URLs with ?retry=
      if (target.classList.contains('gmap-tile-img') || target.classList.contains('rmap-tile-img')) return;
      const src = target.getAttribute('src');
      if (!src || src.startsWith('data:')) return;
      const tries = Number(target.dataset.retryCount || 0);
      if (tries >= 2) return;
      target.dataset.retryCount = String(tries + 1);
      const baseSrc = target.dataset.origSrc || src;
      target.dataset.origSrc = baseSrc;
      const sep = baseSrc.includes('?') ? '&' : '?';
      window.setTimeout(() => {
        target.src = `${baseSrc}${sep}retry=${tries + 1}`;
      }, tries === 0 ? 600 : 1600);
    };
    document.addEventListener('error', onImgError, true);
    return () => document.removeEventListener('error', onImgError, true);
  }, []);

  // Smooth GSAP Editorial Page Entrance on page switch
  useEffect(() => {
    if (reducedMotion || !mainRef.current) return undefined;
    const tween = gsap.fromTo(
      mainRef.current,
      { opacity: 0.25, y: 12 },
      { opacity: 1, y: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
    return () => tween.kill();
  }, [currentPage, reducedMotion]);

  // Delegated Lightbox Zoom on Landmark, Dish, Venue & Hotel Photos
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return undefined;
    const SELECTOR =
      '.brochure-day-photo img, .bmeal-thumb img, .brochure-stay-thumb img, .meal-photo-tile img, .dossier-card-media img, .stay-photo-frame img, .spg-photo img';
    const onClick = (e) => {
      const img = e.target.closest(SELECTOR);
      if (!img || !img.src) return;
      // Don't hijack click if image is inside an interactive link or button
      if (img.closest('a, button')) return;
      const scope =
        img.closest('.meal-dual-media, .bmeal-thumbs, .brochure-day-article, .meal-ledger-card') ||
        img.parentElement;
      const siblings = Array.from(scope.querySelectorAll('img')).filter((i) => i.src);
      const images = siblings.length
        ? siblings.map((i) => ({ src: i.currentSrc || i.src, alt: i.alt }))
        : [{ src: img.currentSrc || img.src, alt: img.alt }];
      const idx = Math.max(0, siblings.indexOf(img));
      setLightboxState({ images, index: idx });
    };
    el.addEventListener('click', onClick);
    return () => el.removeEventListener('click', onClick);
  }, []);

  const handleToggleChecklist = useCallback((id) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  }, []);

  const handleResetChecklist = useCallback(() => {
    if (!window.confirm('要清除所有行前預訂勾選嗎？')) return;
    setCheckedMap({});
    try {
      window.localStorage.removeItem(CHECKLIST_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const handleStepLightbox = useCallback((delta) => {
    setLightboxState((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      const nextIdx = (prev.index + delta + prev.images.length) % prev.images.length;
      return { ...prev, index: nextIdx };
    });
  }, []);

  const {
    dayIndex,
    activeDay,
    activeBodyIndex,
    tripState,
    selectedCity,
    setSelectedCity,
    announcement,
    announce,
    getCurrentDay,
    getLandmarkDay,
    getLandmarkNote,
    selectDay,
    toggleSwap,
    toggleAlternate,
    toggleLakeCruise,
    toggleKarlovyVary,
    setTimeValue,
  } = useTripState();
  const transportChecks = useMemo(() => calendarItems(getCurrentDay), [getCurrentDay]);
  const { done: checklistDone, total: checklistTotal } = checklistStats(transportChecks, checkedMap);

  useEffect(() => {
    const onHistoryChange = () => {
      const next = parsePageFromHash();
      setSearchOpen(false);
      setChecklistOpen(window.location.hash === '#/checklist');
      setLightboxState(null);
      selectDay(getInitialDayIndex(), { fromHistory: true });
      const { panel, tab } = window.history.state || {};
      if (next === 'dossier' && tab) setDossierTab(tab);
      setDestination(prev => ({ serial: prev.serial + 1, panel }));
      setCurrentPage(next);
    };
    window.addEventListener('popstate', onHistoryChange);
    return () => window.removeEventListener('popstate', onHistoryChange);
  }, [selectDay]);

  const navigateTo = useCallback(
    (pageId, options = {}) => {
      const target = VALID_PAGES.has(pageId) ? pageId : 'home';
      if (target === 'dossier' && options.tab) {
        setDossierTab(options.tab);
      }
      if (target !== currentPage || options.panel || options.tab || options.placeId) {
        setDestination(prev => ({ serial: prev.serial + 1, ...options }));
      }
      setCurrentPage(target);
      const nextHash = target === 'home' ? '#/' : `#/${target}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState({ panel: options.panel, tab: options.tab }, '', `${window.location.pathname}${window.location.search}${nextHash}`);
      }
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'instant' });
    },
    [reducedMotion, currentPage]
  );

  const handleSelectChapter = useCallback(
    (startIndex, city) => {
      setSelectedCity(city);
      navigateTo('itinerary');
      selectDay(startIndex);
    },
    [setSelectedCity, selectDay, navigateTo]
  );

  const handleFocusCityInAtlas = useCallback(
    (city) => {
      setSelectedCity(city);
      navigateTo('map');
      announce(`已於 Google 地圖聚焦 ${city}`);
    },
    [setSelectedCity, navigateTo, announce]
  );

  const handleOpenPlaceInGoogleMap = useCallback(
    (placeId, dayIndex) => {
      navigateTo('map', { placeId });
      if (Number.isInteger(dayIndex)) selectDay(dayIndex);
    },
    [navigateTo, selectDay]
  );

  const handleJumpToDay = useCallback(
    (idx, panel, time) => {
      navigateTo('itinerary', { panel, time });
      selectDay(idx);
    },
    [selectDay, navigateTo]
  );

  const handleOpenGoogleMap = useCallback(() => {
    navigateTo('map');
  }, [navigateTo]);

  const isAltSalzburg = tripState.alternate && activeBodyIndex === 15;
  const isKarlovyVary = Boolean(tripState.karlovyVary) && activeBodyIndex === 12;

  return (
    <div className="page-shell">
      {!compact && <IntroPreloader reducedMotion={reducedMotion} />}
      <LuxuryCursor reducedMotion={reducedMotion} />

      <a className="skip-link" href="#main-content" onClick={e => {
        e.preventDefault();
        mainRef.current.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: 'instant' });
      }}>
        跳至主要內容
      </a>

      <Header
        currentPage={currentPage}
        keepVisible={compact && currentPage === 'dossier'}
        onNavigate={navigateTo}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenChecklist={() => setChecklistOpen(true)}
        checklistDone={checklistDone}
        checklistTotal={checklistTotal}
      />

      <main tabIndex={-1} id="main-content" ref={mainRef} className="page-main">
        {currentPage === 'home' && (
          <>
            {compact ? <MobileHome dayIndex={dayIndex} getCurrentDay={getCurrentDay}
              selectDay={selectDay} onSearch={() => setSearchOpen(true)} onDay={handleJumpToDay}
              onNavigate={tab => navigateTo('dossier', { tab })} /> : (
              <Hero alternate={tripState.alternate}
                reducedMotion={reducedMotion}
                onOpenItinerary={() => navigateTo('itinerary')}
                onOpenFullBrochure={() => navigateTo('full')}
                onOpenGoogleMap={handleOpenGoogleMap}
              />
            )}
            {compact && <MasterOverview compact getCurrentDay={getCurrentDay} tripState={tripState}
              onJumpToDay={handleJumpToDay} onOpenPlaceInGoogleMap={handleOpenPlaceInGoogleMap} />}
            <InteractivePassportStage tripState={tripState}
              onJumpToDay={handleJumpToDay}
              onStartAtlasTour={handleOpenGoogleMap}
              reducedMotion={reducedMotion}
            />
            <JourneyPhilosophy
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />
            <ChapterRail tripState={tripState}
              activeDayIndex={dayIndex}
              onSelectChapter={handleSelectChapter}
              onStartAtlasTour={handleOpenGoogleMap}
              reducedMotion={reducedMotion}
            />
            {!compact && <MasterOverview
              getCurrentDay={getCurrentDay}
              tripState={tripState}
              onJumpToDay={handleJumpToDay}
              onOpenPlaceInGoogleMap={handleOpenPlaceInGoogleMap}
            />}
          </>
        )}

        {currentPage === 'map' && (
          <AtlasShowcase key={destination.serial}
            dayIndex={dayIndex}
            selectedCity={selectedCity}
            onSelectCity={(city) => {
              setSelectedCity(city);
              announce(`已選擇 ${city}`);
            }}
            activeDay={activeDay}
            activeBodyIndex={activeBodyIndex}
            isAltSalzburg={isAltSalzburg}
            isKarlovyVary={isKarlovyVary}
            focusedPlaceId={destination.placeId}
            getCurrentDay={getCurrentDay}
            onSelectDay={(idx) => selectDay(idx)}
            onAnnounce={announce}
          />
        )}

        {currentPage === 'itinerary' && (
          <ItinerarySection key={destination.serial} initialPanel={destination.panel} initialTime={destination.time}
            dayIndex={dayIndex}
            activeDay={activeDay}
            activeBodyIndex={activeBodyIndex}
            tripState={tripState}
            getCurrentDay={getCurrentDay}
            getLandmarkNote={getLandmarkNote}
            onSelectDay={(idx) => selectDay(idx)}
            onToggleSwap={toggleSwap}
            onToggleAlternate={toggleAlternate}
            onToggleLakeCruise={toggleLakeCruise}
            onToggleKarlovyVary={toggleKarlovyVary}
            onTimeChange={setTimeValue}
            onFocusCityInAtlas={handleFocusCityInAtlas}
            onOpenPlaceInGoogleMap={handleOpenPlaceInGoogleMap}
            onAnnounce={announce}
            reducedMotion={reducedMotion}
          />
        )}

        {currentPage === 'full' && (
          <FullTourBrochure
            tripState={tripState}
            getCurrentDay={getCurrentDay}
            onJumpToDay={handleJumpToDay}
            onOpenPlaceInGoogleMap={handleOpenPlaceInGoogleMap}
          />
        )}

        {currentPage === 'dossier' && (
          <DossierSection getCurrentDay={getCurrentDay} tripState={tripState} key={destination.serial} targetId={destination.targetId}
            activeTab={dossierTab}
            onTabChange={tab => {
              setDossierTab(tab);
              window.history.replaceState({ ...window.history.state, tab }, '');
            }}
            onJumpToDay={handleJumpToDay}
            onOpenPlaceInGoogleMap={handleOpenPlaceInGoogleMap}
            packingState={packingState}
            reducedMotion={reducedMotion}
          />
        )}
      </main>

      <Footer onHome={() => navigateTo('home')} />

      {showBackTop && (
        <button
          type="button"
          className="m3-back-top-fab"
          aria-label="回到頁面頂部"
          onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
        >
          <ArrowUp size={18} weight="bold" aria-hidden="true" />
          <span>頂部</span>
        </button>
      )}

      <CommandSearch
        getCurrentDay={getCurrentDay}
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToDay={handleJumpToDay}
        onOpenDossierTab={(tab, targetId) => navigateTo('dossier', { tab, targetId })}
        onOpenPlaceInGoogleMap={handleOpenPlaceInGoogleMap}
      />

      <ChecklistDrawer
        transportChecks={transportChecks}
        getCurrentDay={getCurrentDay}
        isOpen={checklistOpen}
        onClose={() => {
          setChecklistOpen(false);
          if (window.location.hash === '#/checklist') window.history.replaceState({}, '', '#/');
        }}
        checkedMap={checkedMap}
        onToggleItem={handleToggleChecklist}
        onReset={handleResetChecklist}
        packingState={packingState}
        onOpenFullPacking={() => {
          setChecklistOpen(false);
          navigateTo('dossier', { tab: 'packing' });
        }}
      />

      <ImageLightbox
        state={lightboxState}
        onClose={() => setLightboxState(null)}
        onStep={handleStepLightbox}
      />

      <div className="sr-only" role="status" aria-live="polite">
        {announcement}
      </div>
    </div>
  );
}
