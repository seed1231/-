import { returnPlan } from './flights.js';
// 中歐 22 日（2027/04/25–05/16｜奧匈德捷）專屬攜帶物品清單與行前重要備註

export const PACKING_IMPORTANT_NOTES = [
  {
    id: 'note-weather',
    tag: '氣候與穿搭',
    title: '三層穿搭與行前複查',
    body: '透氣上衣搭薄針織衫或輕羽絨，最外層穿防風防水外套。晨拍、山頂和船上多帶一層，進室內便可脫下。行前一週依最新預報調整，湖區與山區前晚再查風雨。金色大廳服裝可搭風衣和好走的鞋。',
  },
  {
    id: 'note-etias',
    tag: '2027 入境新規',
    title: "EES 入境登記與 ETIAS 適用日期",
    body: "入境預留排隊時間，通關後再買機場列車票。2027 年 2 月底及行前查看歐盟公告，ETIAS 是否適用待確認。",
  },
  {
    id: 'note-border',
    tag: '跨境證件',
    title: '5/10 國王湖＆鹽礦務必帶護照正本',
    body: '雖同屬申根區，但從薩爾茲堡搭 840 公車跨越德奧邊境偶有警察登車抽查，當天隨身包務必放護照正本。',
  },
  {
    id: 'note-noodles',
    tag: '海關規定',
    title: '5 晚固定＋1 晚備用泡麵選無肉無奶品項（建議帶袋麵）',
    body: '歐盟海關禁止攜帶任何含真實肉類／肉塊調理包；2 人固定 10 包＋哈修塔特日備用 2 包請選「無肉、無奶成分袋裝麵」（省行李體積），帶耐熱碗筷，住宿允許才用自備雙電壓壺，5/14 改帶能直接吃的車上餐。',
  },
  {
    id: 'note-cash',
    tag: '刷卡與現金',
    title: '90% 感應刷卡＋小額歐元現金備用',
    body: '哈修塔特渡船及薩爾茲堡啤酒館帶歐元現金，840 德國段另核票。建議帶 €300–400（含 €1–2 硬幣上廁所）。刷卡一律選「當地幣別 EUR／HUF／CZK」拒選台幣 DCC。',
  },
  {
    id: 'note-holiday',
    tag: '假日公休',
    title: '德奧週日＆5/8 捷克解放日商店休市備案',
    body: "5/8 捷克大型店舖有營業限制。5/7 至 Palladium 地下二樓 Albert 先買 5/8、5/9 早餐及午餐，若改溫泉鎮就提前 5/6。5/9 若準時，13:50–14:15 在 Linz Hbf 的 SPAR（Bahnhofplatz 3–6）先買今晚備餐及 D16–D18 常溫餐。未買齊在 Salzburg Hbf 的 SPAR（Südtiroler Platz 1）補足。食品要能常溫保存到用餐日。",
  },
  {
    id: 'note-taxfree',
    tag: '歐盟退稅分流',
    title: '5/15 維也納機場「託運 vs. 手提精品包」退稅分流口訣',
    body: returnPlan,
  },
  {
    id: 'note-hotel',
    tag: '旅宿提醒',
    title: '歐洲飯店不提供一次性牙刷與紙拖鞋',
    body: '全線 B&B Hotels 與民宿響應環保，均不主動附牙刷、牙膏、梳子與室內拖鞋；請務必從台灣自備。',
  },
];

