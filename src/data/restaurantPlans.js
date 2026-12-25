// Planning allowances, per diner. The alternative replaces the original meal.
export const restaurantPlans = {
  'mich-b-cabrio': {
    plan: 6, name: 'Cabrio', time: '12:30', kind: 'longTable', cost: 8150, wait: 15,
    origin: 'Cabrio Vitkovics Mihály utca 3-5 Budapest', booking: 'https://book.dinnerbooking.com/hu/en-US/book/index/3944/2',
    advice: '提前兩個月開放，推算 3/1 起查位，確切時間與勞動節營業待確認。限桌兩小時，預算已含 15% 服務費。',
    backup: 'Marumba', address: 'Holló utca 1 Budapest', replacement: 7600, site: 'https://marumba.hu/en/contact/',
    onward: '必比登蔬食，步行估 12–15 分。先確認假日有位再走，不重複訂位。最晚 13:00 仍沒入座就吃自備午餐，保留晚餐。餐後走回 Deák。',
  },
  'mich-b-94konyha': {
    plan: 7, name: '94’ Konyha & Bar', time: '18:30', kind: 'table', cost: 6500, wait: 20,
    origin: 'Király utca 39 Budapest', booking: 'https://www.diningcity.hu/en/restaurant/52256-94_konyha_bar',
    advice: 'DiningCity 已可選 5/2 晚餐，須等店家回覆，確認 Király 39 店。',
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
    advice: '市區版已可查 5/7 晚餐，17:00 後限正餐。若只剩晚場，先查對街空位。',
    backup: 'Next Door by Imperial', address: 'Na Poříčí Praha', replacement: 750, site: 'https://next-door.cz/en/reservation/',
    onward: '先查空位，不重複訂位。兩店都滿就附近外帶，搭 B 轉 C 回房整理行李。',
  },
};

export function allowance(plan, amount = plan.cost) {
  const huf = plan.plan < 8;
  const twd = Math.round(amount * (huf ? 0.092 : 1.4));
  return { twd, label: amount.toLocaleString('en-US') + (huf ? ' HUF' : ' CZK') + '（NT$' + twd.toLocaleString('en-US') + '）' };
}

// Public two-person calendars checked 2026-12-25. Reminder times are in Taipei.
const unverified = '最早開放日期與時刻待確認。官網未列固定天數，ResDiary 日曆需通過驗證。';
const selectable = '2026/12/25 查核時雙人表單已可選目標時段。首次放位日期與時刻待確認。';
export const reservationTasks = [
  ['mich-p-imperial', '5/7', '現在可查位', selectable + '限布拉格市區版，17:00 後限晚餐。'],
  ['mich-b-94konyha', '5/2', '現在可申請', selectable + 'DiningCity 只代送申請，等店家確認。'],
  ['mich-b-cabrio', '5/1', '2027/3/1 07:00 先查', '店家寫提前兩個月，推算當地 3/1 起。07:00 對應當地午夜，開放時刻及勞動節營業待確認。無位查 Marumba。'],
  ['P-R3', '5/5', '2027/4/7 18:00 複查', unverified + '先查室內座，露台不保證。'],
  ['mich-p-sugo', '5/6', '2027/4/15 18:00 複查', unverified + '選 BOOK YOUR TABLE，確認 Karlín 店。'],
  ['P-R4', '5/6', '2027/4/15 18:00 複查', unverified + '選餐廳午餐，避免誤訂咖啡廳。'],
].map(([code, date, reminder, hint], i) => {
  const meal = restaurantPlans[code];
  return {
    id: 'reserve-' + code,
    label: (i + 1) + '. ' + meal.name + ' · ' + date + ' ' + meal.time,
    reminder: '台灣時間 · ' + reminder,
    hint,
    url: meal.booking,
    backupUrl: code === 'mich-b-cabrio' ? meal.site : null,
  };
});
