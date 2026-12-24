// 中歐 22 日（2027/04/25–05/16｜奧匈德捷）專屬攜帶物品清單與行前重要備註

export const PACKING_IMPORTANT_NOTES = [
  {
    id: 'note-weather',
    tag: '氣候與穿搭',
    title: '4 月底–5 月中氣候推測＆三層洋蔥穿搭公式',
    body: '【平地城市｜維也納・布達佩斯・CK・布拉格】白天約 15–22°C（晴天舒適像台灣初春）、清晨旅拍與河畔夜晚僅 7–12°C，日夜溫差達 10°C！【山區與湖區｜5/10 國王湖・5/11 哈修塔特・5/12 聖沃夫岡】再低 3–6°C（約 5–15°C），湖上乘船風大偏冷且午後易有短暫陣雨；鹽礦坑道終年 12°C。建議「透氣薄長袖／短 T ＋ 針織開襟衫／輕羽絨背心 ＋ 防風防潑水連帽風衣」三層穿法，下身搭長褲＋好走防滑鞋（帶 2 雙替換）；4/28 金色大廳穿素色好走皮鞋＋風衣即可免回房換裝！',
  },
  {
    id: 'note-etias',
    tag: '2027 入境新規',
    title: '歐盟 EES 生物辨識通關＆2027 Q2 ETIAS 線上授權確認',
    body: '歐盟 EES（指紋＋臉部掃描）已全面啟用，4/26 抵維也納 T3 預留 75–105 分通關，機場 Railjet 現場買當班即可。台灣護照適用之 ETIAS（規費 €20）預計 2027 Q2 上線，務必於 2027/2–3 月至歐盟官網 travel-europe.europa.eu 確認是否已強制開辦（慎防假代辦網站）。',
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
    title: '5 晚飯店泡麵嚴禁含真實肉塊（建議帶袋麵）',
    body: '歐盟海關禁止攜帶任何含真實肉類／肉塊調理包；2 人 5 晚共 10 包請選「純調味粉袋裝麵」（省行李體積），搭配雙電壓摺疊快煮壺＋摺疊矽膠碗，5/14 最後一晚剛好全數清空裝伴手禮！',
  },
  {
    id: 'note-cash',
    tag: '刷卡與現金',
    title: '90% 感應刷卡＋小額歐元現金備用',
    body: '4/27 Woracziczky 僅收歐元現金、德國 840 公車上車付現，建議帶 €300–400（含 €1–2 硬幣上廁所）。刷卡一律選「當地幣別 EUR／HUF／CZK」拒選台幣 DCC。',
  },
  {
    id: 'note-holiday',
    tag: '假日公休',
    title: '德奧週日＆5/8 捷克解放日商店休市備案',
    body: '奧德星期日與國定假日多數商店公休（反轉路線已完美閃過 5/6 奧地利升天節！5/8 捷克解放日大賣場亦休）；緊急補貨可走 4–9 分鐘去 Salzburg Hbf SPAR 或 Wien Hbf INTERSPAR pronto（每日 06:00–23:00）。',
  },
  {
    id: 'note-taxfree',
    tag: '歐盟退稅分流',
    title: '5/15 維也納 T3「託運 vs. 手提精品包」退稅分流口訣',
    body: '① 5/15 週六遇歐洲聖靈降臨節三連休出境高峰，強烈建議 07:20 退房搭 07:45 Railjet、08:25 前抵 T3（前晚先填好退稅單個資！）。② 放行李箱「託運」品先在「大廳海關」蓋章再託運；「手提登機」輕奢包款（Polène / Longchamp / Furla / Sandro 等）先過安檢＆EES 出境後，在「禁區內海關」出示未拆封包款蓋章領退稅！',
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
        note: '4/27 Woracziczky 僅收歐元現金、840 公車現金購票與歐陸投幣廁所必備。',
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
        note: '地鐵站內或山區訊號弱時離線出示最流暢。',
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
        note: '航空規定務必放隨身手提行李，嚴禁託運；全天導航拍照超需要。',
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
    subtitle: '針對 4/30 溫泉、4/28 音樂會與 5 晚泡麵',
    items: [
      {
        id: 'pack-swimwear',
        name: '泳衣褲＋防滑橡膠拖鞋＋快乾大浴巾（4/30 塞切尼溫泉）',
        carry: '託運',
        priority: '行程專屬',
        note: '現場租拖鞋與浴巾極貴且不划算；自備齊全兩人只需合買 1 Cabin＋1 Locker。',
      },
      {
        id: 'pack-kettle',
        name: '100–240V 雙電壓摺疊快煮壺＋摺疊矽膠碗筷（5 晚泡麵）',
        carry: '託運',
        priority: '行程專屬',
        note: 'B&B Hotels 房內多無熱水壺；自備雙電壓快煮壺與摺疊碗，5 晚配當地超市熟食最省錢。',
      },
      {
        id: 'pack-noodles',
        name: '5 晚份（2 人共 10 包）「純粉包、無真實肉塊」袋裝台灣泡麵',
        carry: '託運',
        priority: '行程專屬',
        note: '帶袋裝麵壓平超省空間（勿帶佔位碗麵）；嚴禁含真實肉塊，5/14 打包夜剛好全部清空！',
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
        note: '採買莫札特巧克力、菠丹妮與威化餅後回程控重不怕機場超重。',
      },
    ],
  },
  {
    id: 'apparel',
    title: '春季洋蔥穿搭・旅拍＆音樂會服裝',
    subtitle: '4 月底–5 月中氣溫約 7–20°C',
    items: [
      {
        id: 'pack-jacket',
        name: '防風防潑水連帽外套（或風衣＋輕羽絨內搭）',
        carry: '隨身',
        priority: '必帶',
        note: '5/4 清晨 06:15 布拉格旅拍（8–13°C）、5/10 國王湖船上與山區早晚溫差極大。',
      },
      {
        id: 'pack-concert',
        name: '4/28 維也納金色大廳半正式服裝（Smart Casual）',
        carry: '託運',
        priority: '行程專屬',
        note: '俐落襯衫／洋裝配素色鞋即可，避免球鞋、運動褲、破洞牛仔褲。',
      },
      {
        id: 'pack-photoshoot',
        name: '5/4 布拉格清晨旅拍造型穿搭＋好脫穿保暖披肩',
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
        name: '薄長袖、針織開襟衫、長褲與 5–6 天份貼身衣物襪子',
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
        note: '涵蓋 5/10 國王湖船、5/12 聖沃夫岡船、5/14 瓦豪船防暈與每天舒緩雙腳。',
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
    subtitle: '13h 直飛＋純大眾運輸神助手',
    items: [
      {
        id: 'pack-flightkit',
        name: '頸枕、眼罩、耳塞與壓力襪（台北↔維也納直飛）',
        carry: '隨身',
        priority: '建議',
        note: '夜班直飛睡得好，4/26 早上抵達維也納就能精力充沛展開行程。',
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
    text: '【航班＆住宿備忘】\n・長榮去程 BR65 訂位代號：\n・維也納 V1 smartments（4/26–29・€228.52）確認號：\n・布達佩斯 B1 Honest（4/29–5/3・€344）確認號：\n・布拉格 P1 Hotel Legie（5/3–5/8・€338.75）確認號：\n・CK C1 Pension Faber（5/8–5/9・€82.25）確認號：\n・薩爾茲堡 S1 Hotel Modus（5/9–5/13・€424.45）確認號：\n・維也納 V2 B&B Wien-Hbf（5/13–5/15・€202.97）確認號：',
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
