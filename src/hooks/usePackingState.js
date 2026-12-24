import { useCallback, useMemo, useState } from 'react';
import { ALL_PACKING_ITEMS } from '../data/packing';

const PACKED_KEY = 'ce2027_packing_checked_v1';
const CUSTOM_ITEMS_KEY = 'ce2027_packing_custom_v1';
const NOTES_KEY = 'ce2027_personal_notes_v1';

function readJson(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function readString(key, fallback = '') {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? raw : fallback;
  } catch {
    return fallback;
  }
}

export function usePackingState() {
  const [packedMap, setPackedMap] = useState(() => readJson(PACKED_KEY, {}));
  const [customItems, setCustomItems] = useState(() => readJson(CUSTOM_ITEMS_KEY, []));
  const [personalNote, setPersonalNote] = useState(() => readString(NOTES_KEY, ''));

  const togglePacked = useCallback((id) => {
    setPackedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(PACKED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const addCustomItem = useCallback((name, carry = '隨身或託運', note = '') => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const newItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trimmed,
      carry,
      priority: '自訂',
      note: note.trim() || '自行新增之攜帶物品',
    };
    setCustomItems((prev) => {
      const next = [newItem, ...prev];
      try {
        window.localStorage.setItem(CUSTOM_ITEMS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const removeCustomItem = useCallback((id) => {
    setCustomItems((prev) => {
      const next = prev.filter((x) => x.id !== id);
      try {
        window.localStorage.setItem(CUSTOM_ITEMS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setPackedMap((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      try {
        window.localStorage.setItem(PACKED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const updatePersonalNote = useCallback((value) => {
    setPersonalNote(value);
    try {
      window.localStorage.setItem(NOTES_KEY, value);
    } catch {
      // ignore
    }
  }, []);

  const appendNoteTemplate = useCallback((templateText) => {
    setPersonalNote((prev) => {
      const sep = prev.trim() ? '\n\n' : '';
      const next = `${prev.trimEnd()}${sep}${templateText}`;
      try {
        window.localStorage.setItem(NOTES_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const resetPacked = useCallback(() => {
    if (!window.confirm('要清除所有打包勾選嗎？自訂物品與備忘錄會保留。')) return;
    setPackedMap({});
    try {
      window.localStorage.removeItem(PACKED_KEY);
    } catch {
      // ignore
    }
  }, []);

  const stats = useMemo(() => {
    const allIds = [...ALL_PACKING_ITEMS.map((x) => x.id), ...customItems.map((x) => x.id)];
    const total = allIds.length;
    const done = allIds.filter((id) => Boolean(packedMap[id])).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }, [packedMap, customItems]);

  return {
    packedMap,
    customItems,
    personalNote,
    stats,
    togglePacked,
    addCustomItem,
    removeCustomItem,
    updatePersonalNote,
    appendNoteTemplate,
    resetPacked,
  };
}
