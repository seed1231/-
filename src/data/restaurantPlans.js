// Planning allowances, per diner. The alternative replaces the original meal.
export const restaurantPlans = {
  'mich-b-stand25': {
    plan: 6, name: 'Stand25', time: '12:00', kind: 'longTable', cost: 14000, wait: 15,
    origin: 'Stand25 Attila út 10 Budapest', booking: 'https://www.sevenrooms.com/explore/stand25bisztro/reservations/create/search/?lang=en',
    advice: '建議提前 4 週查位。5/1 勞動節營業待確認。預算按單點含服務費估，不含套餐。',
    backup: 'Tabáni Gösser', address: 'Attila út 19 Budapest', replacement: 7000, site: 'https://tabanigosser.eatbu.com/?lang=en',
    onward: '先確認假日營業。無法立即入座就吃自備午餐，另留晚餐，搭車到 Deák 廣場確認碼頭。',
  },
  'mich-b-94konyha': {
    plan: 7, name: '94’ Konyha & Bar', time: '18:30', kind: 'table', cost: 6500, wait: 20,
    origin: 'Király utca 39 Budapest', booking: 'https://www.diningcity.hu/en/restaurant/52256-94_konyha_bar',
    advice: '建議提前 1–2 週透過 DiningCity 預約，確認 Király 39 店。',
    backup: 'Pizza Me', address: 'Király utca 20 Budapest', replacement: 3500, site: 'https://pizzame.hu/en/shops/',
    onward: '買切片披薩，取餐後留 20 分吃，再步行回住宿。',
  },
  'P-R3': {
    plan: 10, name: 'Kuchyň', time: '12:30', kind: 'longTable', cost: 650, wait: 15,
    origin: 'Kuchyň Hradčanské náměstí Praha', booking: 'https://kuchyn.ambi.cz/en/reservation',
    advice: '建議提前 3–4 週訂，接受室內座。露台視天氣與現場安排。',
    backup: 'U Dvou slunců', address: 'Nerudova 233/47 Praha', replacement: 450, site: 'https://www.udvousluncu.cz/',
    onward: '取消南花園，沿 Nerudova 下坡到小城廣場搭 22 電車，不折返城堡。',
  },
  'P-R4': {
    plan: 11, name: 'Alma', time: '12:30', kind: 'table', cost: 550, wait: 15,
    origin: 'Alma Restaurant V Jirchářích Praha', booking: 'https://www.almaprague.cz/en/reservation',
    advice: '建議提前 2–3 週訂平日午餐。',
    backup: 'Alma Café', address: 'V Jirchářích Praha', replacement: 300, site: 'https://www.almaprague.cz/en/menu-cafe',
    onward: '同址詢問外帶三明治，取餐後留 20 分吃。略過博物館，直往老城廣場看天文鐘。',
  },
  'mich-p-sugo': {
    plan: 11, name: 'Sugo Pasta Bar', time: '17:30', kind: 'table', cost: 500, wait: 20,
    origin: 'Sokolovská 715/107 Praha', booking: 'https://www.sugopastabar.cz/',
    advice: '建議提前 2–3 週點 BOOK YOUR TABLE，選 Karlín 店。',
    backup: 'Krystal Bistro', address: 'Sokolovská 101/99 Praha', replacement: 550, site: 'https://www.krystal-bistro.cz/en',
    onward: '沿同條街走，仍客滿就附近外帶。19:50 未結帳就取消夜拍，搭 B 轉 C 回房。',
  },
  'mich-p-pho100': {
    plan: 12, name: 'PHO 100', time: '11:10', kind: 'casual', cost: 400, wait: 20,
    origin: 'Nádražní 300/100 Praha', booking: null, info: 'https://www.pho100.cz/contact-us',
    advice: '不接受訂位，開店後直接到現場。',
    backup: 'Café Creperie Anděl', address: 'Nový Smíchov Plzeňská 8 Praha', replacement: 350, site: 'https://www.kavarnacreperie.cz/en/location-andel',
    onward: '到商場吃鹹可麗餅，回 Anděl 搭 B 線往 Náměstí Republiky，先看火藥塔。',
  },
  'mich-p-imperial': {
    plan: 12, name: 'Café Imperial', time: '17:30', kind: 'longTable', cost: 800, wait: 15,
    origin: 'Café Imperial Na Poříčí 15 Praha', booking: 'https://cafeimperial.cz/en/reservation/',
    advice: '建議提前 4–6 週訂 17:00 後晚餐。若只剩晚場，先查對街空位。',
    backup: 'Next Door by Imperial', address: 'Na Poříčí Praha', replacement: 750, site: 'https://next-door.cz/en/reservation/',
    onward: '先查空位，不重複訂位。兩店都滿就附近外帶，搭 B 轉 C 回房整理行李。',
  },
};

export function allowance(plan, amount = plan.cost) {
  const huf = plan.plan < 8;
  const twd = Math.round(amount * (huf ? 0.092 : 1.4));
  return { twd, label: amount.toLocaleString('en-US') + (huf ? ' HUF' : ' CZK') + '（NT$' + twd.toLocaleString('en-US') + '）' };
}
