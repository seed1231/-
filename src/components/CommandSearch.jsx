import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bed,
  CalendarDots,
  ForkKnife,
  MagnifyingGlass,
  MapPin,
  X,
} from '@phosphor-icons/react';
import { TICKETS } from '../data/tickets';
import { DAYS, MEALS, MEAL_CITIES, STAYS } from '../data/tripData';
import { MICHELIN_RESTAURANTS } from '../data/michelin';
import { EXTRA_MEALS } from '../data/extraMeals';
import { ALL_GEO_PLACES } from '../data/geoPlaces';
import { ALL_PACKING_ITEMS, PACKING_IMPORTANT_NOTES } from '../data/packing';
import { SLOT_PHOTO_GUIDES } from '../data/photoSpots';
import { LUXURY_BAGS, SCENIC_MAGNETS } from '../data/souvenirs';

const QUICK_TAGS = ['旅拍', 'Vlog', '鹽礦', '塞切尼溫泉', '訂票', '攜帶物品', '哈修塔特', '藍調夜景'];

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

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  // Build unified search index across 22 days, 16 restaurants + 48 dishes, 6 stays, and 91 GPS places
  const index = useMemo(() => {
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
        action: () => onJumpToDay(idx),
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
        haystack: `${code} ${city} ${m.name} ${m.when} ${m.info} ${dishNames} ${m.orderTip || ''}`.toLowerCase(),
        action: () => onOpenDossierTab('meals'),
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
        haystack: `${code} ${m.city} ${m.name} ${m.when} ${m.info} ${dishNames}`.toLowerCase(),
        action: () => onOpenDossierTab('meals'),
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
        haystack: `${m.id} ${m.city} ${m.name} ${m.subtitle} ${m.award} ${m.price} ${m.tip} ${dishNames}`.toLowerCase(),
        action: () => onOpenDossierTab('michelin'),
      });
    });

    Object.entries(STAYS).forEach(([code, s]) => {
      items.push({
        id: `stay-${code}`,
        type: 'stay',
        badge: `住宿 · ${s.city}`,
        title: s.name,
        sub: `${s.dates} · ${s.price}`,
        haystack: `${code} ${s.city} ${s.name} ${s.dates} ${s.station} ${s.price} ${s.info}`.toLowerCase(),
        action: () => onOpenDossierTab('stays'),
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
        type: 'stay',
        badge: `攜帶物品 · ${p.carry}`,
        title: p.name,
        sub: `${p.groupTitle}｜${p.note}`,
        haystack: `攜帶 物品 清單 行李 備註 打包 ${p.groupTitle} ${p.name} ${p.carry} ${p.priority} ${p.note}`.toLowerCase(),
        action: () => onOpenDossierTab('packing'),
      });
    });

    PACKING_IMPORTANT_NOTES.forEach((n) => {
      items.push({
        id: `note-${n.id}`,
        type: 'stay',
        badge: `行前備註 · ${n.tag}`,
        title: n.title,
        sub: n.body,
        haystack: `備註 提醒 注意 攜帶 物品 ${n.tag} ${n.title} ${n.body}`.toLowerCase(),
        action: () => onOpenDossierTab('packing'),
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
        action: () => onJumpToDay(dayIdx),
      });
    });

    items.push({
      id: 'dossier-budget',
      type: 'stay',
      badge: '旅費結構分析',
      title: '22 天總旅費互動結構分析（單人／雙人精算）',
      sub: '機票、19 晚住宿、餐飲、跨國交通、門票與城市稅完整拆解',
      haystack: '旅費 預算 總旅費 費用 花費 結構 分析 機票 budget cost'.toLowerCase(),
      action: () => onOpenDossierTab('budget'),
    });

    LUXURY_BAGS.forEach((b) => {
      const modelsStr = b.models.map((m) => `${m.name} ${m.eur} ${m.twdAfterTax}`).join(' ');
      items.push({
        id: `bag-${b.id}`,
        type: 'stay',
        badge: `維也納買包 · ${b.tier}`,
        title: b.brand,
        sub: `${b.models[0].name}（${b.models[0].eur}｜${b.models[0].twdAfterTax}）`,
        haystack: `精品 包 包款 買包 退稅 維也納 kohlmarkt graben ${b.tier} ${b.brand} ${b.address} ${modelsStr} ${b.tip}`.toLowerCase(),
        action: () => onOpenDossierTab('souvenirs'),
      });
    });

    SCENIC_MAGNETS.forEach((m) => {
      items.push({
        id: `mag-${m.id}`,
        type: 'stay',
        badge: `風景磁鐵 · ${m.spot.split('｜')[0]}`,
        title: m.title,
        sub: `${m.material}｜${m.price}`,
        haystack: `磁鐵 冰箱磁鐵 紀念品 風景區 ${m.spot} ${m.title} ${m.material} ${m.where} ${m.tip}`.toLowerCase(),
        action: () => onOpenDossierTab('souvenirs'),
      });
    });

    return items;
  }, [getCurrentDay, onJumpToDay, onOpenDossierTab, onOpenPlaceInGoogleMap]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Curated starter highlights when empty
      return [
        index[1], // Day 2 Vienna
        index[5], // Day 6 Széchenyi
        index[9], // Day 10 Königssee + Salt Mine
        index[10], // Day 11 Hallstatt
        index[14], // Day 15 Prague Charles Bridge
        index[19], // Day 20 Wachau
      ].filter(Boolean);
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return index
      .filter((item) => tokens.every((t) => item.haystack.includes(t)))
      .slice(0, 12);
  }, [query, index]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (results.length ? (i + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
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
    if (type === 'meal') return <ForkKnife size={16} weight="bold" aria-hidden="true" />;
    if (type === 'stay') return <Bed size={16} weight="bold" aria-hidden="true" />;
    if (type === 'place') return <MapPin size={16} weight="bold" aria-hidden="true" />;
    return <CalendarDots size={16} weight="bold" aria-hidden="true" />;
  };

  return (
    <div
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
            placeholder="搜景點、餐廳、必點菜、飯店、車票或日期（例如：鹽礦、炸豬排、退稅）..."
            className="cmd-input"
            aria-label="輸入搜尋關鍵字"
          />
          <button type="button" className="cmd-close-btn" onClick={onClose} aria-label="關閉搜尋">
            <X size={17} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="cmd-quick-tags" role="group" aria-label="熱門搜尋建議">
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className="cmd-tag-btn"
              onClick={() => setQuery(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="cmd-results" role="listbox">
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
            <p className="cmd-empty">找不到「{query}」相關行程，試試搜尋城市、景點或菜名。</p>
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ 切換結果</span>
          <span>Enter 立即跳轉</span>
          <span>ESC 關閉</span>
        </div>
      </div>
    </div>
  );
}
