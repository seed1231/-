import { searchTrip } from '../utils/search';
import { useLayoutEffect, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bed, Ticket, Wallet, SuitcaseRolling,
  CalendarDots,
  ForkKnife,
  MagnifyingGlass,
  MapPin,
  X,
} from '@phosphor-icons/react';
import { TICKETS } from '../data/tickets';
import { DAYS, MEALS, MEAL_CITIES, STAYS } from '../data/tripData';
import { MICHELIN_RESTAURANTS } from '../data/michelin';
import { EXTRA_MEALS, OTHER_VENUES } from '../data/extraMeals';
import { ALL_GEO_PLACES } from '../data/geoPlaces';
import { ALL_PACKING_ITEMS, PACKING_IMPORTANT_NOTES } from '../data/packing';
import { SLOT_PHOTO_GUIDES } from '../data/photoSpots';
import { LUXURY_BAGS, SCENIC_MAGNETS } from '../data/souvenirs';

const QUICK_TAGS = ['訂票', '旅費', '行李', '鹽礦', '炸豬排', '旅拍'];
const FILTERS = [['all','全部'], ['day','行程'], ['place','地點'], ['meal','餐廳'], ['stay','住宿'], ['ticket','票券']];

export function CommandSearch({
  getCurrentDay,
  isOpen,
  onClose,
  onJumpToDay,
  onOpenDossierTab,
  onOpenPlaceInGoogleMap,
}) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const dialogRef = useRef(null);
  const listRef = useRef(null);
  const [filter, setFilter] = useState('all');

  useLayoutEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setFilter('all');
    setActiveIdx(0);
    const dialog = dialogRef.current;
    dialog.showModal();
    inputRef.current.focus({ preventScroll: true });
    const viewport = window.visualViewport;
    function fitKeyboard() {
      dialog.style.setProperty('--search-height', (viewport?.height ?? window.innerHeight) + 'px');
      dialog.style.setProperty('--search-top', (viewport?.offsetTop ?? 0) + 'px');
    }
    fitKeyboard();
    viewport?.addEventListener('resize', fitKeyboard);
    viewport?.addEventListener('scroll', fitKeyboard);
    return () => {
      viewport?.removeEventListener('resize', fitKeyboard);
      viewport?.removeEventListener('scroll', fitKeyboard);
      dialog.close();
    };
  }, [isOpen]);

  const index = useMemo(() => {
    if (!isOpen) return [];
    const items = [];

    DAYS.forEach((_, idx) => {
      const d = getCurrentDay(idx);
      const slots = d.schedule;
      const slotText = slots.map((s) => `${s.title} ${s.detail} ${s.cost || ''}`).join(' ');
      items.push({
        id: `day-${idx}`,
        type: 'day',
        badge: `Day ${String(idx + 1).padStart(2, '0')} · ${d.day}`,
        title: `${d.city}｜${d.title}`,
        sub: d.summary?.[2] || d.summary?.[1] || '',
        haystack: `day ${idx + 1} ${d.day} ${d.city} ${d.title} ${slotText} ${d.summary.join(" ")} ${(TICKETS[d.plan] || []).map(([kind,label]) => kind + label).join(" ")}`.toLowerCase(),
        action: () => onJumpToDay(idx, 'hourly'),
      });
      if (TICKETS[d.plan]) items.push({
        id: `ticket-${idx}`, type: 'ticket',
        badge: `Day ${idx+1} · ${d.day} · 票券`,
        title: `${d.city}｜交通與訂票`,
        sub: TICKETS[d.plan].map(([, name]) => name).join(' · '),
        haystack: `票務 門票 車票 班次 ${d.title} ${TICKETS[d.plan].map(([kind, name]) => kind + name).join(' ')}`,
        action: () => onJumpToDay(idx, 'notes'),
      });
    });

    Object.entries(MEALS).forEach(([code, m]) => {
      const city = MEAL_CITIES[code[0]] || '';
      const dishNames = (m.dishes || []).map((x) => `${x.name} ${x.note}`).join(' ');
      items.push({
        id: `meal-${code}`,
        type: 'meal',
        badge: `美食 · ${city}`,
        title: m.name,
        sub: m.dishes?.[0]?.name ? `必點：${m.dishes.map((d) => d.name.split('（')[0]).join(' / ')}` : m.when,
        haystack: `餐廳 ${code} ${city} ${m.name} ${m.when} ${m.info} ${dishNames} ${m.orderTip || ''}`.toLowerCase(),
        action: () => onOpenDossierTab('meals', `meal-${code}`),
      });
    });

    Object.entries(EXTRA_MEALS).forEach(([code, m]) => {
      const dishNames = (m.dishes || []).map((x) => `${x.name} ${x.note}`).join(' ');
      items.push({
        id: `extra-${code}`,
        type: 'meal',
        badge: `沿線餐館 · ${m.city}`,
        title: m.name,
        sub: m.when,
        haystack: `餐廳 ${code} ${m.city} ${m.name} ${m.when} ${m.info} ${dishNames}`.toLowerCase(),
        action: () => onOpenDossierTab('meals', `meal-${code}`),
      });
    });

    OTHER_VENUES.forEach(venue => {
      items.push({
        id: `venue-${venue.i}`, type: 'meal',
        badge: `甜點與備案 · ${venue.day}`,
        title: venue.name, sub: venue.note,
        haystack: `甜點 咖啡 備案 ${venue.note}`,
        action: () => onOpenDossierTab('meals', `venue-${venue.i}`),
      });
    });

    MICHELIN_RESTAURANTS.forEach((m) => {
      const dishNames = (m.dishes || []).map((x) => `${x.name} ${x.note}`).join(' ');
      items.push({
        id: `mich-${m.id}`,
        type: 'meal',
        badge: `精選餐廳 · ${m.city}`,
        title: m.name,
        sub: `${m.award} · ${m.price}`,
        haystack: `${m.dayHint} ${m.id} ${m.city} ${m.name} ${m.subtitle} ${m.award} ${m.price} ${m.tip} ${dishNames}`.toLowerCase(),
        action: () => onOpenDossierTab('michelin', `mich-${m.id}`),
      });
    });

    Object.entries(STAYS).forEach(([code, s]) => {
      items.push({
        id: `stay-${code}`,
        type: 'stay',
        badge: `住宿 · ${s.city}`,
        title: s.name,
        sub: `${s.dates} · ${s.price}`,
        haystack: `飯店 旅館 ${code} ${s.city} ${s.name} ${s.dates} ${s.station} ${s.price} ${s.info}`.toLowerCase(),
        action: () => onOpenDossierTab('stays', `stay-${code}`),
      });
    });

    ALL_GEO_PLACES.forEach((p) => {
      if (p.category === 'hotel' || p.category === 'meal') return;
      items.push({
        id: `geo-${p.id}`,
        type: 'place',
        badge: `座標 · ${p.city}`,
        title: p.name,
        sub: p.note || p.en,
        haystack: `${p.city} ${p.name} ${p.en || ''} ${p.note || ''}`.toLowerCase(),
        action: () => onOpenPlaceInGoogleMap(p.id),
      });
    });

    ALL_PACKING_ITEMS.forEach((p) => {
      items.push({
        id: `pack-${p.id}`,
        type: 'other',
        badge: `攜帶物品 · ${p.carry}`,
        title: p.name,
        sub: `${p.groupTitle}｜${p.note}`,
        haystack: `攜帶物品 攜帶 物品 清單 行李 備註 打包 ${p.groupTitle} ${p.name} ${p.carry} ${p.priority} ${p.note}`.toLowerCase(),
        action: () => onOpenDossierTab('packing', `pack-${p.id}`),
      });
    });

    PACKING_IMPORTANT_NOTES.forEach((n) => {
      items.push({
        id: `note-${n.id}`,
        type: 'other',
        badge: `行前備註 · ${n.tag}`,
        title: n.title,
        sub: n.body,
        haystack: `備註 提醒 注意 攜帶 物品 ${n.tag} ${n.title} ${n.body}`.toLowerCase(),
        action: () => onOpenDossierTab('packing', `note-${n.id}`),
      });
    });

    Object.entries(SLOT_PHOTO_GUIDES).forEach(([key, guide]) => {
      const [dayId, time] = key.split('|');
      const dayIdx = DAYS.findIndex((_, i) => DAYS[getCurrentDay(i).plan]?.id === dayId);
      if (dayIdx < 0) return;
      const d = getCurrentDay(dayIdx);
      const slot = d.schedule.find((s) => s.time === time);
      if (!slot) return;
      items.push({
        id: `photo-${key}`,
        type: 'day',
        badge: `${guide.tags[0]} · ${d.day} ${time}`,
        title: `${d.city}｜${slot.title}`,
        sub: guide.spot ? `機位：${guide.spot}` : guide.tip,
        haystack: `拍攝 攝影 旅拍 vlog 機位 打卡 拍照 ${guide.tags.join(' ')} ${d.day} ${d.city} ${slot.title} ${guide.spot || ''} ${guide.tip}`.toLowerCase(),
        action: () => onJumpToDay(dayIdx, 'hourly', time),
      });
    });

    items.push({
      id: 'dossier-budget',
      type: 'budget',
      badge: '旅費結構分析',
      title: '22 天總旅費互動結構分析（單人／雙人精算）',
      sub: '機票、19 晚住宿、餐飲、跨國交通、門票與城市稅完整拆解',
      haystack: '旅費 預算 總旅費 費用 花費 結構 分析 機票 budget cost'.toLowerCase(),
      action: () => onOpenDossierTab('budget', `dossier-budget`),
    });

    LUXURY_BAGS.forEach((b) => {
      const modelsStr = b.models.map((m) => `${m.name} ${m.eur} ${m.twdAfterTax}`).join(' ');
      items.push({
        id: `bag-${b.id}`,
        type: 'other',
        badge: `維也納買包 · ${b.tier}`,
        title: b.brand,
        sub: `${b.models[0].name}（${b.models[0].eur}｜${b.models[0].twdAfterTax}）`,
        haystack: `精品 包 包款 買包 退稅 維也納 kohlmarkt graben ${b.tier} ${b.brand} ${b.address} ${modelsStr} ${b.tip}`.toLowerCase(),
        action: () => onOpenDossierTab('souvenirs', `bag-${b.id}`),
      });
    });

    SCENIC_MAGNETS.forEach((m) => {
      items.push({
        id: `mag-${m.id}`,
        type: 'other',
        badge: `風景磁鐵 · ${m.spot.split('｜')[0]}`,
        title: m.title,
        sub: `${m.material}｜${m.price}`,
        haystack: `磁鐵 冰箱磁鐵 紀念品 風景區 ${m.spot} ${m.title} ${m.material} ${m.where} ${m.tip}`.toLowerCase(),
        action: () => onOpenDossierTab('souvenirs', `mag-${m.id}`),
      });
    });

    return items;
  }, [isOpen, getCurrentDay, onJumpToDay, onOpenDossierTab, onOpenPlaceInGoogleMap]);

  const results = useMemo(() => {
    const pool = filter === 'all' ? index : index.filter(item => item.type === filter);
    if (query.trim()) return searchTrip(pool, query);
    return filter === 'all' || filter === 'day' ? pool.filter(item => item.id.startsWith('day-')) : pool;
  }, [query, index, filter]);

  useLayoutEffect(() => {
    setActiveIdx(0);
    if (listRef.current) listRef.current.scrollTop = 0;
  }, [query, filter]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.isComposing || e.keyCode === 229 || e.target !== inputRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const next = (activeIdx + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % (results.length || 1);
        listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' });
        setActiveIdx(next);
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        results[activeIdx].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, results, activeIdx, onClose]);

  if (!isOpen) return null;

  const renderIcon = (type) => {
    if (type === 'ticket') return <Ticket size={18} />;
    if (type === 'budget') return <Wallet size={18} />;
    if (type === 'other') return <SuitcaseRolling size={18} />;
    if (type === 'meal') return <ForkKnife size={16} weight="bold" aria-hidden="true" />;
    if (type === 'stay') return <Bed size={16} weight="bold" aria-hidden="true" />;
    if (type === 'place') return <MapPin size={16} weight="bold" aria-hidden="true" />;
    return <CalendarDots size={16} weight="bold" aria-hidden="true" />;
  };

  return (
    <dialog ref={dialogRef} onCancel={onClose}
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="全站快速搜尋"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-modal">
        <div className="cmd-input-row">
          <MagnifyingGlass size={19} weight="bold" className="cmd-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="日期、景點、餐廳或票券"
            enterKeyHint="search" autoComplete="off"
            className="cmd-input"
            aria-label="輸入搜尋關鍵字"
          />
          {query && <button type="button" className="cmd-clear" onClick={() => {
            setQuery(''); setFilter('all'); inputRef.current.focus();
          }}>清除</button>}
          <button type="button" className="cmd-close-btn" onClick={onClose} aria-label="關閉搜尋">
            <X size={17} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="cmd-filters" role="group" aria-label="搜尋分類">
          {FILTERS.map(([id, label]) => (
            <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
        {!query && filter === 'all' && <div className="cmd-quick-tags" role="group" aria-label="熱門搜尋建議">
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className="cmd-tag-btn"
              onClick={() => { setQuery(tag); setFilter(tag === '訂票' ? 'ticket' : 'all'); }}
            >
              {tag}
            </button>
          ))}
        </div>}
        <div className="cmd-count" role="status">{!query && filter === 'all' ? '依日期找行程' : '搜尋結果'} · {results.length} 筆</div>
        <div ref={listRef} className="cmd-results" role="listbox" aria-label="搜尋結果">
          {results.length > 0 ? (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                className={`cmd-result-item ${idx === activeIdx ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  item.action();
                  onClose();
                }}
              >
                <span className={`cmd-item-ico is-${item.type}`}>{renderIcon(item.type)}</span>
                <span className="cmd-item-copy">
                  <strong>{item.title}</strong>
                  <small>{item.sub}</small>
                </span>
                <span className="cmd-item-badge">{item.badge}</span>
              </button>
            ))
          ) : (
            <p className="cmd-empty">找不到「{query}」的結果。{filter === 'all' ? '試試城市、菜名或日期，例如 5/10。' :
              <button type="button" onClick={() => setFilter('all')}>搜尋全部分類</button>}</p>
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ 切換結果</span>
          <span>Enter 立即跳轉</span>
          <span>ESC 關閉</span>
        </div>
      </div>
    </dialog>
  );
}