export const PACKING_GROUPS = [
  {
    id: 'docs',
    title: '證件・金融・網路',
    subtitle: '隨身不離身核心物件',
    items: [
      {
        id: 'pack-passport',
        name: '護照正本（效期 6 個月以上）＋手機離線拍照備份',
        carry: '隨身',
        priority: '必帶',
        note: '5/10 搭 840 公車跨境德國國王湖與鹽礦務必隨身攜帶正本。',
      },
      {
        id: 'pack-cash',
        name: '歐元現金約 €300–400（含小面額 €10／€20 與 €1–2 硬幣）',
        carry: '隨身',
        priority: '必帶',
        note: '840 公車現金購票與歐陸投幣廁所必備。',
      },
      {
        id: 'pack-cards',
        name: '2 張海外高回饋信用卡（已開通國外交易＋PIN 碼）＋Apple Pay',
        carry: '隨身',
        priority: '必帶',
        note: '奧匈德捷 90% 餐館與超商皆支援感應支付，主副卡分開收納更安全。',
      },
      {
        id: 'pack-insurance',
        name: '申根旅平險英文保單（電子檔＋紙本影本）',
        carry: '隨身',
        priority: '必帶',
        note: '含突發醫療與行李延誤保障，入境備查也安心。',
      },
      {
        id: 'pack-esim',
        name: '歐洲跨國高速 eSIM（奧匈德捷通用）＋SIM 卡針',
        carry: '隨身',
        priority: '必帶',
        note: '查 ÖBB、WienMobil、BudapestGO、PID 即時班次與 Google Maps 導航。',
      },
      {
        id: 'pack-vouchers',
        name: '離線票券資料夾（機票、6 間住宿、早鳥火車、金色大廳＆鹽礦 QR）',
        carry: '隨身',
        priority: '必帶',
        note: '另存 Faber 鑰匙盒密碼、Modus 入住碼及 Wien Hbf、Salzburg Hbf 寄物櫃取件碼。需動態驗票的票券依 App 指示操作。',
      },
    ],
  },
  {
    id: 'electronics',
    title: '電子充電・攝影裝備',
    subtitle: '歐規 230V 雙圓插頭通用',
    items: [
      {
        id: 'pack-adapter',
        name: '歐規雙圓腳轉接頭（Type C / F，雙人建議帶 2–3 個）＋多孔 GaN 快充頭',
        carry: '隨身或託運',
        priority: '必帶',
        note: '奧、匈、德、捷四國插頭規格完全相同（230V），多孔快充最省空間。',
      },
      {
        id: 'pack-powerbank',
        name: '行動電源（10,000–20,000mAh，清楚標示 Wh）＋充電線',
        carry: '隨身',
        priority: '必帶',
        note: '長榮每人最多 2 個，隨身攜帶，勿託運或放上方置物櫃，登機後禁止使用與充電。',
      },
      {
        id: 'pack-lanyard',
        name: '手機防盜掛繩／手腕帶',
        carry: '隨身',
        priority: '建議',
        note: '布達佩斯地鐵、布拉格查理大橋與老城人潮區防搶防摔必備。',
      },
      {
        id: 'pack-camera',
        name: '相機／輕便自拍腳架＋備用電池＆記憶卡',
        carry: '隨身',
        priority: '建議',
        note: '拍 5/4 清晨查理大橋、哈修塔特明信片視角與國王湖倒影最實用。',
      },
    ],
  },
  {
    id: 'special',
    title: '溫泉・泡麵・本行程專屬裝備',
    subtitle: '針對 4/30 溫泉、4/27 音樂會與 5 晚固定＋1 晚備用泡麵',
    items: [
      {
        id: 'pack-swimwear',
        name: '泳衣褲＋防滑橡膠拖鞋＋快乾大浴巾（4/30 塞切尼溫泉）',
        carry: '託運',
        priority: '行程專屬',
        note: '兩人各買一張含置物櫃的一般票，另共用一間更衣間。',
      },
      {
        id: 'pack-kettle',
        name: '100–240V 雙電壓摺疊快煮壺＋摺疊矽膠碗筷（5 晚固定＋1 晚備用泡麵）',
        carry: '託運',
        priority: '行程專屬',
        note: '先問住宿能否取沸水、是否允許自備壺，只燒水並在碗中沖泡。無熱水改吃即食外帶。',
      },
      {
        id: 'pack-noodles',
        name: '5 晚固定＋1 晚備用（2 人共 12 包）「沖泡即食、無肉無奶」袋裝台灣泡麵',
        carry: '託運',
        priority: '行程專屬',
        note: '帶袋裝麵壓平超省空間（勿帶佔位碗麵）；選無肉無奶品項，車上餐另備即食食物。',
      },
      {
        id: 'pack-bottle',
        name: '保溫瓶（500ml）＋輕量摺疊環保購物袋 2 個',
        carry: '隨身或託運',
        priority: '必帶',
        note: '維也納自來水源自阿爾卑斯山泉可直接生飲；歐洲超市購物袋皆需另購。',
      },
      {
        id: 'pack-scale',
        name: '手持行李電子秤＋可折疊手提行李袋（回程裝伴手禮）',
        carry: '託運',
        priority: '建議',
        note: '5/9 FlixBus 標準每人車底大箱 1 件 20 kg、隨身 1 件 7 kg，依票面確認尺寸及加購行李。',
      },
    ],
  },
  {
    id: 'apparel',
    title: '春季洋蔥穿搭・旅拍＆音樂會服裝',
    subtitle: '清晨、山頂與遊船多備一層，詳見上方歷年同期推估',
    items: [
      {
        id: 'pack-jacket',
        name: '防風防水連帽外套',
        carry: '隨身',
        priority: '必帶',
        note: '查理大橋晨拍、湖區及瓦豪河谷遊船時穿在保暖層外。',
      },
      {
        id: 'pack-down', name: '輕薄羽絨外套 1 件', carry: '隨身', priority: '必帶',
        note: '抵達維也納前、晨拍及十二角峰觀景時可直接取用。',
      },
      {
        id: 'pack-thermal', name: '薄保暖內衣 2 件、薄圍巾及手套', carry: '託運', priority: '行程專屬',
        note: '依個人怕冷程度增減。上山當天移到小背包。',
      },
      {
        id: 'pack-concert',
        name: '4/27 維也納金色大廳半正式服裝（Smart Casual）',
        carry: '託運',
        priority: '行程專屬',
        note: '外食與飲品不可帶進會場。4/27 入場前吃完晚餐。4/29 車上餐在 4/26 買好放房內，缺餐 4/28 補買。',
      },
      {
        id: 'pack-photoshoot',
        name: '5/4 查理大橋自行拍照穿搭＋好脫穿保暖披肩',
        carry: '託運',
        priority: '行程專屬',
        note: '搭配查理大橋晨光色調，拍攝空檔披上保暖不著涼。',
      },
      {
        id: 'pack-shoes',
        name: '超好走防滑運動鞋／防水健行鞋（建議帶 2 雙替換）',
        carry: '隨身或託運',
        priority: '必帶',
        note: '庫倫洛夫與布拉格老城全為百年石板路，每日步數 1.5–2.2 萬步。',
      },
      {
        id: 'pack-clothes',
        name: '短袖 4 件、薄長袖 3 件、針織衫 1 件、長褲 3 件及 5–6 天份貼身衣物襪子',
        carry: '託運',
        priority: '必帶',
        note: '22 天採洋蔥式穿搭＋中段自助洗衣 2–3 次，行李箱輕一半。',
      },
      {
        id: 'pack-umbrella',
        name: '抗風輕量摺疊傘（兼陽傘）＋太陽眼鏡',
        carry: '隨身或託運',
        priority: '必帶',
        note: '阿爾卑斯湖區午後易有短暫陣雨；晴天乘船湖面反光強需戴墨鏡。',
      },
    ],
  },
  {
    id: 'toiletries',
    title: '盥洗保養・個人常備藥品',
    subtitle: '歐洲乾燥氣候＆環保旅宿必備',
    items: [
      {
        id: 'pack-toothbrush',
        name: '個人牙刷、牙膏、梳子、刮鬍刀與輕便室內拖鞋',
        carry: '託運',
        priority: '必帶',
        note: '歐洲 B&B Hotels 與民宿均不主動提供一次性牙刷牙膏與紙拖鞋。',
      },
      {
        id: 'pack-skincare',
        name: '高保濕護手霜、護唇膏、臉部乳液與防曬乳',
        carry: '託運',
        priority: '必帶',
        note: '春季中歐空氣偏乾且紫外線強，保濕與防曬都要到位。',
      },
      {
        id: 'pack-medicine',
        name: '常備藥（感冒退燒、止痛、腸胃藥、暈船藥、OK 繃、休足時間）',
        carry: '隨身',
        priority: '必帶',
        note: '涵蓋 5/10 國王湖船、哈修塔特渡船、5/14 瓦豪船防暈與每天舒緩雙腳。',
      },
      {
        id: 'pack-laundry',
        name: '旅行洗衣球／小瓶洗衣精＋輕量摺疊衣架 3 支',
        carry: '託運',
        priority: '建議',
        note: '中歐氣候乾燥，晚上手洗襪子與貼身衣物掛房內隔天就乾。',
      },
    ],
  },
  {
    id: 'transit',
    title: '長途飛行・跨城火車防盜小物',
    subtitle: '長程航班與大眾運輸用品',
    items: [
      {
        id: 'pack-flightkit',
        name: '頸枕、眼罩、耳塞與壓力襪（台北↔維也納）',
        carry: '隨身',
        priority: '建議',
        note: '夜班機上先休息，4/26 早上抵達維也納就能精力充沛展開行程。',
      },
      {
        id: 'pack-locks',
        name: '貼身防盜斜背包＋行李 TSA 鎖＋鋼絲密碼鎖',
        carry: '隨身',
        priority: '建議',
        note: '搭 ÖBB / ČD 跨國火車將 28 吋大行李放車廂置物架時可扣鎖更安心。',
      },
      {
        id: 'pack-ziplock',
        name: '透明防水夾鏈袋數個（中／大尺寸）',
        carry: '隨身或託運',
        priority: '建議',
        note: '裝 4/30 濕泳衣、收納退稅單據收據、隨身 100ml 液體過安檢皆好用。',
      },
    ],
  },
];

