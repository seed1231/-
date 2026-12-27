import { BR65, BR66 } from './flights.js';
import { boatFareEUR, boatFareTWD } from './serviceSources.js';
import { roomMeals } from './roomMeals.js';
import { restaurantPlans, allowance } from './restaurantPlans.js';
// 依最新 22 日行程（2027/04/25–05/16｜奧匈德捷）逐項精算
// 匯率換算基準：1 EUR ≈ NT$35 · 1 CZK ≈ NT$1.4 · 100 HUF ≈ NT$9.2
function diningCosts(...items) {
  const prices = items.map(item => typeof item === 'string' ? restaurantPlans[item] : item);
  const meal = prices.find(p => typeof p === 'object');
  const amounts = prices.map(p => p.cost ?? p);
  return {
    fx: amounts.map(n => n.toLocaleString('en-US')).join(' + ') + (meal.plan < 8 ? ' HUF' : ' CZK'),
    single: allowance(meal, amounts.reduce((sum, n) => sum + n, 0)).twd,
    note: prices.filter(p => p.name).map(p => p.time + ' ' + p.name + ' 每人約 NT$' + allowance(p).twd.toLocaleString('en-US') + (p.service ? '（含服務費 ' + p.service + '%）' : '（含小費預留）')).join('、') + '。備案替換原餐費。',
  };
}

function roomDay(plan, lunch, cost, fx, note) {
  const { side, price } = roomMeals[plan];
  return {
    name: lunch + ' ＋ 晚泡麵配' + side,
    fx: fx + ' + NT$' + price,
    single: cost + price,
    note: note + '。晚餐含麵及配菜，外帶替換原額度。',
  };
}

