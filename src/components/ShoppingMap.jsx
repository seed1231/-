import { createContext, useContext, useMemo, useState } from 'react';
import { DAY_PLACE_IDS, shoppingRouteIds } from '../data/geoPlaces';

const ShoppingMap = createContext({ routes: DAY_PLACE_IDS });

// Preview the detour on every map without booking a purchase or changing the main budget.
export function ShoppingMapProvider({ children }) {
  const [enabled, setEnabled] = useState(false);
  const value = useMemo(() => {
    const routes = enabled ? { ...DAY_PLACE_IDS, 3: shoppingRouteIds(3) } : DAY_PLACE_IDS;
    return { routes, enabled, setEnabled };
  }, [enabled]);
  return <ShoppingMap.Provider value={value}>{children}</ShoppingMap.Provider>;
}

export function useMapRoutes(earlyShopping = false) {
  const { routes } = useContext(ShoppingMap);
  return useMemo(() => earlyShopping ? { ...routes, 11: shoppingRouteIds(11) } : routes,
    [routes, earlyShopping]);
}

export function ShoppingMapOption({ plan }) {
  const { enabled, setEnabled } = useContext(ShoppingMap);
  if (!setEnabled || plan !== 3) return null;
  return (
    <label className="shopping-map-option">
      <input type="checkbox" checked={enabled} onChange={e => setEnabled(e.target.checked)} />
      <span>地圖顯示 STEFFL 選購路線
        <small>圖書館出館後順路選購 Jellycat，16:00 前離店往歌劇院</small>
      </span>
    </label>
  );
}
