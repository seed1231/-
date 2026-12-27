// Planning allowances, per diner. The alternative replaces the original meal.
export const restaurantPlans = {
  'mich-b-cabrio': {
    plan: 6, name: 'Cabrio', time: '12:30', kind: 'longTable', cost: 8150, wait: 15,
    menu: 'https://cabriobudapest.hu/menu/', service: 15,
    pairing: '牛排和烤鱈魚各一份，兩人分食。前一天吃過燉牛肉，這餐用香草醬與味噌換口味。',
    scope: '季節示例，甜點另計。',
    choices: [
      ['牛排佐香草醬與韭蔥', 5800], ['烤鱈魚佐甜椒味噌醬', 5200],
      ['松露蜂蜜烤布里起司', 4100], ['鴨肝慕斯', 3900], ['巧克力蛋糕', 2900],
    ],
    origin: 'Cabrio Vitkovics Mihály utca 3-5 Budapest', booking: 'https://book.dinnerbooking.com/hu/en-US/book/index/3944/2',
    advice: '提前兩個月開放，推算 3/1 起查位，確切時間與勞動節營業待確認。12:20 到店，12:30 起限桌兩小時。12:45 沒位先問 Marumba，13:00 未入座吃備餐。先問可否至 15:10，未同意就按 14:30 離席。13:20 主餐未上先問出餐時間，來不及吃完就請打包、結帳。',
    backup: 'Marumba', address: 'Holló utca 1 Budapest', replacement: 7600, site: 'https://marumba.hu/en/contact/',
    onward: '必比登蔬食，步行估 12–15 分。先確認假日有位再走，不重複訂位。最晚 13:00 仍沒入座就吃自備午餐，保留晚餐。從 Cabrio 餐後回房，16:15 搭 M2 回市中心。換店或 15:15 未離席就留在市中心，17:05 從 Deák 前往 7 號碼頭，18:05 在岸邊吃自備晚餐。',
  },
  'mich-b-94konyha': {
    plan: 7, name: '94’ Konyha & Bar', time: '18:30', kind: 'table', cost: 7935, wait: 20,
    menu: 'https://94konyhabudapest.com/menu/', service: 13,
    pairing: '午餐若吃了鴨腿，晚餐可選鮮蝦烏龍麵配烤花椰菜。想吃飽一點，把花椰菜換成牛肉炒飯。',
    scope: '鮮蝦烏龍麵、牛肉炒飯和兩杯可樂含服務費共 15,820 HUF，兩人約 NT$1,455。',
    choices: [
      ['Maze Udon 鮮蝦 XO 醬烏龍麵', 5950], ['Cauliflower Steak 腰果烤花椰菜', 4950],
      ['94’ Gohan 牛肉 XO 醬炒飯', 5850], ['Take Udon 黃咖哩牛肉烏龍麵', 5450],
      ['雞肉河粉', 4950], ['炸春捲', 2750], ['可樂', 1100],
    ],
    origin: 'Király utca 39 Budapest', booking: 'https://www.diningcity.hu/en/restaurant/52256-94_konyha_bar',
    advice: 'DiningCity 已可選 5/2 晚餐，須等店家回覆，確認 Király 39 店。',
    backup: 'Pizza Me', address: 'Király utca 20 Budapest', replacement: 3500, site: 'https://pizzame.hu/en/shops/',
    onward: '買切片披薩，取餐後留 20 分吃，再步行回住宿。',
  },
  'P-R3': {
    plan: 10, name: 'Kuchyň', time: '12:30', kind: 'longTable', cost: 650, wait: 15,
    menu: 'https://kuchyn.ambi.cz/en/menu/garden-menu-food',
    pairing: '蒔蘿醬水波蛋配紅酒牛排。若昨晚在 Kantýna 吃過牛排，可把牛排換成奶油根莖醬牛肉。',
    scope: '花園菜單示例，水波蛋有兩種價格，室內供應另確認。',
    choices: [
      ['蒔蘿醬水波蛋與烤馬鈴薯', 368, 498], ['紅酒牛排搭薯泥', 498],
      ['奶油根莖醬牛肉配麵包丸子', 498], ['巧克力蛋糕', 248],
    ],
    origin: 'Kuchyň Hradčanské náměstí Praha', booking: 'https://kuchyn.ambi.cz/en/reservation',
    advice: '建議提前 3–4 週訂，接受室內座。露台視天氣與現場安排。',
    backup: 'U Dvou slunců', address: 'Nerudova 233/47 Praha', replacement: 450, site: 'https://www.udvousluncu.cz/',
    onward: '取消南花園，沿 Nerudova 下坡到小城廣場搭 22 電車，不折返城堡。',
  },
  'P-R4': {
    plan: 11, name: 'Alma', time: '12:30', kind: 'table', cost: 550, wait: 15,
    menu: 'https://www.almaprague.cz/en/lunch',
    pairing: '兩人各選一份當週主餐，優先選一葷一蔬。晚上要吃野菇寬麵，若有其他蔬菜主餐可優先選。',
    scope: '2026/12/21–26 午餐示例，每週換菜。前菜和甜點另計。',
    choices: [
      ['烤葡萄酒香腸佐薯泥', 415], ['烤菇大麥佐煙燻芹菜根', 315],
      ['煎布拉格火腿前菜', 195], ['魚湯', 155], ['法式吐司佐冰淇淋', 185],
    ],
    origin: 'Alma Restaurant V Jirchářích Praha', booking: 'https://www.almaprague.cz/en/reservation',
    advice: '建議提前 2–3 週訂平日午餐。14:15 未離席或工程繞路就直接去老城。',
    backup: 'Alma Café', address: 'V Jirchářích Praha', replacement: 300, site: 'https://www.almaprague.cz/en/menu-cafe',
    onward: '同址詢問外帶三明治，取餐後留 20 分吃。略過博物館，直往老城廣場看天文鐘。',
  },
  'mich-p-sugo': {
    plan: 11, name: 'Sugo Pasta Bar', time: '17:45', kind: 'table', cost: 450, wait: 20,
    menu: 'https://www.sugopastabar.cz/',
    pairing: '乾拌麵各一份，慢燉牛腱肉醬粗管麵搭野菇迷迭香寬麵。',
    scope: 'Karlín 店手工麵單點。',
    choices: [
      ['Rigatoni 慢燉牛腱肉醬粗管麵', 345], ['Tagliatelle 野菇迷迭香寬麵', 295],
      ['辣香腸馬斯卡彭義大利麵', 315], ['菠菜乳酪短麵', 295], ['豬頰肉羊乳酪短麵', 325],
    ],
    origin: 'Sokolovská 715/107 Praha', booking: 'https://www.sugopastabar.cz/',
    advice: '建議提前 2–3 週點 BOOK YOUR TABLE，選 Karlín 店。',
    backup: 'Krystal Bistro', address: 'Sokolovská 101/99 Praha', replacement: 550, site: 'https://www.krystal-bistro.cz/en',
    onward: '沿同條街走，仍客滿就附近外帶。19:50 未結帳就取消夜拍，搭 B 轉 C 回房。',
  },
  'mich-p-pho100': {
    plan: 12, name: 'PHO 100', time: '11:10', kind: 'casual', cost: 400, wait: 20,
    menu: 'https://www.pho100.cz/menu',
    pairing: '清湯河粉各一碗，嫩牛肉或熟牛肉，喜歡全熟選 PHO BO CHIN。',
    scope: '每碗單價，現場候位。',
    choices: [
      ['PHO BO TAI 嫩牛肉河粉', 295], ['PHO BO CHIN 熟牛肉河粉', 275],
      ['PHO GA 雞肉河粉', 275], ['PHO VEGE 蔬菜河粉', 275],
    ],
    origin: 'Nádražní 300/100 Praha', booking: null, info: 'https://www.pho100.cz/contact-us',
    advice: '不接受訂位，開店後直接到現場。',
    backup: 'Café Creperie Anděl', address: 'Nový Smíchov Plzeňská 8 Praha', replacement: 350, site: 'https://www.kavarnacreperie.cz/en/location-andel',
    onward: '優先找 Anděl 附近其他清湯河粉，無位才改商場鹹可麗餅。搭 B 至 Náměstí Republiky，先看火藥塔與市民會館，15:50 再去 Albert 買備餐。',
  },
  'mich-p-imperial': {
    plan: 12, name: 'Café Imperial', time: '17:30', kind: 'longTable', cost: 650, wait: 15,
    menu: 'https://cafeimperial.cz/listek-jidelni/',
    pairing: '經典搭配是奶油醬牛肉和油封鴨。午餐已吃牛肉河粉，可把牛肉換成梭鱸魚，保留捷克油封鴨。',
    scope: '晚餐單點。威靈頓牛排單品已超過每人預算。',
    choices: [
      ['Konfit z kachny 油封鴨配紅甘藍', 495], ['Svíčková 捷克奶油醬牛肉', 425],
      ['Filet z candáta 梭鱸魚佐奶油韭蔥', 535], ['血橙醬鴨胸', 473],
      ['炸小牛排配薯泥', 535], ['威靈頓牛排', 699],
    ],
    origin: 'Café Imperial Na Poříčí 15 Praha', booking: 'https://cafeimperial.cz/en/reservation/',
    advice: '市區版已可查 5/7 晚餐，17:00 後限正餐。若只剩晚場，先查對街 Next Door 空位。',
    backup: 'Next Door by Imperial', address: 'Na Poříčí Praha', replacement: 750, site: 'https://next-door.cz/en/reservation/',
    onward: '先查空位，不重複訂位。兩店都滿就附近外帶，搭 B 轉 C 回房整理行李。',
  },
};

export function allowance(plan, amount = plan.cost) {
  const huf = plan.plan < 8;
  const twd = Math.round(amount * (huf ? 0.092 : 1.4));
  return { twd, label: amount.toLocaleString('en-US') + (huf ? ' HUF' : ' CZK') + '（NT$' + twd.toLocaleString('en-US') + '）' };
}

export function menuDishes(plan) {
  return plan.choices.map(([name, price, upper]) => ({
    name, priced: true, note: allowance(plan, price).label + (upper ? ' 或 ' + allowance(plan, upper).label : ''),
  }));
}

export function feeNote(plan) {
  return plan.service ? '菜價另加 ' + plan.service + '% 服務費，每人預算已含。'
    : '雙人用餐固定服務費未確認。預算已預留小費，先看帳單，避免重複給付。';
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