const RAW_BUDGET_CATEGORIES = [
  {
    id: 'flight',
    shortLabel: '機票',
    label: '來回機票（已購）',
    color: '#102e28',
    note: '桃園 T2 ↔ 維也納 T3 來回含稅',
    items: [
      {
        tag: '4/25・5/15',
        name: '台北桃園 T2 ↔ 維也納 T3 來回機票（已購）',
        fx: '含託運行李＆稅金',
        single: 33153,
        note: `${BR65.line}。${BR66.line}。均為當地時間，出發前核對改班通知。`,
      },
    ],
  },
  {
    id: 'stay',
    shortLabel: '住宿',
    label: '19 晚精選住宿（雙人房分攤）',
    color: '#a85d2d',
    note: '6 段住宿共 19 晚，取消期限與退款條件依各筆訂單。',
    items: [
      {
        tag: '4/26–4/29',
        name: '維也納 V1｜smartments Wien Hauptbahnhof（3 晚・已訂 ✅）',
        fx: 'Booking 實付 €228.52（約 NT$8,065｜均 NT$2,688／晚）',
        single: 8065 / 2,
        note: "附小廚房，中央站取箱後步行入住，沒有現場行李房",
      },
      {
        tag: '4/29–5/3',
        name: '布達佩斯 B1｜Honest Budapest by chic&basic（4 晚・已訂 ✅）',
        fx: 'Booking 實付 €344（約 NT$12,560｜均 NT$3,140／晚）',
        single: 6280,
        note: 'Keleti 拖大箱先查 8E 或 7 到 Blaha Lujza tér，輕裝可搭 M2 一站。班次待確認。',
      },
      {
        tag: '5/3–5/8',
        name: '布拉格 P1｜Hotel Legie（5 晚平日・已訂 ✅）',
        fx: 'Booking 實付 €338.75（約 NT$11,856｜均 NT$2,371／晚）',
        single: 5928,
        note: "I. P. Pavlova 地鐵 C 線旁，主站搭車約 8 分",
      },
      {
        tag: '5/8–5/9',
        name: '庫倫洛夫 C1｜Pension Faber（1 晚・已訂 ✅）',
        fx: 'Booking 實付 €82.25（約 NT$2,879｜評價 9.2★）',
        single: 2879 / 2,
        note: "無常駐櫃檯，自助取鑰匙。先問提前寄箱，次日拖箱往 AN 留 25 分。",
      },
      {
        tag: '5/9–5/13',
        name: '薩爾茲堡 S1｜Hotel Modus（4 晚・已訂 ✅）',
        fx: 'Booking 實付 €424.45（約 NT$14,200｜均 NT$3,550／晚）',
        single: 7100,
        note: "輕裝到站約 10 分，入住拖箱約 20 分。自助入住，先存密碼。",
      },
      {
        tag: '5/13–5/15',
        name: '維也納 V2｜B&B Hotel Wien-Hbf（2 晚回程・已訂 ✅）',
        fx: 'Booking 實付 €202.97（約 NT$7,104｜均 NT$3,552／晚・免費取消）',
        single: 3552,
        note: "5/15 07:10 退房、07:30 離店，拖箱到站留 20 分。",
      },
    ],
  },
  {
    id: 'meals',
    shortLabel: '餐食',
    label: "主線餐食與 19 天早餐",
    color: '#c87b46',
    note: "含早餐、正餐、點心與房內簡餐，備案與換日另估。",
    items: [
      {
        tag: '4/26 維也納',
        ...roomDay(1, '11:40 午 Trzesniewski 一口三明治', 350, '€10', '抵達日先確認熱水。另買 4/29 車上餐，費用列在用餐日'),
      },
      {
        tag: '4/27 維也納',
        name: "午 Café Gloriette 輕食 ＋ 晚 Reinthaler's Beisl 經典炸排",
        fx: '午估 €23 + 晚估 €21.5',
        single: 44.5 * 35,
        note: "坡頂午餐每人估 €19–27，取中間值。晚餐可電話詢位或現場候位。",
      },
      {
        tag: '4/28 維也納',
        name: '午 Salm Bräu 修道院豬肋排 ＋ 晚 Bitzinger 百年起司香腸堡',
        fx: '€22 + €10',
        single: 1120,
        note: '11:45 午餐，17:00 買外帶。入場前吃完，金色大廳禁帶外食與飲品。',
      },
      {
        tag: '4/29 布達佩斯',
        ...roomDay(4, '午 車上餐＋市場點心、Pichler 選吃', 511, '5,550 HUF', '車餐在維也納先買，按福林等值估。16:35 離橋，若到 16:55 才走就跳過甜點。18:45 準備房內晚餐'),
      },
      {
        tag: "4/30 布達佩斯",
        name: "午 Paprika ＋ 晚 Gettó Gulyás",
        fx: "5,550 + 6,000 HUF",
        single: 1063,
        note: "不另排酒吧，晚餐後步行回住宿。",
      },
      {
        tag: "5/1 布達佩斯",
        name: "午 Cabrio（14:30 限桌）＋ 18:05 在 7 號碼頭岸邊吃備餐含點心",
        ...diningCosts('mich-b-cabrio', 4000),
      },
      {
        tag: '5/2 布達佩斯',
        name: "午 Hungarikum ＋ 點心預備金 ＋ 晚 94’ Konyha",
        ...diningCosts(13350, 1800, 'mich-b-94konyha'),
      },
      {
        tag: '5/9 薩爾茲堡',
        name: '13:30 林茲自備午餐 ＋ 18:45 Augustiner 啤酒館',
        fx: '約 €6.14 + €13',
        single: 670,
        note: '林茲車站 SPAR 先買，缺的在薩爾茲堡補齊。一起買今晚備餐及 D16–18 常溫餐。17:15 還在採買或 18:00 未安頓就用備餐，照常去啤酒館則把備餐留給隔日。按用餐日列一次。',
      },
      {
        tag: '5/10 國王湖',
        ...roomDay(15, '午 自備簡餐', 175, '€5', 'D15 已採買。主搭 19:22，18:20 先吃備糧，回房再泡麵。雨備換 Bärenwirt，餐費差額約 NT$538'),
      },
      {
        tag: '哈修塔特日',
        name: '午 自備簡餐 ＋ 17:50 Bad Ischl 外帶晚餐',
        fx: '€6 + €8', single: 490,
        note: 'D15 在林茲或薩爾茲堡車站的 SPAR 預買，晚餐每人 €5–8，按上限 NT$280 編列。泡麵僅備用，採買及備餐不重複加計。',
      },
      {
        tag: '聖吉爾根日',
        name: '午 山頂自備餐 ＋ 晚 直返回房或 Strobl 備餐',
        fx: '兩餐及臨時採買上限 €27.5',
        single: 960,
        note: "D15 預買。搭船版 17:34–17:54 在 Strobl 吃，若改搭 17:32 的 546，抵站後仍可吃完 20 分再接 18:41。直返版回房吃。",
      },
      {
        tag: '5/8 庫倫洛夫',
        name: "午 預購簡餐 ＋ 晚 Restaurace Depo",
        fx: '465 + 65 + 330 CZK',
        single: 1200,
        note: "5/7 預購，若改溫泉鎮則提前 5/6。17:45 Depo 假日餐位待確認，Šatlava 僅備用。",
      },
      {
        tag: "5/3 布拉格",
        ...roomDay(8, '午 EC 278 車上餐', 545, 'NT$545', '5/2 上午在 Astoria 的 Tesco 先買車上餐和備糧'),
      },
      {
        tag: '5/4 布拉格',
        name: '午 U Glaubiců 小城地窖烤鴨 ＋ 晚 Kantýna 傳奇肉舖大食堂',
        fx: '400 + 390 CZK',
        single: 1106,
        note: '小城拱頂地窖烤鴨＋百年銀行改建肉舖現切牛排烤肉',
      },
      {
        tag: "5/5 布拉格",
        name: "午 Kuchyň ＋ 晚 Tesco 三明治、優格和水果",
        ...diningCosts('P-R3', 150),
      },
      {
        tag: '5/6 布拉格',
        name: '午 Alma Prague 午間菜單 ＋ 晚 Sugo Pasta Bar 乾拌麵',
        ...diningCosts('P-R4', 'mich-p-sugo'),
      },
      {
        tag: "5/7 布拉格",
        name: "午 PHO 100 清湯河粉 ＋ 市民會館周邊飲料 ＋ 晚 Café Imperial",
        ...diningCosts('mich-p-pho100', 145, 'mich-p-imperial'),
      },
      {
        tag: '5/13 薩爾茲堡、維也納',
        ...roomDay(18, '午站內自備餐或繞至 NORDSEE 外帶', 420, '預留 €12', '12:00–12:15 開始用餐，兩者擇一。Salzburg Hbf 採買，來不及就改在 Wien Hbf 補買，取消公園'),
      },
      {
        tag: "5/14 瓦豪",
        name: "12:10 碼頭自備午餐（備班 12:40，臨時船餐另計） ＋ 17:55 車上自備晚餐",
        fx: "備餐與應急上限 €19 + €8",
        single: 945,
        note: "5/13 Salzburg Hbf 採買，缺餐在 Wien Hbf 補。午餐上船前吃完。提早回程改 17:15 或 17:40 吃晚餐，餐費只列一次。",
      },
      {
        tag: '5/15 離境',
        name: '維也納機場 預備餐與應急額度',
        fx: '約 €13',
        single: 450,
        note: '帶備餐，登機優先。時間不夠就等機上供餐。',
      },
      {
        tag: '19 天早餐',
        name: '19 日日常早餐＆飲水點心（B&B 不含早，超市麵包／優格／水果）',
        fx: '均 €4.3／天 × 19 天',
        single: 2850,
        note: '搭配飯店旁 INTERSPAR / ALDI / BILLA 採買，自備保溫瓶裝維也納山泉生飲水',
      },
    ],
  },
  {
    id: 'transit',
    shortLabel: '交通遊船',
    label: '全程 100% 大眾運輸＆遊船',
    color: '#1d4d6b',
    note: '歐洲主線車船預留額。備班擇一，不重複計價。不可改票時的重購費未計。台灣住家至機場往返、替代班次另計。',
    items: [
      {
        tag: '4/26・5/15',
        name: '維也納機場 ↔ Wien Hbf 直達車預算',
        fx: '全段單程 €5.50 × 2，暫按兩程全票預留',
        single: 5.5 * 2 * 35,
        note: "去程 09:46 REX7，備 10:02 RJ752，回程 08:23 REX7，備 08:42／08:53。已有有效市區票先核可否只補機場段。實價按出發日，巴士替代另計。",
      },
      {
        tag: '4/26 寄物',
        name: 'Wien Hbf 車站數位寄物櫃（smartments 15:00 起可入住，16:30 目標入住，可順延至 16:45）',
        fx: '每人估 €8，兩人兩個 XXL 共 €16',
        single: 8 * 35,
        note: 'smartments 無現場行李房，抵站即往地下層（Gleis 1/2 方向），10:56 目標寄妥。最晚 15:20 離開霍夫堡取箱，超過 3 小時按 24 小時估。實價依櫃型及使用時間。',
      },
      {
        tag: '4/26–4/29',
        name: "維也納 7 日交通票候選",
        fx: '€26.10（WienMobil App 數位票）',
        single: 915,
        note: "按市區票預算涵蓋 4/27 U4、U6、U3 及 4/28 U1、U4、D 路，不重複加車資。機場段另購，精品街、購物街、市場及 Jellycat 依實購另計。",
      },
      {
        tag: '4/29 跨國',
        name: 'ÖBB 早鳥城際列車：Wien Hbf → Budapest-Keleti',
        fx: '€15–29（估 €22）',
        single: 770,
        note: "RJX 1269 09:40–12:29，票價待核",
      },
      {
        tag: '4/29–5/3',
        name: '布達佩斯 72h 交通卡 ＋ 5/2 續購 24h 交通卡',
        fx: '5,750 + 2,750 HUF（BudapestGO）',
        single: Math.round((5750 + 2750) * 0.092),
        note: "若 4/29 12:45 啟用則 5/2 同時到期，午後搭車前買 24 小時票，涵蓋 5/3 西站電車。只搭 1–3 趟可改單次票，每趟 500 HUF，每次驗票。旅行日票價待確認。",
      },
      {
        tag: "5/1 夜景船",
        name: "Legenda 多瑙河夜船",
        fx: "暫估 €25",
        single: 875,
        note: "18:05 先在岸邊吃。20:00 夜航售票頁曾列班，5/1 假日餘位、價格、報到與碼頭依船票複查。",
      },
      {
        tag: '5/3 跨國',
        name: 'ČD / MÁV 早鳥直達列車：布達佩斯西站 → 布拉格主站（EC 278）',
        fx: '€20–32（估 €26）',
        single: 910,
        note: "EC278 09:30–16:23。往西站搭 4/6 電車，含步行候車抓 27 分",
      },
      {
        tag: '5/3–5/8',
        name: "布拉格 72h ＋ 24h ＋ 90 分、30 分及大件行李票",
        fx: '340 + 140 + 46 + 36 + 23 CZK（PID Lítačka App）',
        single: 819,
        note: "5/3 啟用，5/6 傍晚接 24h，5/7 晚補 90 分，5/8 補 30 分。24h、72h 含一件大行李。短票另預留 5/8 超過 25×45×70 cm 行李費。出發前再核價",
      },
      {
        tag: '5/8 移城',
        name: "ČD IC 533 布拉格直達 CK 火車站",
        fx: '含訂位預留 €20 等值捷克克朗',
        single: 700,
        note: "09:20–11:49。改搭 10:45 先核票。Faber 提前寄物費待確認，若改用 Port 1560，寄物費另計。",
      },
      {
        tag: '5/9 跨國',
        name: '庫倫洛夫 → Linz（FlixBus）＋ Linz → 薩爾茲堡（WESTbahn WB732）',
        fx: '預留 €20 客運＋€25 火車',
        single: 1575,
        note: "11:45–13:00 到 Wissensturm，15:26–16:38。分票，額外行李另計。停駛改鐵路若 16:24 抵林茲，查 17:56 WB922，先核補票費。",
      },
      {
        tag: '5/9–5/12',
        name: '薩爾茲堡市區公車＆150 號公車邦內段（Guest Mobility Ticket 免費！）',
        fx: '€0（住宿附贈全邦交通卡）',
        single: 0,
        note: '薩爾茲堡合法住宿皆免費贈送！省下 €16／人市區通勤費',
      },
      {
        tag: '5/10 德國',
        name: "840 跨境段與國王湖往返船票預算",
        fx: "往返船現行 €23.40，840 德國段待查",
        single: 1315,
        note: "船票為 Seelände 至 St. Bartholomä，5/10 票價再核。13:26 往鹽礦，備 13:56，19:22 直返。840 德國段與中停鹽礦先問司機，錯過直達的轉車費另計。",
      },
      {
        tag: '哈修塔特日',
        name: '哈修塔特・火車、進村渡船及回程公車',
        fx: '暫留 €22／人，實際票價待確認',
        single: 770,
        note: "進村備現金買單程船票，施工期間 16:10 動身，17:03 回程 544 續駛 541 另核票。150 主班 18:24，備 18:54／19:24，持有效住宿交通票，依適用範圍補票",
      },
      {
        tag: '聖吉爾根日',
        name: "湖區公車 150 與 546",
        fx: "€0（持有效住宿交通票）",
        single: 0,
        note: "09:15 出發，按 10:08 抵達，搭船版 17:15 從 Markt 搭 546 接 18:41 的 150，18:01 前吃完到 B 站方可搭 18:11，18:31 未就位改 19:11。直返版 15:04 從聖吉爾根出發。",
      },
      {
        tag: '5/13 寄物',
        name: 'Salzburg Hbf・Tamburi 寄物',
        fx: '每人估 €8，兩人兩個 XXL 共 €16',
        single: 280,
        note: '08:00 寄物，12:50 前取回。超過 3 小時按 24 小時計，實價視箱型及可用櫃位。',
      },
      {
        tag: '5/13 跨城',
        name: "ÖBB RJX 13161 往 Wien Hbf",
        fx: '€19–29（估 €24）',
        single: 840,
        note: "14:07–16:32，備 15:07–17:32，改搭先核票，票價待確認",
      },
      {
        tag: "5/13–5/14",
        name: "去程 18 路電車至西站，回程 Spittelau 轉 D 電車（備 U4、U1）",
        fx: "兩程各預留 €3.10",
        single: 217,
        note: "5/13 薩爾茲堡站內採買，抵維也納步行入住。5/14 06:55 離店，18 路先到先搭，07:28 優先，備 07:34、07:40，依票券涵蓋區間補票。",
      },
      {
        tag: "5/14 瓦豪",
        name: "瓦豪河谷去回火車與 DDSG 至 Krems/Stein",
        fx: "火車預留 €35 ＋ 遊船預留 €40",
        single: 2625,
        note: "西站 08:18 直達，備 09:18，13:50–15:30 船，17:52 回程，票種許可可搭 16:52 或 17:22。城門只看外觀。各搭一次，票價待確認，備班改票差額另計。",
      },    ],
  },
  {
    id: 'tickets',
    shortLabel: '門票體驗',
    label: '景點門票・音樂會・溫泉＆導覽',
    color: '#2b5e46',
    note: '主線門票與預備金。需預約的場次以實際購票為準。',
    items: [
      {
        tag: '4/26 維也納',
        name: '聖史蒂芬大教堂中殿',
        fx: '成人 €8，雙人 €16',
        single: 8 * 35,
        note: '13:15 購票，13:25–13:55 入內，13:55 精品街，14:45 抵霍夫堡。遇禮拜只看外觀即可省下這筆，不含登塔。',
      },
      {
        tag: "4/28 維也納",
        name: "奧地利國家圖書館 Prunksaal",
        fx: "暫估 €12",
        single: 420,
        note: "14:00 到場，驗票寄物留 15 分，預計 14:15 入場。15:30 仍在排隊就改看外觀，當日開放待確認。",
      },
      {
        tag: "4/28 維也納",
        name: "金色大廳 Wiener Mozart Orchester",
        fx: "C 區暫估 €69",
        single: 2415,
        note: "20:15 開演，19:00 到入口，依剩餘座位重算。",
      },
      {
        tag: "4/30 布達佩斯",
        name: "塞切尼溫泉週五票與更衣間",
        fx: "雙人 15,000 × 2 ＋ 1,000 HUF",
        single: 1426,
        note: "兩張一般票加一間更衣間，走 Bath 入口。08:45 預計抵達，不押早鳥票。",
      },
      {
        tag: "5/2 布達佩斯",
        name: "聖伊什特萬聖殿中殿",
        fx: "暫估 2,700 HUF",
        single: 249,
        note: "週日中殿主表 13:30 開放，14:20 入內，不登頂，依禮拜時段調整。",
      },
      {
        tag: "5/10 德國",
        name: "貝希特斯加登百年鹽礦（Salzbergwerk）導覽門票",
        fx: "成人 €27.50",
        single: 963,
        note: "5/10 已開賣未訂，先填 2 位成人再選日期。16:30 導覽，16:15 前到入口。探索步道只在免加購時選走。個人網購票不可退換，先確認日期、餘位及票價。",
      },
      {
        tag: '4/27 維也納',
        name: '美泉宮短版 State Apartments',
        fx: '估 €30',
        single: 1050,
        note: '10:00 待確認，約 40 分',
      },
      {
        tag: '聖吉爾根日',
        id: 'wolfgangsee',
        name: '聖沃夫岡湖遊船單程',
        fx: '€' + boatFareEUR.toFixed(2) + '／人（2027 單程）',
        single: boatFareTWD,
        note: 'St. Gilgen → St. Wolfgang Markt。2027 年刊第 26 頁成人票價，主、備船擇一。',
      },
      {
        tag: '聖吉爾根日',
        name: '十二角峰纜車來回',
        fx: '估 €37',
        single: 1295,
        note: '五月營運待確認，濃霧取消',
      },
      {
        tag: '5/8 庫倫洛夫',
        name: '城堡博物館與彩繪塔自遊',
        fx: '暫估 280 CZK',
        single: 392,
        note: '按 2026 成人票估，2027 票價待確認。14:30 未入場只走免費庭院，不另買導覽。',
      },
      {
        tag: '5/5 布拉格',
        name: '布拉格城堡主線套票（聖維特大教堂、舊皇宮、聖喬治教堂、黃金巷）',
        fx: '450 CZK',
        single: 630,
        note: '依現行主線票估，2027 票價及適用場館待確認。雨天可改看聖喬治教堂，已含則不另購。',
      },
      {
        tag: "5/14 瓦豪",
        name: "梅爾克修道院",
        fx: "暫估 €16",
        single: 560,
        note: "10:00–11:30 入內自遊，含成人門票預算，按 2026 票價估算，2027 票價待確認。",
      },    ],
  },
  {
    id: 'misc',
    shortLabel: '保險雜支',
    label: '保險・eSIM・洗衣＆日常雜支',
    color: '#517862',
    note: '22 天歐洲申根高保障醫療險、跨國高速網卡、歐陸自助洗衣與投幣零用',
    items: [
      {
        tag: '行前必辦',
        name: '22 天歐洲申根旅平險＋海外突發醫療＆班機行李不便險',
        fx: '建議附英文投保證明',
        single: 2400,
        note: '依個人投保方案約 NT$2,000–2,800',
      },
      {
        tag: '跨國通訊',
        name: '歐洲四國通用高速 eSIM（22 天 20–30GB）',
        fx: '奧匈德捷自動切換',
        single: 1100,
        note: '即時查 ÖBB / WienMobil / BudapestGO / PID 班次與導航必備',
      },
      {
        tag: '旅途日常',
        name: '自助洗衣（2–3 次分攤）＋歐陸付費廁所（€0.5–1）＋零用緩衝',
        fx: '約 €28',
        single: 1000,
        note: '中段自助洗衣減少行李重量；隨身備 €1–2 硬幣上廁所',
      },
    ],
  },
  {
    id: 'tax',
    shortLabel: '城市稅',
    label: '現場住宿稅與匯差預備金',
    color: '#8f7d65',
    note: '依歐盟各市政府規定，多不計入訂房網總價，入住或退房時現場刷卡／付現',
    items: [
      {
        tag: '維也納 5 晚',
        name: '維也納城市稅（V1 確認 €9.98 ＋ V2 3.2% 約 €6.50）',
        fx: '雙人 €16.48（€8.24／人）',
        single: (350 + 228) / 2,
        note: 'V1 smartments €9.98 ＋ V2 B&B Wien-Hbf 約 €6.50 現場支付',
      },
      {
        tag: '布達佩斯 4 晚',
        name: '布達佩斯觀光稅（房價 4%｜4/29–5/3）',
        fx: '雙人約 €13.8（€6.9／人）',
        single: 485 / 2,
        note: 'Honest Budapest（€344 × 4%）現場收繳',
      },
      {
        tag: '布拉格 5 晚',
        name: '布拉格城市稅（50 CZK／人／晚｜5/3–5/8）',
        fx: '250 CZK／人（雙人 500 CZK）',
        single: 350,
        note: 'Hotel Legie 現場收繳',
      },
      {
        tag: '庫倫洛夫 1 晚',
        name: '庫倫洛夫城市稅（50 CZK／人／晚｜5/8–5/9）',
        fx: '50 CZK／人（雙人 100 CZK）',
        single: 70,
        note: 'Pension Faber 現場收取',
      },
      {
        tag: '薩爾茲堡 4 晚',
        name: '薩爾茲堡過夜稅（2027/5/1 起 €4.65／人／晚｜5/9–5/13）',
        fx: '€18.60／人（雙人 €37.20）',
        single: 1302 / 2,
        note: 'Hotel Modus 現場支付（含免費全邦 Guest Mobility Ticket 交通卡！）',
      },
      {
        tag: '匯差與手續費',
        name: '2027 稅率微調、歐元匯差與 1.5% 海外刷卡預留',
        fx: '約 €11／人',
        single: 380,
        note: '預留 2027 年匯率波動與海外刷卡手續費（若用高回饋卡可抵銷）',
      },
    ],
  },
];

// 由明細自動加總，保證每類小計與總旅費 100% 數學吻合
function calculateBudget(cruise) {
  const categories = RAW_BUDGET_CATEGORIES.map(cat => {
    const items = cat.items.filter(item => cruise || item.id !== 'wolfgangsee');
    return { ...cat, items, single: items.reduce((sum, item) => sum + item.single, 0) };
  });
  return { categories, total: categories.reduce((sum, cat) => sum + cat.single, 0) };
}

const mainBudget = calculateBudget(true);
const directBudget = calculateBudget(false);
export const { categories: BUDGET_CATEGORIES, total: SINGLE_TOTAL } = mainBudget;
export const budgetForRoute = (lakeCruise = true) => lakeCruise ? mainBudget : directBudget;
