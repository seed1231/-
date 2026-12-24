import { useCallback, useState } from 'react';
import { PLACES } from '../data/media';
import { GoogleMapExplorer } from './GoogleMapExplorer';

export function AtlasShowcase({
  dayIndex,
  selectedCity,
  onSelectCity,
  activeDay,
  activeBodyIndex,
  isAltSalzburg,
  isKarlovyVary,
  focusedPlaceId,
  getCurrentDay,
  onSelectDay,
  onAnnounce,
}) {
  const [cityPickSignal, setCityPickSignal] = useState(0);

  const handleManualCity = useCallback(
    (city) => {
      onSelectCity(city);
      setCityPickSignal((n) => n + 1);
    },
    [onSelectCity]
  );

  return (
    <section id="atlas" className="atlas-section page-view-padded" aria-labelledby="atlas-title">
      <div className="shell atlas-header">
        <div>
          <p className="eyebrow atlas-eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            INTERACTIVE GOOGLE MAPS ATLAS
          </p>
          <h1 id="atlas-title" className="atlas-heading">
            中歐四國 Google 導覽地圖與座標規劃
          </h1>
        </div>
      </div>

      {/* Main Stage (Google Maps Explorer) */}
      <div className="shell">
        <div className="atlas-stage-frame">
          <div className="atlas-viewport">
            <GoogleMapExplorer
              dayIndex={dayIndex}
              selectedCity={selectedCity}
              activeDay={activeDay}
              activeBodyIndex={activeBodyIndex}
              isAltSalzburg={isAltSalzburg}
              isKarlovyVary={isKarlovyVary}
              focusedPlaceId={focusedPlaceId}
              cityPickSignal={cityPickSignal}
              getCurrentDay={getCurrentDay}
              onSelectDay={onSelectDay}
              onSelectCity={handleManualCity}
              onFocusCity={onSelectCity}
              onAnnounce={onAnnounce}
            />
          </div>

          {/* City Selector Rail (controls Google Maps city filter) */}
          <div className="atlas-city-rail" role="group" aria-label="選擇路線城市">
            {PLACES.map((place) => {
              const active = selectedCity === place.name;
              return (
                <button
                  key={place.name}
                  type="button"
                  className={`atlas-city-pill ${active ? 'is-active' : ''} ${
                    place.type === 'daytrip' ? 'is-daytrip' : ''
                  }`}
                  onClick={() => handleManualCity(place.name)}
                  aria-pressed={active}
                >
                  <span>{place.name}</span>
                  <small>{place.type === 'daytrip' ? '往返' : '住宿'}</small>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