export const ALL_PACKING_ITEMS = PACKING_GROUPS.flatMap((g) =>
  g.items.map((item) => ({ ...item, groupId: g.id, groupTitle: g.title }))
);

export const PACKING_MEMO_TEMPLATES = [
  {
    label: '＋ 訂房與航班代號',
    text: '【航班＆住宿備忘】\n・去程航班及訂位代號（依電子機票）：\n・維也納 V1 smartments（4/26–29・€228.52）確認號：\n・布達佩斯 B1 Honest（4/29–5/3・€344）確認號：\n・布拉格 P1 Hotel Legie（5/3–5/8・€338.75）確認號：\n・CK C1 Pension Faber（5/8–5/9・€82.25）確認號：\n・薩爾茲堡 S1 Hotel Modus（5/9–5/13・€424.45）確認號：\n・維也納 V2 B&B Wien-Hbf（5/13–5/15・€202.97）確認號：',
  },
  {
    label: '＋ 親友代買清單',
    text: '【代買＆伴手禮備忘】\n・莫札特巧克力（盒數）：\n・菠丹妮手工皂（指定款）：\n・溫泉杯／威化餅：\n・其他指定品項：',
  },
  {
    label: '＋ 緊急聯絡與保險',
    text: '【緊急聯絡與保單】\n・旅平險保單號碼：\n・24h 海外急難救助電話：\n・駐奧地利代表處：+43-664-345-0455\n・駐捷克代表處：+420-603-166-707',
  },
];
