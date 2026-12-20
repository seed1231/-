import { useCallback, useEffect, useRef, useState } from 'react';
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
import { ChecklistDrawer, TOTAL_CHECKLIST_ITEMS } from './components/ChecklistDrawer';
import { ImageLightbox } from './components/ImageLightbox';
import { IntroPreloader } from './components/IntroPreloader';
import { LuxuryCursor } from './components/LuxuryCursor';
import { InteractivePassportStage } from './components/InteractivePassportStage';
import { useTripState } from './hooks/useTripState';
import { useReducedMotion } from './hooks/useReducedMotion';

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
  if (params.get('day') && !raw) return 'itinerary';
  return 'home';
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const mainRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(parsePageFromHash);
  const [mapMode, setMapMode] = useState('google');
  const [dossierTab, setDossierTab] = useState('stays');
  const [focusedPlaceId, setFocusedPlaceId] = useState(null);
  const [tourTrigger, setTourTrigger] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);

  // Interactive Awwwards Overlays
  const [searchOpen, setSearchOpen] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [checkedMap, setCheckedMap] = useState(loadChecklist);
  const [lightboxState, setLightboxState] = useState(null);

  const checklistDone = Object.values(checkedMap).filter(Boolean).length;

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Global Cmd+K / Ctrl+K Command Palette Shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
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
      '.brochure-day-photo img, .bmeal-thumb img, .brochure-stay-thumb img, .meal-photo-tile img, .dossier-card-media img, .stay-photo-frame img';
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
    toggleKarlovyVary,
    setTimeValue,
    itineraryLegs,
  } = useTripState();

  useEffect(() => {
    const onHashChange = () => {
      const next = parsePageFromHash();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback(
    (pageId, options = {}) => {
      const target = VALID_PAGES.has(pageId) ? pageId : 'home';
      if (target === 'dossier' && options.tab) {
        setDossierTab(options.tab);
      }
      setCurrentPage(target);
      const nextHash = target === 'home' ? '#/' : `#/${target}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', `${window.location.pathname}${window.location.search}${nextHash}`);
      }
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'instant' });
    },
    [reducedMotion]
  );

  const handleSelectChapter = useCallback(
    (startIndex, city) => {
      setSelectedCity(city);
      selectDay(startIndex);
      navigateTo('itinerary');
    },
    [setSelectedCity, selectDay, navigateTo]
  );

  const handleFocusCityInAtlas = useCallback(
    (city) => {
      setSelectedCity(city);
      setMapMode('3d');
      navigateTo('map');
      announce(`已於 3D 地圖聚焦 ${city}`);
    },
    [setSelectedCity, navigateTo, announce]
  );

  const handleOpenPlaceInGoogleMap = useCallback(
    (placeId) => {
      setFocusedPlaceId(placeId);
      setMapMode('google');
      navigateTo('map');
    },
    [navigateTo]
  );

  const handleJumpToDay = useCallback(
    (idx) => {
      selectDay(idx);
      navigateTo('itinerary');
    },
    [selectDay, navigateTo]
  );

  const handleStartAtlasTour = useCallback(() => {
    setMapMode('3d');
    navigateTo('map');
    setTourTrigger((n) => n + 1);
  }, [navigateTo]);

  const handleOpenGoogleMap = useCallback(() => {
    setMapMode('google');
    navigateTo('map');
  }, [navigateTo]);

  const isAltSalzburg = tripState.alternate && activeBodyIndex === 9;
  const isKarlovyVary = Boolean(tripState.karlovyVary) && activeBodyIndex === 17;

  return (
    <div className="page-shell">
      <IntroPreloader reducedMotion={reducedMotion} />
      <LuxuryCursor reducedMotion={reducedMotion} />

      <a className="skip-link" href="#main-content">
        跳至主要內容
      </a>

      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenChecklist={() => setChecklistOpen(true)}
        checklistDone={checklistDone}
        checklistTotal={TOTAL_CHECKLIST_ITEMS}
      />

      <main id="main-content" ref={mainRef} className="page-main">
        {currentPage === 'home' && (
          <>
            <Hero
              reducedMotion={reducedMotion}
              onOpenItinerary={() => navigateTo('itinerary')}
              onOpenFullBrochure={() => navigateTo('full')}
              onStartAtlasTour={handleStartAtlasTour}
              onOpenGoogleMap={handleOpenGoogleMap}
            />
            <InteractivePassportStage
              onJumpToDay={handleJumpToDay}
              onStartAtlasTour={handleStartAtlasTour}
              reducedMotion={reducedMotion}
            />
            <JourneyPhilosophy
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />
            <ChapterRail
              activeDayIndex={dayIndex}
              onSelectChapter={handleSelectChapter}
              onStartAtlasTour={handleStartAtlasTour}
              reducedMotion={reducedMotion}
            />
            <MasterOverview
              getCurrentDay={getCurrentDay}
              tripState={tripState}
              onJumpToDay={handleJumpToDay}
              onOpenPlaceInGoogleMap={handleOpenPlaceInGoogleMap}
            />
          </>
        )}

        {currentPage === 'map' && (
          <AtlasShowcase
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
            mapMode={mapMode}
            onMapModeChange={setMapMode}
            focusedPlaceId={focusedPlaceId}
            getCurrentDay={getCurrentDay}
            onSelectDay={(idx) => selectDay(idx)}
            getLandmarkDay={getLandmarkDay}
            getLandmarkNote={getLandmarkNote}
            onJumpToDay={handleJumpToDay}
            onAnnounce={announce}
            itineraryLegs={itineraryLegs}
            reducedMotion={reducedMotion}
            tourTrigger={tourTrigger}
          />
        )}

        {currentPage === 'itinerary' && (
          <ItinerarySection
            dayIndex={dayIndex}
            activeDay={activeDay}
            activeBodyIndex={activeBodyIndex}
            tripState={tripState}
            getCurrentDay={getCurrentDay}
            getLandmarkNote={getLandmarkNote}
            onSelectDay={(idx) => selectDay(idx)}
            onToggleSwap={toggleSwap}
            onToggleAlternate={toggleAlternate}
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
          <DossierSection
            activeTab={dossierTab}
            onTabChange={setDossierTab}
            onJumpToDay={handleJumpToDay}
            onOpenPlaceInGoogleMap={handleOpenPlaceInGoogleMap}
            reducedMotion={reducedMotion}
          />
        )}
      </main>

      <Footer />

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
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToDay={handleJumpToDay}
        onOpenDossierTab={(tab) => navigateTo('dossier', { tab })}
        onOpenPlaceInGoogleMap={handleOpenPlaceInGoogleMap}
      />

      <ChecklistDrawer
        isOpen={checklistOpen}
        onClose={() => setChecklistOpen(false)}
        checkedMap={checkedMap}
        onToggleItem={handleToggleChecklist}
        onReset={handleResetChecklist}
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
