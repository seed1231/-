// 以分店地址導航，座標只標示概略位置。營業時間非 2027 年指定日保證。
export const shops = {
  pronto: {
    name: 'INTERSPAR-pronto Wien Hbf', city: '維也納',
    query: 'INTERSPAR-pronto Am Hauptbahnhof 1 EG134 Wien', lat: 48.1852, lng: 16.3763,
    note: '中央車站地面層 EG134。週一參考 06:00–23:00，行前再查當日關門時間。',
    url: 'https://hauptbahnhofcity.oebb.at/de/shops/interspar-pronto',
  },
  blaha: {
    name: 'SPAR Blaha Lujza tér', linkTitle: 'SPAR Blaha Lujza tér・門市表 PDF 搜尋 8259', city: '布達佩斯',
    query: 'SPAR Blaha Lujza tér 1-2 Budapest', lat: 47.4958, lng: 19.0698,
    note: 'Blaha Lujza tér 1–2。週四平日參考 06:30–21:00，假日可能提早關門。',
    url: 'https://www.spar.hu/content/dam/sparhuwebsite/togo/2026/aloldal/talrendeles/togo-talrendelesboltlista.pdf',
  },
  tesco: {
    name: 'Tesco Expres Bělehradská', linkTitle: 'Tesco Expres・Vocelova 11 地圖', city: '布拉格',
    query: 'Tesco Expres Vocelova 11 Praha 2', lat: 50.0751, lng: 14.4313,
    note: 'I. P. Pavlova 站旁 Vocelova 11。週一、三參考 06:00–23:00。',
    url: 'https://www.google.com/maps/search/?api=1&query=Tesco%20Expres%20Vocelova%2011%20Praha',
  },
  sbShop: {
    name: 'SPAR Salzburg Hbf', city: '薩爾茲堡',
    query: 'SPAR Südtiroler Platz 1 Salzburg Hauptbahnhof', lat: 47.813, lng: 13.0458,
    note: '站內 Südtiroler Platz 1，週一至五參考 06:00–23:00，週六日 08:00–23:00，出發前複查。別走到 13 號 EUROSPAR。',
    url: 'https://bahnhof.oebb.at/en/salzburg/salzburg-hauptbahnhof',
  },
};

export const hotWater = {
  V1: { note: 'smartments 列有小廚房，入住先核對煮水器具。', url: 'https://smartments.com/de/serviced-apartments-wien/hauptbahnhof/' },
  B1: { note: 'The Honest 公共區有茶水，能否供泡麵用沸水待問，寄物時先確認。', url: 'https://www.chicandbasic.com/en/hotel-the-honest-budapest/rooms/' },
  P1: { note: 'Hotel Legie 熱水壺供應待確認，出發前先向櫃檯 legie.recepce@petrs.cz 詢問。', url: 'https://hotellegie.cz/05.contact/' },
  S1: { note: 'Hotel Modus 訂房平台列有電熱壺，無櫃檯，先訊息核對房型，D15 入房再檢查。', url: 'https://www.booking.com/hotel/at/modus.html' },
  V2: { note: 'B&B Wien-Hbf 官網未保證熱水壺，行前洽 wien-hbf@hotelbb.com，入住再問可否取沸水。', url: 'https://www.google.com/maps/search/?api=1&query=B%26B%20Hotel%20Wien-Hbf%20Bloch-Bauer-Promenade%205%20Wien' },
};

// Keys are zero-based itinerary plans. Prices include noodles and sides per traveller in TWD.
export const roomMeals = {
  1: { stay: 'V1', shop: 'pronto', price: 210, side: '雞肉＋沙拉', backup: '雞肉三明治' },
  4: { stay: 'B1', shop: 'blaha', price: 150, side: '水果', backup: '麵包＋香蕉' },
  8: { stay: 'P1', shop: 'tesco', price: 150, side: '即食水煮蛋', backup: '前晚備的常溫麵包＋堅果' },
  15: { stay: 'S1', shop: 'sbShop', purchasePlan: 14, price: 180, side: '常溫配料', backup: '預存的常溫麵包與堅果' },
  18: { stay: 'V2', shop: 'sbShop', price: 210, side: '常溫調理包', backup: '常溫麵包和堅果' },
};
