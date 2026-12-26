import { useCallback, useEffect, useMemo, useState } from 'react';
import { DAYS, resolveDay } from '../data/tripData';
import { LANDMARKS } from '../data/media';

const STORAGE_KEY = 'central-europe-guide-v1';
const EMPTY_STATE = { lakeCruise: true, swapped: false, alternate: false, karlovyVary: false, times: {} };

function dateIn(timeZone) {
  const fields = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const values = Object.fromEntries(fields.map((f) => [f.type, f.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function getInitialDayIndex() {
  if (typeof window === 'undefined') return 0;
  const params = new URLSearchParams(window.location.search);
  const linkedDate = params.get('day');
  const previousGuideLink = window.location.hash === '#guides';
  const today = DAYS.find(
    (d) => d.id === dateIn(d.city === '桃園' ? 'Asia/Taipei' : 'Europe/Vienna')
  )?.id;
  const targetId = linkedDate || (previousGuideLink ? '2027-04-26' : today);
  return Math.max(0, DAYS.findIndex((d) => d.id === targetId));
}

function loadSavedState() {
  if (typeof window === 'undefined') return { ...EMPTY_STATE };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...EMPTY_STATE,
      ...parsed,
      times: { ...(parsed.times || {}) },
    };
  } catch {
    return { ...EMPTY_STATE };
  }
}

export function useTripState() {
  const [dayIndex, setDayIndex] = useState(getInitialDayIndex);
  const [tripState, setTripState] = useState(loadSavedState);
  const [selectedCity, setSelectedCity] = useState(() => {
    const initial = resolveDay(dayIndex, tripState);
    return LANDMARKS[initial?.city] ? initial.city : '維也納';
  });
  const [announcement, setAnnouncement] = useState('');

  const announce = useCallback((msg) => {
    setAnnouncement(msg);
  }, []);

  const persist = useCallback(
    (next) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        announce('瀏覽器目前無法儲存變更。');
      }
    },
    [announce]
  );

  const getCurrentDay = useCallback(
    (position) => resolveDay(position, tripState),
    [tripState]
  );

  const getLandmarkDay = useCallback(
    (city) => {
      const position = LANDMARKS[city].at;
      return tripState.swapped && (position === 16 || position === 17)
        ? 33 - position
        : position;
    },
    [tripState.swapped]
  );

  const getLandmarkNote = useCallback(
    (city) => {
      if (city === '國王湖' && tripState.alternate) {
        return '5/10 已選薩爾茲堡雨天備案。此景點保留作為德國國王湖行程參考。';
      }
      const note = LANDMARKS[city].note;
      if (city === '薩爾茲堡' || city === '哈修塔特') {
        const day = getCurrentDay(getLandmarkDay(city));
        return `${day.day} ${day.plan === 24 ? day.summary[2] + ' 十二角峰營運待確認。' : note}`;
      }
      return note;
    },
    [tripState.alternate, getLandmarkDay, getCurrentDay]
  );

  const selectDay = useCallback(
    (position, options = {}) => {
      const clamped = Math.max(0, Math.min(DAYS.length - 1, position));
      setDayIndex(clamped);

      const d = getCurrentDay(clamped);
      const bodyIndex = d.bodyIndex;
      const nextCity =
        tripState.alternate && bodyIndex === 15
          ? '薩爾茲堡'
          : LANDMARKS[d.city]
            ? d.city
            : '維也納';
      setSelectedCity(nextCity);

      if (!options.fromHistory && typeof window !== 'undefined' && window.location.protocol !== 'file:') {
        const url = new URL(window.location.href);
        if (!url.hash && !url.searchParams.has('day')) url.hash = '/';
        url.searchParams.set('day', DAYS[clamped].id);
        if (options.jump) url.hash = 'itinerary';
        window.history.replaceState(window.history.state, '', url);
      }

      if (options.jump) {
        const el = document.getElementById('itinerary');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [getCurrentDay, tripState.alternate]
  );

  const toggleSwap = useCallback(() => {
    const times = { ...tripState.times };
    delete times.ferryArrive;
    delete times.hallstattTrain;
    delete times.badIschlArrival;
    delete times.salzburgBus;
    const next = { ...tripState, swapped: !tripState.swapped, times };
    setTripState(next);
    if (dayIndex === 16 || dayIndex === 17) setSelectedCity(resolveDay(dayIndex, next).city);
    persist(next);
    announce(next.swapped ? '已交換 5/11 與 5/12 行程。' : '已恢復原本日期。');
  }, [tripState, dayIndex, persist, announce]);

  const toggleAlternate = useCallback(() => {
    const next = { ...tripState, alternate: !tripState.alternate };
    setTripState(next);
    if (dayIndex === 15) setSelectedCity(resolveDay(dayIndex, next).city);
    persist(next);
    announce(next.alternate ? '5/10 已切換為薩爾茲堡雨天備案。' : '5/10 已恢復德國國王湖一日遊。');
  }, [tripState, dayIndex, persist, announce]);

  const toggleLakeCruise = useCallback(() => {
    const next = { ...tripState, lakeCruise: !tripState.lakeCruise };
    persist(next);
    setTripState(next);
    announce(next.lakeCruise ? '已恢復聖沃夫岡湖遊船主線。' : '已改為聖吉爾根直返。');
  }, [tripState, persist, announce]);

  const toggleKarlovyVary = useCallback(() => {
    setTripState((prev) => {
      const nextKv = !prev.karlovyVary;
      const next = { ...prev, karlovyVary: nextKv };
      persist(next);
      announce(
        nextKv
          ? '5/7 已切換為「卡羅維瓦利溫泉小鎮一日遊」方案。'
          : '5/7 已切回「布拉格新世界秘境巷與老城採買」方案。'
      );
      return next;
    });
  }, [persist, announce]);

  const setTimeValue = useCallback(
    (key, value) => {
      setTripState((prev) => {
        const next = {
          ...prev,
          times: { ...prev.times, [key]: value },
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  // Keyboard navigation (Left / Right arrow keys when not focused in inputs)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (document.querySelector('dialog[open]')) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowLeft' && dayIndex > 0) {
        selectDay(dayIndex - 1);
      } else if (e.key === 'ArrowRight' && dayIndex < DAYS.length - 1) {
        selectDay(dayIndex + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dayIndex, selectDay]);

  const itineraryLegs = useMemo(() => {
    const hallstattDay = getLandmarkDay('哈修塔特');
    return [
      { segment: 0, dayIndex: 4, back: false },
      { segment: 1, dayIndex: 8, back: false },
      { segment: 2, dayIndex: 13, back: false },
      { segment: 3, dayIndex: 14, back: false },
      ...(tripState.alternate
        ? []
        : [
            { segment: 5, dayIndex: 15, back: false },
            { segment: 5, dayIndex: 15, back: true },
          ]),
      { segment: 6, dayIndex: hallstattDay, back: false },
      { segment: 6, dayIndex: hallstattDay, back: true },
      { segment: 4, dayIndex: 18, back: false },
      { segment: 7, dayIndex: 19, back: false },
      { segment: 7, dayIndex: 19, back: true },
    ];
  }, [tripState.alternate, getLandmarkDay]);

  const activeDay = getCurrentDay(dayIndex);
  const activeBodyIndex = activeDay.bodyIndex;

  return {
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
    itineraryLegs,
  };
}
