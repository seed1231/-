import { useCallback, useEffect, useState } from 'react';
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
import { useTripState } from './hooks/useTripState';
import { useReducedMotion } from './hooks/useReducedMotion';

const VALID_PAGES = new Set(['home', 'map', 'itinerary', 'full', 'dossier']);

function parsePageFromHash() {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (VALID_PAGES.has(raw)) return raw;
  // Direct ?day=... query link opens itinerary immediately for usability
  const params = new URLSearchParams(window.location.search);
  if (params.get('day') && !raw) return 'itinerary';
  return 'home';
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const [currentPage, setCurrentPage] = useState(parsePageFromHash);
  // Default Map view directly to Google Maps Guided Tour Planner for first-time travelers
  const [mapMode, setMapMode] = useState('google');
  const [dossierTab, setDossierTab] = useState('stays');
  const [focusedPlaceId, setFocusedPlaceId] = useState(null);
  const [tourTrigger, setTourTrigger] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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

  // Sync browser Back/Forward hash navigation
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
      <a className="skip-link" href="#main-content">
        跳至主要內容
      </a>

      <Header currentPage={currentPage} onNavigate={navigateTo} />

      <main id="main-content" className="page-main">
        {currentPage === 'home' && (
          <>
            <Hero
              reducedMotion={reducedMotion}
              onOpenItinerary={() => navigateTo('itinerary')}
              onOpenFullBrochure={() => navigateTo('full')}
              onStartAtlasTour={handleStartAtlasTour}
              onOpenGoogleMap={handleOpenGoogleMap}
            />
            <JourneyPhilosophy
              onNavigate={navigateTo}
              reducedMotion={reducedMotion}
            />
            <ChapterRail
              activeDayIndex={dayIndex}
              onSelectChapter={handleSelectChapter}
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

      <div className="sr-only" role="status" aria-live="polite">
        {announcement}
      </div>
    </div>
  );
}
