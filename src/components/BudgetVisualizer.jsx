import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Info, Sparkle } from '@phosphor-icons/react';

// 依最新 22 日行程（2027/04/25–05/16｜奧匈德捷）逐項精算
// 匯率換算基準：1 EUR ≈ NT$35 · 1 CZK ≈ NT$1.4 · 100 HUF ≈ NT$9.2
const RAW_BUDGET_CATEGORIES = [
  {
    id: 'flight',
    shortLabel: '機票',
    label: '來回機票（已購）',
    color: '#102e28',
    note: '桃園 T2 ↔ 維也納 T3 直飛來回含稅',
    items: [
      {
        tag: '4/25・5/15',
        name: '台北桃園 T2 ↔ 維也納 T3 直飛來回機票（已購）',
        fx: '含託運行李＆稅金',
        single: 33153,
        note: '去程 4/25 23:35 起飛（4/26 07:05 抵）；回程 5/15 12:30 起飛（5/16 06:30 抵）',
      },
    ],
  },
  {
    id: 'stay',
    shortLabel: '住宿',
    label: '19 晚精選住宿（雙人房分攤）',
    color: '#a85d2d',
    note: 'B&B Hotels 連鎖（8.4–8.8★）＋庫倫洛夫 9.6★ 民宿，全可免費取消',
    items: [
      {
        tag: '4/26–4/29',
        name: '維也納 V1｜smartments Wien Hauptbahnhof（3 晚・已訂 ✅）',
        fx: 'Booking 實付 €228.52（約 NT$8,065｜均 NT$2,688／晚）',
        single: 4033,
        note: '中央車站步行 4 分｜附完整小廚房＋B1 洗烘衣房',
      },
      {
        tag: '4/29–5/3',
        name: '布達佩斯 B1｜Honest Budapest by chic&basic（4 晚・已訂 ✅）',
        fx: 'Booking 實付 €344（約 NT$12,560｜均 NT$3,140／晚）',
        single: 6280,
        note: '猶太區 4 星精品飯店｜走 3 分搭 M2 紅線 1 站（2 分）直達 Keleti 火車站',
      },
      {
        tag: '5/3–5/8',
        name: '布拉格 P1｜Hotel Legie（5 晚平日・已訂 ✅）',
        fx: 'Booking 實付 €338.75（約 NT$11,856｜均 NT$2,371／晚）',
        single: 5928,
        note: 'I. P. Pavlova 地鐵 C 線＆22 號觀光電車門口 1 分鐘！全線直達免轉車',
      },
      {
        tag: '5/8–5/9',
        name: '庫倫洛夫 C1｜Pension Faber（1 晚・已訂 ✅）',
        fx: 'Booking 實付 €82.25（約 NT$2,879｜評價 9.2★）',
        single: 1440,
        note: '拉特朗街城堡正門 1 分｜Špičák 巴士站順下坡步行 5 分即達',
      },
      {
        tag: '5/9–5/13',
        name: '薩爾茲堡 S1｜Hotel Modus（4 晚純平日・已訂 ✅）',
        fx: 'Booking 實付 €424.45（約 NT$14,200｜均 NT$3,550／晚）',
        single: 7100,
        note: '步行 9 分抵車站、5 分到米拉貝爾花園｜免費附贈 Guest Mobility Ticket 全邦交通卡',
      },
      {
        tag: '5/13–5/15',
        name: '維也納 V2｜B&B Hotel Wien-Hbf（2 晚回程・已訂 ✅）',
        fx: 'Booking 實付 €202.97（約 NT$7,104｜均 NT$3,552／晚・免費取消）',
        single: 3552,
        note: '24h 櫃檯可免費寄行李｜5/15 拖大行李走 4 分搭機場 Railjet',
      },
    ],
  },
  {
    id: 'meals',
    shortLabel: '餐食',
    label: '20 日全程餐食＆19 日早餐（含 9 餐米其林＋5 晚泡麵）',
    color: '#c87b46',
    note: '全程餐廳零重複！已含 7 間必比登＋2 間米其林推薦、點心與 19 天超市／麵包店早餐',
    items: [
      {
        tag: '4/26 維也納',
        name: '午 Trzesniewski 一口三明治 ＋ 晚泡麵夜 1/5（INTERSPAR 熱烤雞配菜）',
        fx: '€10 + €5.7',
        single: 550,
        note: '剛下長途機調時差最省力',
      },
      {
        tag: '4/27 維也納',
        name: "午 ★必比登 Gasthaus Woracziczky ＋ 晚 Reinthaler's Beisl 經典炸排",
        fx: '€21（僅收現金）+ €21.5',
        single: 1485,
        note: '平日必比登午間特餐＋老城 4.6★ 薄脆維也納炸排',
      },
      {
        tag: '4/28 維也納',
        name: '午 Salm Bräu 修道院豬肋排 ＋ 晚 Bitzinger 百年起司香腸堡',
        fx: '€22 + €10',
        single: 1120,
        note: '美景宮旁大啤酒廳＋金色大廳開演前輕食',
      },
      {
        tag: '4/29 布達佩斯',
        name: '午 中央市場二樓 Lángos ＋ Pichler 開心果煙囪捲 ＋ 晚泡麵夜 2/5',
        fx: '4,450 + 1,100 + 2,100 HUF',
        single: 705,
        note: '煙囪捲雙人分食 1 捲；晚間 ALDI / SPAR 買烤雞腿加菜',
      },
      {
        tag: '4/30 布達佩斯',
        name: '午 Paprika Vendéglő 紅椒燉雞 ＋ 晚 Gettó Gulyás ＋ Szimpla 飲品',
        fx: '5,550 + 6,000 + 2,400 HUF',
        single: 1280,
        note: '不撞菜分工：這天專攻紅椒燉雞＆正統燉牛肉湯',
      },
      {
        tag: '5/1 布達佩斯',
        name: '午 ★必比登 Stand25 Bisztró ＋ 晚 Két Szerecsen 嫩煎鴨胸餐酒館',
        fx: '10,750 + 11,100 HUF',
        single: 2010,
        note: '二星團隊必比登午餐＋歌劇院旁 4.6★ 法匈小酒館（含服務費）',
      },
      {
        tag: '5/2 布達佩斯',
        name: "Gelarto Rosa 玫瑰冰 ＋ 午 Hungarikum 三道式鴨腿 ＋ 晚 ★必比登 94' Konyha",
        fx: '1,800 + 13,350 + 5,000 HUF',
        single: 1855,
        note: '三道式脆皮烤鴨腿必提前 3–4 週訂位；晚間亞洲河粉炒飯解膩',
      },
      {
        tag: '5/9 薩爾茲堡',
        name: '火車簡餐 ＋ 晚 Augustiner 百年修道院啤酒大廳烤豬腳',
        fx: '€6.3 + €13',
        single: 670,
        note: '2,400 席修道院美食走廊現切烤豬腳配木桶生啤',
      },
      {
        tag: '5/10 國王湖',
        name: '午 國王湖百年漁屋現燻紅點鮭 ＋ 晚 1663 Bärenwirt 百年炸烤雞',
        fx: '€13.5 + €20.5',
        single: 1195,
        note: '紅蔥頭教堂湖畔午餐＋薩爾茲堡 360 年烤雞名館',
      },
      {
        tag: '5/11 哈修塔特',
        name: '午 Gasthof Zauner 百年湖白魚 ＋ 晚泡麵夜 3/5（車站 SPAR 熟食）',
        fx: '€21.5 + €5.5',
        single: 945,
        note: '市集廣場百年鮮魚老店＋回程車站超市熱食配泡麵',
      },
      {
        tag: '5/12 薩爾茲堡',
        name: '午 Balkan Grill Walter Bosna 烤腸 ＋ 晚 Zwettler’s Wirtshaus 老城酒館',
        fx: '€6（只收現金）+ €21.5',
        single: 960,
        note: '4.9★ 百年咖哩烤腸＋週三純平日晚間焦糖洋蔥牛排',
      },
      {
        tag: '5/8 庫倫洛夫',
        name: '午 Krčma Šatlava 古地窖炭烤肋排 ＋ 煙囪捲 ＋ 晚 Restaurace Depo 燉牛頰',
        fx: '465 + 65 + 330 CZK',
        single: 1200,
        note: '14 世紀古地窖明火炭烤＋舊釀酒廠槽裝皮爾森生啤',
      },
      {
        tag: '5/3 布拉格',
        name: '午 EC 278 火車簡餐 ＋ 晚 Lokál Dlouhááá 現煮捷克奶油燉牛肉',
        fx: '180 + 320 CZK',
        single: 695,
        note: 'EC 278 餐車或自備簡餐＋Ambiente 集團 4.6★ 現煮正統捷克餐酒館',
      },
      {
        tag: '5/4 布拉格',
        name: '午 U Glaubiců 小城地窖烤鴨 ＋ 晚 Kantýna 傳奇肉舖大食堂',
        fx: '400 + 390 CZK',
        single: 1105,
        note: '小城拱頂地窖烤鴨＋百年銀行改建肉舖現切牛排烤肉',
      },
      {
        tag: '5/5 布拉格',
        name: '午 ★米其林推薦 Kuchyň 露台 ＋ 城堡星巴克 ＋ 晚泡麵夜 4/5',
        fx: '500 + 145 + 135 CZK',
        single: 1090,
        note: '俯瞰紅屋頂海的宮廷熱菜＋世界最美星巴克果茶／可可',
      },
      {
        tag: '5/6 布拉格',
        name: '午 ★必比登 Alma Prague 午間菜單 ＋ 晚 ★必比登 Sugo Pasta Bar 手工麵',
        fx: '385 + 410 CZK',
        single: 1110,
        note: '一日雙摘布拉格米其林必比登，人均僅 NT$1,110！',
      },
      {
        tag: '5/7 布拉格',
        name: '午 ★必比登 PHO 100 河粉 ＋ 晚 ★米其林推薦 帝國咖啡廳告別晚餐',
        fx: '295 + 730 CZK',
        single: 1430,
        note: '現磨鮮米越式熱河粉解膩＋1914 馬賽克殿堂慢燉小牛頰',
      },
      {
        tag: '5/13 維也納',
        name: '午 Nordsee 車站現煎鮭魚 ＋ 晚 ★必比登 Meixners Gastwirtschaft',
        fx: '€12 + €26',
        single: 1330,
        note: '買完輕奢包與 Jellycat 放回飯店後，步行 10 分吃百年必比登',
      },
      {
        tag: '5/14 瓦豪',
        name: '午 Rathauskeller Melk 杏桃餃鱒魚 ＋ 晚 Leberkas-Pepi 熱肉餅堡（泡麵清空夜 5/5）',
        fx: '€19 + €8',
        single: 945,
        note: '瓦豪河谷百年老店＋最後一晚清空自備泡麵騰出行李箱',
      },
      {
        tag: '5/15 離境',
        name: '維也納機場 T3 禁區早午餐',
        fx: '約 €13',
        single: 450,
        note: '完成託運與手提包退稅後悠閒用餐登機',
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
    note: '跨國早鳥火車（提前 60–90 天訂）、城市通票、國王湖＆瓦豪河谷遊船、跨國巴士全包',
    items: [
      {
        tag: '4/26・5/15',
        name: '維也納機場 T3 ↔ Wien Hbf Railjet 來回直達車票',
        fx: '€4.5 × 2（避開 2027 S7 施工）',
        single: 320,
        note: 'ÖBB App 購票，15 分直達車站走 4 分到飯店',
      },
      {
        tag: '4/26 寄物',
        name: 'Wien Hbf 車站 XL 行李寄物櫃（smartments 15:00 入住前）',
        fx: '約 €5／人（€10 雙人 2 格分攤）',
        single: 175,
        note: 'smartments 無現場行李房，09:15 抵站先寄物輕裝逛老城',
      },
      {
        tag: '4/26–4/29',
        name: '維也納 7 日數位交通卡（2027 已停售 48h／72h，7 日數位最省！）',
        fx: '€26.10（WienMobil App 數位票）',
        single: 915,
        note: '2027 新制停售 48h／72h！買 3 張 24h 要 €30.30，改買 7 日數位票省 €4.20 且涵蓋至 4/29',
      },
      {
        tag: '4/29 跨國',
        name: 'ÖBB 早鳥城際列車：Wien Hbf → Budapest-Keleti',
        fx: '€15–29（估 €22）',
        single: 770,
        note: '直達 2h 49m，提前 60–90 天官網搶早鳥最省',
      },
      {
        tag: '4/29–5/2',
        name: '布達佩斯 72h 交通卡 ＋ 5/2 續購 24h 交通卡',
        fx: '5,750 + 2,750 HUF（BudapestGO）',
        single: 765,
        note: '2027 官方票價；無限搭乘 2 號多瑙河景觀電車、M1 百年黃線、16 號城堡山公車',
      },
      {
        tag: '5/1 夜景船',
        name: '布達佩斯多瑙河 1 小時觀光夜船（無餐食平價場）',
        fx: '€12–15（估 €14）',
        single: 490,
        note: '若改搭 2 號河岸景觀電車賞夜景則可省下此筆',
      },
      {
        tag: '5/3 跨國',
        name: 'ČD / MÁV 早鳥直達列車：布達佩斯西站 → 布拉格主站（EC 278）',
        fx: '€20–32（估 €26）',
        single: 910,
        note: '09:30–16:23 一車直達（6h 53m 免轉車），門口 4/6 電車 8 分抵西站',
      },
      {
        tag: '5/3–5/8',
        name: '布拉格 72h 數位票（含佩特任纜車）＋ 24h ＋ 5/8 單程電車',
        fx: '340 + 140 + 36 CZK（PID Lítačka App）',
        single: 725,
        note: 'App 數位票比紙本便宜！5/8 從 Hotel Legie 門口搭 10／16 號電車 10 分直達 Na Knížecí',
      },
      {
        tag: '5/8 移城',
        name: 'RegioJet 巴士：布拉格 Na Knížecí → 庫倫洛夫 AN（純大眾運輸）',
        fx: '€9–12（估 €11）',
        single: 385,
        note: '5/8 國定解放日極熱門，務必提前 3–4 週訂 RegioJet 座位',
      },
      {
        tag: '5/9 跨國',
        name: '庫倫洛夫 → Linz（FlixBus）＋ Linz → 薩爾茲堡（ÖBB／Westbahn 方案 A）',
        fx: '€12（FlixBus）+ €13（早鳥火車）',
        single: 875,
        note: '100% 純大眾運輸轉 1 次約 3h，比共乘接駁省 NT$490／人！',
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
        name: 'RVO 840 跨境公車一日券 ＋ 國王湖來回電動遊船（至紅蔥頭教堂）',
        fx: '€14.10（840 現金）+ €23.40（遊船）',
        single: 1315,
        note: '2027 最新官方票價！週一純平日 840 直達 Berchtesgaden 轉 841／842，回程鹽礦直返',
      },
      {
        tag: '5/11 湖區',
        name: '薩爾茲堡 ↔ 哈修塔特（善用免費全邦卡搭 150 公車補差額＋站渡）',
        fx: '約 €22（邦內段 €0！比全段火車省 €10）',
        single: 770,
        note: '週二純平日（Zauner 開門！）持 Guest Mobility Ticket 搭 150 至邦界免費，僅補 Bad Ischl 後段＋渡輪',
      },
      {
        tag: '5/12 湖區',
        name: '聖沃夫岡 546 公車 ＋ 沃夫岡湖單程渡船（150 邦內段免費！）',
        fx: '約 €16（邦內段 €0）',
        single: 560,
        note: '週三商店全開！持免費交通卡搭 150 至 St. Gilgen 轉渡船 25 分直達白馬飯店碼頭',
      },
      {
        tag: '5/13 跨國',
        name: 'ÖBB / Westbahn 早鳥直達列車：薩爾茲堡 → 維也納中央車站',
        fx: '€19–29（估 €24）',
        single: 840,
        note: '09:07–11:32 直達僅 2h 25m（比從布拉格省近 2 小時！）',
      },
      {
        tag: '5/13–5/14',
        name: '維也納 24h 數位票 ＋ 5/14 晚間單程數位票（2027 停售 48h 省法！）',
        fx: '€10.10 + €3.10 = €13.20（WienMobil App）',
        single: 465,
        note: '5/14 整天在瓦豪，買 24h（涵蓋 5/13 下午～5/14 早晨）＋1 張單程票最省錢！',
      },
      {
        tag: '5/14 瓦豪',
        name: '瓦豪河谷 ÖBB Einfach-Raus 雙人慢車日票 ＋ DDSG 順流遊船 ＋ WL1',
        fx: '€39 ÷ 2（€19.5）+ €30 + €3',
        single: 1840,
        note: '導遊省錢神票！週五 09:00 後搭 REX 區域火車 2 人合買 €39，梅爾克→杜倫施坦遊船務必提前 2–3 週訂票',
      },
    ],
  },
  {
    id: 'tickets',
    shortLabel: '門票體驗',
    label: '景點門票・音樂會・溫泉＆導覽',
    color: '#2b5e46',
    note: '精選 9 大必買高質感體驗（美泉宮／美景宮大花園、華倫斯坦花園、高堡皆免費開放！）',
    items: [
      {
        tag: '4/28 維也納',
        name: '奧地利國家圖書館大廳（Prunksaal）門票',
        fx: '€11',
        single: 385,
        note: '世界最美巴洛克穹頂圖書館（避開週一公休，排 4/28 週三）',
      },
      {
        tag: '4/28 維也納',
        name: '維也納金色大廳（Musikverein）正規古典音樂會坐票',
        fx: '€35–55（估 €45；U30 €20）',
        single: 1575,
        note: '2027/2 月官網開搶陽台坐票；備案旁邊卡爾教堂《四季》€45–55',
      },
      {
        tag: '4/30 布達佩斯',
        name: '塞切尼溫泉平日入場（雙人合買 1 Cabin＋1 Locker 分攤）',
        fx: '雙人約 €62 ÷ 2 = €31',
        single: 1085,
        note: '週五平日避開假日加價！自備泳衣、拖鞋、浴巾最省',
      },
      {
        tag: '4/30 布達佩斯',
        name: '布達佩斯國家歌劇院 60 分鐘英文導覽（含現場聲樂演唱）',
        fx: '9,000 HUF（opera.hu 預訂）',
        single: 830,
        note: '免花 3 小時看全劇即可走進金箔大廳與皇家包廂並聽現場詠嘆調',
      },
      {
        tag: '4/30 布達佩斯',
        name: '煙草街猶太會堂（歐洲最大猶太會堂）門票',
        fx: '約 10,800 HUF',
        single: 1000,
        note: '週五 15:00 停止售票（已排 14:15 入場）；若僅外觀拍照可省此筆',
      },
      {
        tag: '5/10 德國',
        name: '貝希特斯加登百年鹽礦（Salzbergwerk）導覽門票',
        fx: '€24.5（官網預訂 15:00 場）',
        single: 860,
        note: '換礦工服、搭地底火車、溜超長木滑梯與地底鏡湖木筏，全室內不怕雨',
      },
      {
        tag: '5/12 薩爾茲堡',
        name: '霍亨薩爾茲堡要塞來回纜車＋全區門票',
        fx: '€18',
        single: 630,
        note: '09:00 搶搭首班纜車獨享 360° 阿爾卑斯山城全景',
      },
      {
        tag: '5/5 布拉格',
        name: '布拉格城堡主線套票（聖維特大教堂＋舊皇宮＋黃金巷）',
        fx: '450 CZK',
        single: 630,
        note: '週三平日入場避開週末團客人海',
      },
      {
        tag: '5/13 維也納',
        name: '維也納藝術史博物館（KHM）門票（週四夜場）',
        fx: '€21',
        single: 735,
        note: '善用週四延長開館至 21:00，午後清幽參觀主展廳與圓頂咖啡廳',
      },
    ],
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
    label: '歐洲各城市住宿稅（現場支付）',
    color: '#8f7d65',
    note: '依歐盟各市政府規定，多不計入訂房網總價，入住或退房時現場刷卡／付現',
    items: [
      {
        tag: '維也納 5 晚',
        name: '維也納城市稅（V1 確認 €9.98 ＋ V2 3.2% 約 €6.50）',
        fx: '雙人 €16.48（€8.24／人）',
        single: 290,
        note: 'V1 smartments €9.98 ＋ V2 B&B Wien-Hbf 約 €6.50 現場支付',
      },
      {
        tag: '布達佩斯 4 晚',
        name: '布達佩斯觀光稅（房價 4%｜4/29–5/3）',
        fx: '雙人約 €13.8（€6.9／人）',
        single: 245,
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
        single: 650,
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
export const BUDGET_CATEGORIES = RAW_BUDGET_CATEGORIES.map((cat) => ({
  ...cat,
  single: cat.items.reduce((sum, item) => sum + item.single, 0),
}));

export const SINGLE_TOTAL = BUDGET_CATEGORIES.reduce((s, x) => s + x.single, 0);

// 彈性選配與採買參考（另計，不納入基本旅費總額）
const OPTIONAL_BUDGETS = [
  {
    tag: '選配旅拍',
    title: '5/4 布拉格清晨 2h 旅拍攝影師',
    range: '單人分攤約 NT$4,400–6,650',
    fx: '整組約 €250–380 ÷ 2',
    detail: '06:15–08:15 查理大橋＋小城橋塔＋坎帕島黃金空景，視攝影師方案與精修張數調整。',
  },
  {
    tag: '選配交通',
    title: '夏夫堡登山火車／卡羅維瓦利一日遊',
    range: '單人約 NT$560–1,820',
    fx: '夏夫堡 €52｜KV 巴士 €16',
    detail: '5/12 聖沃夫岡可選搭百年齒軌火車（€52）；5/7 若切換卡羅維瓦利溫泉小鎮則加計 RegioJet 來回巴士。',
  },
  {
    tag: '伴手禮＆Jellycat',
    title: '17 項四國伴手禮＋9 處風景磁鐵＋STEFFL 1F Jellycat',
    range: '單人約 NT$5,000–12,000',
    fx: '磁鐵約 NT$2,000｜Jellycat €18–60／隻',
    detail: '含莫札特巧克力、菠丹妮、貴腐酒、Manner、藥妝與 5/13 STEFFL 1F Jellycat；同棟滿 €75.01 可合併退稅。',
  },
  {
    tag: '維也納買包',
    title: '9 大輕奢品牌退稅後實買預算（5/13 回程結帳）',
    range: '約 NT$3,500–21,200／顆',
    fx: '歐盟實退約 11–13.5%',
    detail: 'Longchamp 折疊包退稅後約 NT$3,500–7,900；Polène／Furla／Coccinelle／Sandro／Maje／A.P.C.／SAGAN Vienna／Tory Burch 多落在 NT$9,000–18,000。',
  },
];

/**
 * Interactive Kinetic SVG Radial Budget Sculptor + Full Itemized 22-Day Ledger
 * - Toggle Single (NT$112,801) <-> Couple (NT$225,602) with live GSAP count-up physics
 * - Click or hover any radial arc / legend row to inspect and filter detailed line items
 */
export function BudgetVisualizer({ reducedMotion }) {
  const [party, setParty] = useState(1); // 1 = single, 2 = couple
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedCat, setSelectedCat] = useState('all');
  const totalNumRef = useRef(null);
  const animValRef = useRef({ val: SINGLE_TOTAL });

  const targetTotal = SINGLE_TOTAL * party;

  useEffect(() => {
    if (reducedMotion || !totalNumRef.current) {
      if (totalNumRef.current) {
        totalNumRef.current.textContent = `NT$${targetTotal.toLocaleString()}`;
      }
      return undefined;
    }
    const tween = gsap.to(animValRef.current, {
      val: targetTotal,
      duration: 0.55,
      ease: 'power3.out',
      onUpdate: () => {
        if (totalNumRef.current) {
          totalNumRef.current.textContent = `NT$${Math.round(animValRef.current.val).toLocaleString()}`;
        }
      },
    });
    return () => tween.kill();
  }, [targetTotal, reducedMotion]);

  const activeItem = BUDGET_CATEGORIES.find((x) => x.id === hoveredId) || null;
  const r = 84;
  const cx = 112;
  const cy = 112;
  const circ = 2 * Math.PI * r;

  const arcs = useMemo(() => {
    let acc = 0;
    return BUDGET_CATEGORIES.map((item) => {
      const frac = item.single / SINGLE_TOTAL;
      const len = Math.max(4, frac * circ - 4);
      const offset = -acc * circ;
      const midAngle = (acc + frac / 2) * Math.PI * 2 - Math.PI / 2;
      acc += frac;
      return {
        ...item,
        pct: (frac * 100).toFixed(1),
        len,
        offset,
        dx: Math.cos(midAngle) * 7,
        dy: Math.sin(midAngle) * 7,
      };
    });
  }, [circ]);

  const visibleCategories = useMemo(
    () => (selectedCat === 'all' ? arcs : arcs.filter((c) => c.id === selectedCat)),
    [selectedCat, arcs]
  );

  const handleToggleSelect = (id) => {
    setSelectedCat((prev) => (prev === id ? 'all' : id));
  };

  return (
    <div className="budget-analysis-shell">
      {/* 1. Interactive Radial Donut Overview */}
      <section className="budget-viz-card" aria-labelledby="budget-viz-title">
        <div className="budget-viz-head">
          <div>
            <span className="sp-en-kicker">INTERACTIVE BUDGET TELEMETRY · 2027 LATEST SYNC</span>
            <h2 id="budget-viz-title">22 天總旅費互動結構分析</h2>
            <p className="budget-viz-sub">
              依最新 22 日行程逐項加總（1 EUR ≈ NT$35 · 1 CZK ≈ NT$1.4 · 100 HUF ≈ NT$9.2），已完整涵蓋機票、19 晚住宿、19 天早餐、9 餐米其林、5 晚泡麵夜、全線大眾運輸遊船與門票；點選任一類別可篩選下方詳細明細。
            </p>
          </div>

          <div className="budget-party-toggle" role="group" aria-label="切換單人或雙人預算">
            <button
              type="button"
              className={party === 1 ? 'is-active' : ''}
              onClick={() => setParty(1)}
            >
              單人精算
            </button>
            <button
              type="button"
              className={party === 2 ? 'is-active' : ''}
              onClick={() => setParty(2)}
            >
              雙人合計
            </button>
          </div>
        </div>

        <div className="budget-viz-grid">
          {/* Interactive Radial Donut SVG */}
          <div className="budget-ring-wrap">
            <svg viewBox="0 0 224 224" className="budget-ring-svg" role="img" aria-label="22 天旅費占比圓環圖">
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(16,46,40,0.08)" strokeWidth="22" />
              {arcs.map((a) => {
                const isHot = hoveredId === a.id || selectedCat === a.id;
                const isDim = (hoveredId && hoveredId !== a.id) || (selectedCat !== 'all' && selectedCat !== a.id);
                return (
                  <circle
                    key={a.id}
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke={a.color}
                    strokeWidth={isHot ? 26 : 21}
                    strokeDasharray={`${a.len.toFixed(1)} ${circ.toFixed(1)}`}
                    strokeDashoffset={a.offset.toFixed(1)}
                    transform={`translate(${isHot ? a.dx.toFixed(1) : 0} ${isHot ? a.dy.toFixed(1) : 0}) rotate(-90 ${cx} ${cy})`}
                    className="budget-arc-seg"
                    style={{ opacity: isDim ? 0.32 : 1 }}
                    onMouseEnter={() => setHoveredId(a.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => handleToggleSelect(a.id)}
                  />
                );
              })}
            </svg>

            <div className="budget-ring-center">
              {activeItem ? (
                <>
                  <span className="brc-tag">{activeItem.shortLabel}</span>
                  <strong>NT${(activeItem.single * party).toLocaleString()}</strong>
                  <small>{((activeItem.single / SINGLE_TOTAL) * 100).toFixed(1)}%</small>
                </>
              ) : (
                <>
                  <span className="brc-tag">{party === 1 ? '單人基本總旅費' : '雙人基本總旅費'}</span>
                  <strong ref={totalNumRef}>NT${targetTotal.toLocaleString()}</strong>
                  <small>含機票・19 日早餐</small>
                </>
              )}
            </div>
          </div>

          {/* Interactive Legend Rows */}
          <ul className="budget-legend-list">
            {arcs.map((item) => {
              const isHot = hoveredId === item.id || selectedCat === item.id;
              return (
                <li
                  key={item.id}
                  className={isHot ? 'is-hot' : ''}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => handleToggleSelect(item.id)}
                >
                  <span className="bll-dot" style={{ background: item.color }} />
                  <div className="bll-copy">
                    <strong>{item.label}</strong>
                    <small>{item.note}</small>
                  </div>
                  <div className="bll-val">
                    <strong>NT${(item.single * party).toLocaleString()}</strong>
                    <small>{item.pct}%</small>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 2. Filter Bar + Detailed Line-by-Line Itemized Breakdown */}
      <section className="budget-ledger-section" aria-labelledby="budget-ledger-title">
        <div className="budget-ledger-head">
          <div>
            <span className="sp-en-kicker">ITEMIZED 22-DAY COST LEDGER</span>
            <h3 id="budget-ledger-title">逐項費用明細表（{party === 1 ? '單人分攤價' : '雙人總金額'}）</h3>
          </div>
          <div className="budget-cash-pill">
            <Info size={14} weight="bold" aria-hidden="true" />
            <span>現金建議備 €300–400（4/27 Woracziczky、5/10 840 公車 €14.10、5/12 Bosna 只收現金），其餘 90% 刷海外回饋 ≥ 3% 信用卡一律選當地幣別（拒用 DCC），可再倒省約 NT$1,200–1,800／人！</span>
          </div>
        </div>

        <div className="city-filter-bar" role="group" aria-label="篩選旅費類別明細">
          <button
            type="button"
            className={`filter-chip ${selectedCat === 'all' ? 'is-active' : ''}`}
            aria-pressed={selectedCat === 'all'}
            onClick={() => setSelectedCat('all')}
          >
            全部 7 大類（{BUDGET_CATEGORIES.reduce((s, c) => s + c.items.length, 0)} 項）
          </button>
          {arcs.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-chip ${selectedCat === cat.id ? 'is-active' : ''}`}
              aria-pressed={selectedCat === cat.id}
              onClick={() => setSelectedCat(cat.id)}
            >
              {cat.shortLabel}（{cat.items.length}）
            </button>
          ))}
        </div>

        <div className="budget-detail-stack">
          {visibleCategories.map((cat) => {
            const catTotal = cat.single * party;
            return (
              <article key={cat.id} className="budget-cat-card">
                <header className="budget-cat-head">
                  <div className="budget-cat-title-wrap">
                    <span className="budget-cat-swatch" style={{ background: cat.color }} />
                    <div>
                      <h4>{cat.label}</h4>
                      <p>{cat.note}</p>
                    </div>
                  </div>
                  <div className="budget-cat-total">
                    <span className="bct-pct">佔比 {cat.pct}%</span>
                    <strong>NT${catTotal.toLocaleString()}</strong>
                  </div>
                </header>

                <ul className="budget-line-list">
                  {cat.items.map((line) => (
                    <li key={`${cat.id}-${line.tag}-${line.name}`} className="budget-line-row">
                      <span className="blr-tag">{line.tag}</span>
                      <div className="blr-main">
                        <strong>{line.name}</strong>
                        <small>{line.note}</small>
                      </div>
                      <div className="blr-amt">
                        <strong>NT${(line.single * party).toLocaleString()}</strong>
                        <small>{line.fx}</small>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="budget-cat-foot">
                  <span>{cat.shortLabel}類共 {cat.items.length} 項小計（{party === 1 ? '單人' : '雙人'}）</span>
                  <strong>NT${catTotal.toLocaleString()}</strong>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Optional Add-Ons & Vienna Shopping Budget (Excluded from Core Total) */}
      <section className="budget-optional-section" aria-labelledby="budget-optional-title">
        <div className="budget-optional-head">
          <span className="sp-en-kicker">OPTIONAL ADD-ONS &amp; VIENNA SHOPPING</span>
          <h3 id="budget-optional-title">
            <Sparkle size={17} weight="fill" aria-hidden="true" />
            <span>彈性選配＆採買預算參考（另計，不計入上述基本旅費）</span>
          </h3>
        </div>

        <div className="budget-optional-grid">
          {OPTIONAL_BUDGETS.map((opt) => (
            <article key={opt.title} className="budget-opt-card">
              <div className="boc-top">
                <span className="meal-city-badge">{opt.tag}</span>
                <span className="boc-fx">{opt.fx}</span>
              </div>
              <h4>{opt.title}</h4>
              <p className="boc-range">{opt.range}</p>
              <p className="boc-detail">{opt.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
