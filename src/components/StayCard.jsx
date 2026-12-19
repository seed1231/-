import { useState } from 'react';
import {
  ArrowSquareOut,
  Bed,
  Check,
  Copy,
  Footprints,
  MapPin,
  MapPinLine,
} from '@phosphor-icons/react';
import { STAY_TO_PLACE_ID } from '../data/geoPlaces';

export function buildWalkUrl(stay) {
  const query = new URLSearchParams({
    api: '1',
    origin: stay.origin,
    destination: stay.destination,
    travelmode: 'walking',
  });
  return `https://www.google.com/maps/dir/?${query.toString()}`;
}

export function StayCard({ stayCode, stay, onOpenPlaceInGoogleMap, onAnnounce }) {
  const [copied, setCopied] = useState(false);

  if (!stay) return null;

  const placeId = stayCode ? STAY_TO_PLACE_ID[stayCode] : null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(stay.address);
      setCopied(true);
      onAnnounce?.('已複製住宿地址');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onAnnounce?.('無法使用剪貼簿，請手動複製地址。');
    }
  };

  return (
    <section className="stay-card" aria-label="今晚住宿">
      {stay.photo && (
        <figure className="stay-photo-frame">
          <img
            src={stay.photo}
            alt={`${stay.name} 飯店實景`}
            width="640"
            height="360"
            loading="lazy"
          />
          <span className="stay-photo-city">{stay.city}</span>
        </figure>
      )}

      <div className="stay-card-head">
        <span className="stay-badge">
          <Bed size={15} weight="regular" aria-hidden="true" />
          <span>今晚住宿 · {stay.city}</span>
        </span>
        <span className="stay-dates">{stay.dates}</span>
      </div>

      <h3 className="stay-name">{stay.name}</h3>
      <p className="stay-price">
        <strong>{stay.price}</strong>
        <span> · 兩人一房含稅估價</span>
      </p>

      <div className="stay-address-row">
        <MapPin size={15} weight="regular" className="stay-pin-icon" aria-hidden="true" />
        <span>{stay.address}</span>
      </div>

      <div className="station-box">
        <div className="station-box-title">
          <Footprints size={15} weight="regular" aria-hidden="true" />
          <strong>{stay.station}</strong>
        </div>
        <span>{stay.walk}</span>
      </div>

      <p className="stay-tip">{stay.info}</p>

      {stay.bookingTip && (
        <div className="stay-booking-note">
          <strong>比價備註：</strong>
          <span>{stay.bookingTip}</span>
          {stay.bookingLinks && (
            <div className="stay-booking-links">
              {stay.bookingLinks.map((lnk) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-ext-link"
                >
                  <span>{lnk.label}</span>
                  <ArrowSquareOut size={12} weight="regular" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="stay-actions">
        {placeId && onOpenPlaceInGoogleMap && (
          <button
            type="button"
            className="copy-address-btn is-accent"
            onClick={() => onOpenPlaceInGoogleMap(placeId)}
          >
            <MapPinLine size={14} weight="regular" aria-hidden="true" />
            <span>Google 地圖定位</span>
          </button>
        )}

        <a
          href={buildWalkUrl(stay)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-ext-link"
        >
          <span>車站步行路線</span>
          <ArrowSquareOut size={14} weight="regular" aria-hidden="true" />
        </a>

        <a
          href={stay.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-ext-link"
        >
          <span>Booking.com</span>
          <ArrowSquareOut size={14} weight="regular" aria-hidden="true" />
        </a>

        <button type="button" className="copy-address-btn" onClick={handleCopy}>
          {copied ? (
            <>
              <Check size={14} weight="bold" aria-hidden="true" />
              <span>已複製</span>
            </>
          ) : (
            <>
              <Copy size={14} weight="regular" aria-hidden="true" />
              <span>複製地址</span>
            </>
          )}
        </button>
      </div>

      {stay.backup && (
        <div className="stay-backup-box">
          <div className="stay-backup-head">
            <h4>備案 · {stay.backup.name}</h4>
          </div>
          <p className="stay-backup-price">
            <strong>{stay.backup.price}</strong> · 含稅估價
          </p>
          <p className="stay-backup-info">{stay.backup.info}</p>
          <div className="stay-actions">
            {onOpenPlaceInGoogleMap && (
              <button
                type="button"
                className="copy-address-btn"
                onClick={() => onOpenPlaceInGoogleMap('stay-s1-backup')}
              >
                <MapPinLine size={14} weight="regular" aria-hidden="true" />
                <span>查看備案座標</span>
              </button>
            )}
            <a
              href={stay.backup.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-ext-link"
            >
              <span>Booking.com 查備案</span>
              <ArrowSquareOut size={14} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
