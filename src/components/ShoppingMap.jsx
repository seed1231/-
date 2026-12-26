import { createContext, useContext, useMemo, useState } from 'react';
import { DAY_PLACE_IDS, shoppingRouteIds } from '../data/geoPlaces';

const ShoppingMap = createContext({ routes: DAY_PLACE_IDS });

// Preview the detour on every map without booking a purchase or changing the main budget.
export function ShoppingMapProvider({ children }) {
  const [enabled, setEnabled] = useState({});
  const value = useMemo(() => {
    const routes = { ...DAY_PLACE_IDS };
    for (const plan of [2, 18]) {
      if (enabled[plan]) routes[plan] = shoppingRouteIds(plan);
    }
    return { routes, enabled, setEnabled };
  }, [enabled]);
  return <ShoppingMap.Provider value={value}>{children}</ShoppingMap.Provider>;
}

export function useMapRoutes() {
  return useContext(ShoppingMap).routes;
}

export function ShoppingMapOption({ plan }) {
  const { enabled, setEnabled } = useContext(ShoppingMap);
  if (!setEnabled || (plan !== 2 && plan !== 18)) return null;
  return (
    <label className="shopping-map-option">
      <input type="checkbox" checked={!!enabled[plan]} onChange={() =>
        setEnabled(prev => ({ ...prev, [plan]: !prev[plan] }))} />
      <span>地圖顯示 STEFFL {plan === 2 ? '選購路線' : '補買路線'}
        <small>{plan === 2 ? '取代購物街，16:50 前離店步行去晚餐' : '確認有貨才去，16:15 前離店，搭 U1 回中央車站'}</small>
      </span>
    </label>
  );
}
