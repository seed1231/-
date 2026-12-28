import { seatAdvice, dinnerContact } from './viennaConcert.js';
import { bridgeName, gardenWalk, squareWorks, mozartWorks, gardenBypass, stationWalk, stationBypass, walkHelp, walkLinks } from './salzburgWalk.js';
import { westbahnhof, parliament, bridgeReturn, imperialReturn, lakeReturn, lakeLunch } from './transitPlans.js';
import { BR65, BR66, tpeDesk, vieDesk, returnPlan } from './flights.js';
import { cutoffs } from './cutoffs.js';
import { hotWater, shops } from './roomMeals.js';
import { restaurantPlans, allowance, menuDishes } from './restaurantPlans.js';
import { withMealTiming } from './mealTiming.js';

export const DAYS = [
  {
    "id": "2027-04-25",
    "day": "4/25",
    "weekday": "日",
    "title": "桃園出發",
    "city": "桃園",
    "stay": "",
    "blocks": [
      {
        "text": "2027 年 2 月底及出發前查 ETIAS 是否已啟用且適用。護照與機票姓名須一致，入境另留 EES 登記時間。",
        "sources": [
          {
            "name": "歐盟 ETIAS",
            "url": "https://travel-europe.europa.eu/etias"
          }
        ]
      }
    ],
    "summary": [
      BR65.depart,
      "桃園 T2 → 維也納 T3",
      "交通穩定且已線上報到，19:45 到 T2，否則 19:15。已報到走人工託運請到 18–20 櫃，21:05 開始。",
      "BR65 原表定，指定日待確認・機捷與登機門待確認"
    ],
    "source": null,
    "meals": []
  },
  {
    "id": "2027-04-26",
    "day": "4/26",
    "weekday": "一",
    "title": "維也納初抵達",
    "city": "維也納",
    "stay": "V1",
    "blocks": [
      {
        "text": "寄物後先吃 11:40 午餐，12:35 拍教堂外觀。晚到就縮短外拍，13:05 前到入口，13:15 購票。第一段 7 日票無法涵蓋回訪，另查市區票。",
        "sources": [
          {
            "name": "維也納交通公告",
            "url": "https://www.wien.info/en/travel-info/arrival-departure/airport-to-center/important-information-for-airport-travellers-2026-2027-1118558"
          },
          {
            "name": "smartments 寄物說明・查 luggage storage",
            "url": "https://smartments.com/en/get-in-touch/"
          },
          {
            "name": "維也納七日票",
            "url": "https://www.wienerlinien.at/de/7-tage-wien"
          }
        ]
      }
    ],
    "summary": [
      BR65.arrive,
      "維也納 T3 → Wien Hbf → 老城",
      "09:46 REX7 至 Wien Hbf。寄物後搭 U1，11:40 Trzesniewski 午餐，12:35 教堂外拍，13:15 購票，13:25–14:25 中殿，14:25–15:45 精品街，15:45–16:20 霍夫堡。16:55 回站分工取箱與採買，17:40 安頓，18:00 晚餐。",
      "BR65 原表定，指定日待確認・REX7 已列班，月台待確認"
    ],
    "source": null,
    "meals": [
      "V-R1"
    ]
  },
  {
    "id": "2027-04-27",
    "day": "4/27",
    "weekday": "二",
    "title": "美泉宮短版、凱旋門坡頂與金色大廳",
    "city": "維也納",
    "stay": "V1",
    "blocks": [
      {
        "text": "背包留飯店，僅帶小型隨身包。10:00 入宮時段待確認，選 State Apartments。前晚備三明治。雨天或路滑就留在平地，改吃備餐。坡頂輕食不接受訂位，候位 20 分仍未入座就改吃備餐。西站起沿 Mariahilfer Straße 逛 75 分，16:30 到 Neubaugasse 入口。17:00 晚餐，19:20 憑票報到，20:00 Camerata Classica。",
        "sources": [
          {
            "name": "美泉宮",
            "url": "https://www.schoenbrunn.at/en/visitor-information/opening-times"
          },
          {
            "name": "Café Gloriette",
            "url": "https://www.gloriette-cafe.at/kulinarik/"
          },
          {
            "name": "西站交通",
            "url": "https://www.wienmobil.at/"
          }
        ]
      }
    ],
    "summary": [
      "08:30",
      "美泉宮短版 → 凱旋門坡頂 → U4 轉 U6 → Mariahilfer Straße → Reinthaler’s Beisl → 金色大廳",
      "08:30 離店，08:49 U1 轉 U4，09:24 正門，10:00 入宮（待確認），12:00 Café Gloriette 輕食，14:35 U4、14:49 轉 U6，14:53 到西站，15:05 購物街逛 75 分，17:00 晚餐，19:20 報到，20:00–22:00 音樂會，22:32 U1 回站。",
      "U4、U6 已列班・入場時段待確認・午餐現場候位・音樂會已公布，票況待確認"
    ],
    "source": null,
    "meals": [
      "mich-v-gloriette",
      "V-R2"
    ]
  },
  {
    "id": "2027-04-28",
    "day": "4/28",
    "weekday": "三",
    "title": "美景宮、國家圖書館與市政廳廣場",
    "city": "維也納",
    "stay": "V1",
    "blocks": [
      {
        "text": "早逛納許市場，搭 D 路去美景宮。午餐後直走 Josefsplatz 的圖書館，15:30 仍未入場才改看外觀。歌劇院和 Albertina 入口露台一起看，晚餐後看卡爾教堂，搭 U2 到市政廳廣場。回站確認隔日車餐。",
        "sources": []
      }
    ],
    "summary": [
      "07:35",
      "納許市場 → 上美景宮 → 國家圖書館 → 歌劇院 → 卡爾教堂 → 市政廳廣場",
      "07:35 離店，08:15 納許市場，09:18 D 路，14:00 圖書館，15:25 決定是否繞 STEFFL，主線 15:40 歌劇院，16:15 Albertina 露台，17:00 外帶，18:10 卡爾教堂，19:21 U2，19:45 市政廳廣場，20:36 回程。",
      "U2、U1 已列班・圖書館開放待確認"
    ],
    "source": null,
    "meals": [
      "V-R3",
      "EX-V1"
    ]
  },
  {
    "id": "2027-04-29",
    "day": "4/29",
    "weekday": "四",
    "title": "維也納 → 布達佩斯與中央市場",
    "city": "布達佩斯",
    "stay": "B1",
    "blocks": [
      {
        "text": "帶上 D2 或 D4 買好的車上餐。大箱優先搭街面 8E 或 7。市內交通依 BKK 一月同星期樣本估計，出發日查 BudapestGO。14:35 還沒寄好就跳過市場。記下 BKK 72 小時票起算分鐘，5/2 同時到期。",
        "sources": [
          {
            "name": "MÁV 第 4 頁",
            "url": "https://www.mavcsoport.hu/sites/default/files/upload/page/nk_mnr_becs.pdf#page=4"
          }
        ]
      }
    ],
    "summary": [
      "09:40",
      "RJX 1269・Wien Hbf → Budapest-Keleti",
      "08:15 退房，08:30 離店，09:40–12:29 直達，Kelenföld 不下車。13:20 寄行李，14:15 中央市場，16:35 離橋，17:25 採買，17:55 領箱，18:45 準備泡麵。",
      "RJX 已列班・BKK 市區班次與火車票位待確認"
    ],
    "source": null,
    "meals": [
      "EX-B1"
    ]
  },
  {
    "id": "2027-04-30",
    "day": "4/30",
    "weekday": "五",
    "title": "塞切尼溫泉、音樂之家與城市公園",
    "city": "布達佩斯",
    "stay": "B1",
    "blocks": [
      {
        "text": "先備妥 5/1 午餐備案與晚餐兩份常溫餐。一般溫泉票走 Bath 入口。查池區維護及 BudapestGO 改道。先吃午餐再走公園，兩座音樂建築都只看外觀。晚餐後步行回房。",
        "sources": []
      }
    ],
    "summary": [
      "07:55",
      "溫泉 → Paprika → 音樂之家 → 城堡 → 英雄廣場 → Opera",
      "10:05 看更衣區人潮，10:35 離池，12:00 午餐，14:00 音樂之家，14:35 城堡，15:25 英雄廣場，18:15 晚餐。",
      "浴場、餐位與市內班次待確認"
    ],
    "source": null,
    "meals": [
      "EX-B2",
      "B-R2"
    ]
  },
  {
    "id": "2027-05-01",
    "day": "5/1",
    "weekday": "六",
    "title": "布達城堡山與多瑙河夜航",
    "city": "布達佩斯",
    "stay": "B1",
    "blocks": [
      {
        "text": "帶好午餐備案與晚餐兩份常溫餐。4/30 核對船票、勞動節 16 號公車改道、Cabrio 與備案 Marumba 營業，先認船票碼頭編號。",
        "sources": []
      }
    ],
    "summary": [
      "06:40",
      "漁人堡 → 城堡山 → 16 號公車 → Cabrio → 回房 → Deák → 夜船",
      "06:40 離店，07:35 漁人堡，10:40 查改道，直達正常 11:00 離開城堡，12:30 午餐，餐後回房，16:15 出門搭 M2，17:05 從 Deák 動身，先認 7 號碼頭，18:05 岸邊晚餐。",
      "售票頁已列 20:00 船班・假日市區交通與午餐待確認"
    ],
    "source": null,
    "meals": [
      "mich-b-cabrio"
    ]
  },
  {
    "id": "2027-05-02",
    "day": "5/2",
    "weekday": "日",
    "title": "週日市集、聖殿與國會兩岸",
    "city": "布達佩斯",
    "stay": "B1",
    "blocks": [
      {
        "text": "先確認 BKK 票效期與 Hungarikum 線上訂位。市集沒開可晚出門，保留上午的 Tesco 採買。",
        "sources": []
      }
    ],
    "summary": [
      "09:00",
      "Szimpla → 煙草街外觀 → 聖殿 → 鞋履 → 國會 → Batthyány tér",
      "09:00 出門，09:45 離市集，10:25 Tesco 採買，10:50 到 Astoria，14:25 聖殿購票，16:20 離開國會，M2 參考 16:27–16:28（5/2 待確認），17:05 往月台走，目標 17:15 前離開對岸。",
      "市集、聖殿、餐位與當日 M2 待確認"
    ],
    "source": null,
    "meals": [
      "EX-B3",
      "mich-b-94konyha"
    ]
  },
  {
    "id": "2027-05-03",
    "day": "5/3",
    "weekday": "一",
    "title": "布達佩斯 → 布拉格",
    "city": "布拉格",
    "stay": "P1",
    "blocks": [
      {
        "text": "從 Budapest-Nyugati 出發，跨境經斯洛伐克。備好車上餐和晚餐備糧，明早 07:00 離店。",
        "sources": [
          {
            "name": "MÁV 跨國表第 1 頁",
            "url": "https://www.mavcsoport.hu/sites/default/files/upload/page/nk_mnr_praha.pdf#page=1"
          }
        ]
      }
    ],
    "summary": [
      "09:30",
      "EC 278・Nyugati → Praha hl.n.",
      "07:50 退房，08:05 離店，09:30 → 16:23，帶上 D8 買好的車上餐及晚餐備糧，入住後早睡。",
      "EC 已列班・兩市班次與火車票位待確認"
    ],
    "source": null,
    "meals": []
  },
  {
    "id": "2027-05-04",
    "day": "5/4",
    "weekday": "二",
    "title": "查理大橋自行拍照與伏爾塔瓦河畔",
    "city": "布拉格",
    "stay": "P1",
    "blocks": [
      {
        "text": "先存老城橋塔的離線地圖，從老城往小城方向自行拍照。午餐後搭 22 號電車到國家劇院，順暢可到斯拉夫島看 Žofín 宮外觀，累了在河畔休息。",
        "sources": [
          {
            "name": "布拉格大眾運輸 PID",
            "url": "https://pid.cz/en/"
          }
        ]
      }
    ],
    "summary": [
      "07:00",
      "查理大橋 → 小城 → 國家劇院河畔 → Kantýna",
      "07:00 離店，07:30 查理大橋自行拍照。11:40 離開華倫斯坦花園，12:00 內用午餐，15:00 斯拉夫島選去，16:05 劇院，17:00 晚餐。",
      "PID 電車班次、路線與餐廳座位待確認"
    ],
    "source": null,
    "meals": [
      "EX-P1",
      "P-R2"
    ]
  },
  {
    "id": "2027-05-05",
    "day": "5/5",
    "weekday": "三",
    "title": "布拉格城堡與小城區",
    "city": "布拉格",
    "stay": "P1",
    "blocks": [
      {
        "text": "先查禮拜和入口，教堂排太久就縮短舊皇宮，第一庭院通常中午交接衛兵。順暢 11:10–11:40 逛黃金巷，若人多或下雨改 10:50–11:20。午餐後南花園與聖喬治教堂擇一。",
        "sources": []
      }
    ],
    "summary": [
      "07:50",
      "城堡 → 黃金巷 → 南花園 → 小城廣場",
      "07:50 出門。12:30 Kuchyň 午餐後視開放狀況短走，16:30 下坡，搭 22 回住宿區買晚餐。",
      "PID 市區班次與花園開放待確認"
    ],
    "source": null,
    "meals": [
      "P-R3"
    ]
  },
  {
    "id": "2027-05-06",
    "day": "5/6",
    "weekday": "四",
    "title": "高堡、老城與河岸",
    "city": "布拉格",
    "stay": "P1",
    "blocks": [
      {
        "text": "瓦茨拉夫廣場及 Muzeum 電車工程預計到 2027 年 6 月。5/6 當天查圍籬及行人通道，繞遠就直赴老城。15:40 查票，若 5/3 16:40 啟用，今天 16:40 到期。",
        "sources": [
          {
            "name": "DPP 瓦茨拉夫廣場工程進度",
            "url": "https://www.dpp.cz/spolecnost/nove-stavby/tramvajove-trate-a-vozovny/tramvajova-trat-na-vaclavskem-namesti/harmonogram"
          },
          {
            "name": "PID 手機票",
            "url": "https://pid.cz/en/tickets-and-fare/how-to-buy-ticket/"
          }
        ]
      }
    ],
    "summary": [
      "09:30",
      "高堡 → 天文鐘 → Karlín → 十字軍廣場",
      "15:40 查交通票，15:50 就位看 16:00 天文鐘，16:25 往 Karlín，17:45 乾拌麵。20:20 夕景選去，回程參考 21:11 A 線轉 21:27 C 線（5/6 待確認）。",
      "PID 市區班次待確認"
    ],
    "source": null,
    "meals": [
      "P-R4",
      "mich-p-sugo"
    ]
  },
  {
    "id": "2027-05-07",
    "day": "5/7",
    "weekday": "五",
    "title": "新世界巷、火藥塔與 Café Imperial",
    "city": "布拉格",
    "stay": "P1",
    "blocks": [
      {
        "text": "新世界巷最遲 10:05 離開。保留清湯河粉，下午延誤先縮短休息，至少留 25 分看火藥塔和市民會館。17:00 前往晚餐，19:30 離席，約 20:10 回房。",
        "sources": []
      }
    ],
    "summary": [
      "08:25",
      "新世界巷 → Smíchov → 火藥塔 → 市民會館",
      "08:25 出門，09:55 動身去午餐。13:30 火藥塔，14:40 黑聖母之屋選去，15:50 Albert 採買，17:30 帝國咖啡廳待訂，回程參考 19:44 B 線轉 19:57 C 線（5/7 待確認），約 20:10 回房。",
      "PID 市區班次與咖啡廳訂位待確認"
    ],
    "source": null,
    "meals": [
      "mich-p-pho100",
      "mich-p-imperial"
    ]
  },
  {
    "id": "2027-05-08",
    "day": "5/8",
    "weekday": "六",
    "title": "布拉格 → 庫倫洛夫與城堡",
    "city": "庫倫洛夫",
    "stay": "C1",
    "blocks": [
      {
        "text": "5/8 捷克假日，5/7 買好兩天常溫早餐及午餐，若改溫泉鎮則 5/6 採買。Pension Faber 無常駐櫃檯，5/7 先問寄箱、鑰匙盒密碼及最早入房時間。沒確認寄箱先往 Port 1560。",
        "sources": [
          {
            "name": "Faber 自助鑰匙盒及聯絡方式",
            "url": "https://www.pensionfaber.cz/en/"
          },
          {
            "name": "捷克勝利日大型店舖限制",
            "url": "https://coi.gov.cz/na-den-vitezstvi-8-kvetna-je-v-provozovnach-nad-200-metru-ctverecnich-prodejni-plochy-zakazan-prodej-na-svatek-prace-1-kvetna-se-tento-zakaz-nevztahuje/"
          },
          {
            "name": "PID",
            "url": "https://pid.cz/en/"
          }
        ]
      }
    ],
    "summary": [
      "09:20",
      "Praha hl.n. → Český Krumlov 火車站",
      "07:40 退房，07:55 離店，08:30 到站，08:50 就位。IC 533 直達 09:20–11:49，寄箱後用餐。14:15 館塔，15:10 庭院，15:30 往斗篷橋，15:50 取箱，17:45 Depo。",
      "IC 已列班・PID 假日班次與火車票位待確認"
    ],
    "source": null,
    "meals": [
      "C-R1"
    ]
  },
  {
    "id": "2027-05-09",
    "day": "5/9",
    "weekday": "日",
    "title": "庫倫洛夫 → 林茲 → 薩爾茲堡",
    "city": "薩爾茲堡",
    "stay": "S1",
    "blocks": [
      {
        "text": "5/9 預計 10:00 前退房，以訂單為準。10:25 帶箱往 AN，若票面是 Špičák 就改走票面站點。兩段分票。認明 Wissensturm，預留至少 80 分鐘取箱、午餐和轉車。延誤先查票種，ÖBB 與 WESTbahn 不保證互通。準點可在林茲先買今晚備餐及 D16–D18 常溫餐，買不齊在薩爾茲堡補足。18:00 完成入住才去啤酒館，否則房內吃外帶。米拉貝爾花園留 D19。",
        "sources": [
          {
            "name": "FlixBus 路線頁",
            "url": "https://www.flixbus.com/bus-routes/bus-cesky-krumlov-linz"
          },
          {
            "name": "FlixBus 行李尺寸和重量",
            "url": "https://global.flixbus.com/service/luggage"
          },
          {
            "name": "SPAR 車站 1 號店營業時間",
            "url": "https://www.spar.at/standorte/spar-salzburg-5020-suedtirolerplatz-1"
          },
          {
            "name": "Hotel Modus 訂房頁",
            "url": "https://www.booking.com/hotel/at/modus.html"
          }
        ]
      }
    ],
    "summary": [
      "11:45",
      "CK AN → Linz Wissensturm → Linz Hbf → Salzburg Hbf",
      "08:00 早餐，08:40 晨拍，09:40 開始退房，10:25 拖箱往 AN。FlixBus 11:45–13:00，13:30 林茲午餐，13:50 準時才採買，WESTbahn WB732 15:26–16:38。18:00 前入住，18:45 啤酒館。",
      "指定日已列班・票價及座位待確認"
    ],
    "source": null,
    "meals": [
      "S-R1"
    ]
  },
  {
    "id": "2027-05-10",
    "day": "5/10",
    "weekday": "一",
    "title": "國王湖與貝希特斯加登鹽礦",
    "city": "國王湖",
    "stay": "S1",
    "blocks": [
      {
        "text": "840 住宿票只到國界，德國段另核票。鹽礦個人網購票不能退換，16:15 到坑道入口。自備午餐。首船後約每 30 分一班，視人潮加開，回程現場排隊，不保證特定分班。09:10 未到碼頭或 09:30 仍未上船，就留在岸邊。",
        "sources": [
          {
            "name": "840 官方表第 2、1 頁",
            "url": "https://www.berchtesgaden.de/fileadmin/Berchtesgaden/PDFs/Busfahrpl%C3%A4ne/840.pdf"
          }
        ]
      }
    ],
    "summary": [
      "07:10",
      "840 直達 → St. Bartholomä → 鹽礦",
      "06:30 出門，07:10 搭 840，09:00 首船，10:35 排回船，回岸即用餐。13:26 往鹽礦，14:30 可走探索步道，16:15 報到，16:30 導覽，19:22 回程。",
      "840、首船與首回已公布・後續回船時間待確認，依現場調度・鹽礦已開賣未訂"
    ],
    "source": null,
    "meals": []
  },
  {
    "id": "2027-05-11",
    "day": "5/11",
    "weekday": "二",
    "title": "哈修塔特湖畔一日遊",
    "city": "哈修塔特",
    "stay": "S1",
    "blocks": [
      {
        "text": "渡船只收歐元現金。帶午餐、常溫外帶晚餐和住宿交通票。Seestraße 預計施工至 2027/6/25，行人循標示通行。火車、單程渡船及 544／541 另核票。若停航就在 Bad Ischl 換 541 去 Lahn。回程 17:03 直通，晚班在 Gosaumühle 僅 8 分換車。",
        "sources": [
          {
            "name": "150 平日表",
            "url": "https://salzburg-verkehr.at/wp-content/uploads/2026/11/Buchseite-93-150-M-j27-10-1.pdf"
          },
          {
            "name": "上奧州公路工程與行人通道",
            "url": "https://maps.doris.at/themen/verkehr/evisbaustellenmeldung.aspx?id=dc83a153-bec7-49c0-b30c-fffea3c1c29d"
          },
          {
            "name": "ÖBB 170 表",
            "url": "https://www.oebb.at/de/dam/jcr:1d1c904f-9daf-475f-b7fc-af65df29c3c5/170.pdf"
          },
          {
            "name": "車站往村",
            "url": "https://hallstattschifffahrt.at/uploads/downloads/Fahrplan-Bahnhof-2027.pdf"
          },
          {"name": "選走・Bad Ischl 車站到柱廊", "url": "https://www.google.com/maps/dir/?api=1&origin=Bad+Ischl+Bahnhof%2C+Austria&destination=Trinkhalle%2C+Aub%C3%B6ckplatz+5%2C+Bad+Ischl&travelmode=walking"},
          {
            "name": "Bad Ischl 站位圖（© OpenStreetMap contributors）",
            "url": "https://www.openstreetmap.org/#map=20/47.711602/13.627044"
          },
          {
            "name": "Lahn 往 Bad Ischl",
            "url": "https://fahrplan.oebb.at/bin/query.exe/en?S=Hallstatt+Lahn&Z=Bad+Ischl+Bahnhof&date=11.05.2027&time=17:00&start=1"
          }
        ]
      }
    ],
    "summary": [
      "07:15",
      "150 → Bad Ischl → 火車 → 渡船進村 → Lahn 544 續駛 541 → 150",
      "06:30 離店，07:15 出發，10:04 REX70 3410，11:00 搭船進村。14:40 往南，16:10 最晚起走，16:45 到 Lahn，17:03 搭 544，17:50 Bad Ischl 外帶晚餐，150 主班 18:24。",
      "平日表已列・前晚複查"
    ],
    "source": null,
    "meals": []
  },
  {
    "id": "2027-05-12",
    "day": "5/12",
    "weekday": "三",
    "title": "十二角峰纜車與聖沃夫岡湖遊船",
    "city": "薩爾茲堡",
    "stay": "S1",
    "blocks": [
      {
        "text": "有效住宿交通票涵蓋 150 與 546。纜車和船另付。前晚查天氣及營運，備好簡餐。2027 年刊第 20–21 頁已列 5/11、5/12 平日船班。13:30 優先，15:00 備班，成人單程 €12.30。若無船，從聖吉爾根搭 150 直返。",
        "sources": [
          {
            "name": "Salzburg Verkehr",
            "url": "https://salzburg-verkehr.at/"
          }
        ]
      }
    ],
    "summary": [
      "09:15",
      "聖吉爾根 → 十二角峰 → 聖沃夫岡 Markt → Strobl → 薩爾茲堡",
      "08:35 出門，09:15 搭 150，按 10:08 抵達，13:30 搭船，17:15 搭 546，17:34–17:54 在 Strobl 吃晚餐，18:11 轉 150，19:14 抵 Salzburg Hbf。",
      "公車平日表已列・船班已公布・纜車營運待確認"
    ],
    "source": null,
    "meals": []
  },
  {
    "id": "2027-05-13",
    "day": "5/13",
    "weekday": "四",
    "title": "薩爾茲堡老城散步 → 維也納",
    "city": "維也納",
    "stay": "V2",
    "blocks": [
      {
        "text": "先寄物，花園留足 35 分，經 Marko-Feingold-Steg 入老城。兩個廣場分區施工，前晚查看市圖及改道公告。車站寄物且自備餐就 11:35 回站，飯店寄物或要買餐則 11:15 走。12:15 開始午餐，12:50 前取好箱。站內買今晚及明日兩餐。缺餐就到 Wien Hbf 補齊餐食，取消公園。",
        "sources": walkLinks
      }
    ],
    "summary": [
      "14:07",
      "Salzburg Hbf 寄物 → 老城 → Salzburg Hbf 取箱與採買 → Wien Hbf → B&B → 公園選去 → B&B",
      "07:30 退房，07:45 離店，08:40 花園，11:35 離開老城，12:15 站內午餐，12:50 前取好箱，RJX 13161 14:07–16:32，17:05 入住，18:30 房內泡麵。",
      "指定日已列班・票價及座位待確認・老城兩處施工，當日通道待確認"
    ],
    "source": null,
    "meals": [
      "EX-V2"
    ]
  },
  {
    "id": "2027-05-14",
    "day": "5/14",
    "weekday": "五",
    "title": "梅爾克修道院與瓦豪河谷遊船",
    "city": "瓦豪河谷",
    "stay": "V2",
    "blocks": [
      {
        "text": "午晚餐在前一天的 Salzburg Hbf 買好，大行李留飯店。中央車站搭電車，西站才搭火車。10:00 入內，11:30 離開修道院，12:10 在岸上吃自備午餐。",
        "sources": [{"name": "僅準時且搭 17:52・經城門步行至車站", "url": "https://www.google.com/maps/dir/?api=1&origin=Welterbeplatz+1%2C+Krems+an+der+Donau&destination=Bahnhof+Krems+an+der+Donau&travelmode=walking&waypoints=Steiner+Tor%2C+Krems+an+der+Donau"}]
      }
    ],
    "summary": [
      "08:18",
      "Wien Westbahnhof → Melk → Krems/Stein → Spittelau",
      "07:00 離店，07:28 搭 18 路電車，西站 08:18–09:21 直達 Melk。10:00–11:30 修道院入內，12:45 到碼頭報到，13:50–15:30 搭船，17:52 搭 REX4 回城。",
      "5/14 電車與列車已列班，DDSG 依 2027 旺季表，餘位、月台及船席待確認"
    ],
    "source": null,
    "meals": []
  },
  {
    "id": "2027-05-15",
    "day": "5/15",
    "weekday": "六",
    "title": "維也納機場人工託運與返台",
    "city": "維也納機場",
    "stay": "",
    "blocks": [
      {
        "text": "本趟須人工託運，行前向長榮確認受理方式，現場看 BR66 螢幕並找地勤。先查機場直達列車與下一班。VAB1 另購票，若改搭巴士要另查車程並提前離店。",
        "sources": [
          {
            "name": "機場巴士 VAB1",
            "url": "https://viennaairport.com/en/passengers/arrival__parking/bus_connections"
          },
          {
            "name": "航空公司清單",
            "url": "https://viennaairport.com/en/passengers/airport/airlines"
          }
        ]
      }
    ],
    "summary": [
      "07:30",
      "離店 → Wien Hbf → 維也納 T3 → 桃園 T2",
      returnPlan,
      `BR66 原表定 ${BR66.depart}，指定日待確認・列車已列班，月台與櫃號待確認`
    ],
    "source": null,
    "meals": []
  },
  {
    "id": "2027-05-16",
    "day": "5/16",
    "weekday": "日",
    "title": "抵達台灣",
    "city": "桃園",
    "stay": "",
    "blocks": [
      {
        "text": "入境後依住家方向查車，最後一段待確認。",
        "sources": []
      }
    ],
    "summary": [
      BR66.arrive,
      "桃園 T2 → 機捷 A13",
      "領箱通關後約 08:00–08:30 到 A13，依目的地方向搭車。",
      "BR66 原表定，指定日待確認・轉盤、機捷與返家接續待確認"
    ],
    "source": null,
    "meals": []
  }
];

export const STAYS = {
  "V1": {
    "name": "smartments Wien Hauptbahnhof - Serviced Apartments（已訂 ✅）",
    "photo": "./images/hotels/smartments_vienna.jpg",
    "url": "https://www.booking.com/hotel/at/smartments-wien-hauptbahnhof.zh-tw.html",
    "dates": "4/26 → 4/29，3 晚",
    "address": "Gertrude-Fröhlich-Sandner-Straße 15, 1100 Wien",
    "price": "房價 €228.52（NT$8,065）＋現場稅 €9.98 → 全包 €238.50（約 NT$8,415｜均 NT$2,805／晚）",
    "info": "已訂，附洗衣設備，無現場寄物，先存好入住指引。先到 Wien Hbf 地下層（Gleis 1/2 方向 Schließfächer）寄物，下午回站分工取箱及採買，17:33 抵達自助入住，17:40 目標安頓，彈性至 17:50。",
    "city": "維也納",
    "station": "Wien Hbf",
    "walk": "中央車站步行約 3 分",
    "origin": "Wien Hauptbahnhof",
    "destination": "smartments Wien Hauptbahnhof",
    "bookingTip": "已確認訂房（3 晚實付 NT$8,065＋到店城市稅 €9.98）！出發前存好飯店寄來的自助入住指引，4/26 早上抵站先用 Wien Hbf 寄物櫃。",
    "bookingLinks": [
      {
        "label": "Booking 飯店詳情",
        "url": "https://www.booking.com/hotel/at/smartments-wien-hauptbahnhof.zh-tw.html"
      },
      {
        "label": "Agoda 頁面",
        "url": "https://www.agoda.com/zh-tw/smartments-business-wien-hauptbahnhof/hotel/vienna-at.html"
      },
      {
        "label": "Google 地圖導航",
        "url": "https://www.google.com/maps/search/?api=1&query=smartments+Wien+Hauptbahnhof+Gertrude-Fr%C3%B6hlich-Sandner-Stra%C3%9Fe+15"
      }
    ]
  },
  "B1": {
    "name": "The Honest Budapest by chic&basic（已訂 ✅）",
    "photo": "./images/hotels/honest_budapest.jpg",
    "url": "https://www.booking.com/hotel/hu/the-honest-budapest.zh-tw.html",
    "dates": "4/29 → 5/3，4 晚",
    "address": "Dohány utca 64, 1074 Budapest",
    "price": "房價 €344（NT$12,560）＋現場 4% 稅約 €13.8 → 全包約 €357.8（約 NT$13,045｜均 NT$3,261／晚）",
    "info": "從 Keleti 帶大箱優先搭 8E 一站或 7 兩站至 Blaha Lujza tér M，輕裝可搭 M2 一站。下車、買票及拖箱到飯店共留 35–50 分，寄物到 Dohány utca 64 正門內的 24 小時櫃檯。前往 Nyugati 搭 4 或 6 號電車，車程約 6 分，含拖箱及等車留 27 分。",
    "city": "布達佩斯",
    "station": "Blaha Lujza tér",
    "walk": "步行約 3 分",
    "origin": "Blaha Lujza tér Budapest",
    "destination": "The Honest Budapest",
    "bookingTip": "已訂。M2 的 Keleti 與 Blaha 站並非全程無階梯，帶大箱先查地面公車。入住時另付布達佩斯城市稅（約 4%）。",
    "bookingLinks": [
      {
        "label": "Booking 飯店頁面",
        "url": "https://www.booking.com/hotel/hu/the-honest-budapest.zh-tw.html"
      },
      {
        "label": "Google Hotels 比價",
        "url": "https://www.google.com/travel/hotels?q=The+Honest+Budapest&checkin=2027-04-29&checkout=2027-05-03&adults=2&hl=zh-TW&gl=TW"
      },
      {
        "label": "Google 地圖導航",
        "url": "https://www.google.com/maps/search/?api=1&query=The+Honest+Budapest+Dohany+utca+64"
      }
    ]
  },
  "P1": {
    "name": "Hotel Legie（已訂 ✅）",
    "photo": "./images/hotels/hotel_legie.jpg",
    "url": "https://www.booking.com/hotel/cz/legie.zh-tw.html",
    "dates": "5/3 → 5/8，5 晚（純平日！）",
    "address": "Sokolská 33, 120 00 Praha 2",
    "price": "房價 €338.75（NT$11,856）＋現場稅 500 CZK（約 €20）→ 全包約 €358.8（約 NT$12,556｜均 NT$2,511／晚）",
    "info": "已訂。一般退房 10:00，5/8 07:40 辦理、07:55 離店。C 線往 Háje 兩站到 I. P. Pavlova，前往 Florenc 是反向三站。無壺就吃常溫餐。",
    "city": "布拉格",
    "station": "I. P. Pavlova（C 線地鐵＆22 號觀光電車）",
    "walk": "從地鐵站步行約 1 分",
    "origin": "I. P. Pavlova Metro Station, Prague",
    "destination": "Hotel Legie, Sokolská 33, Prague",
    "bookingTip": "已確認訂房（5 晚 €338.75 ≈ NT$11,856，現場另付城市稅 50 CZK／人／晚）！出發前已備註面中庭安靜房（away from Sokolská street）。",
    "bookingLinks": [
      {
        "label": "櫃檯聯絡與借壺詢問",
        "url": "https://hotellegie.cz/05.contact/"
      },
      {
        "label": "Booking 飯店頁面",
        "url": "https://www.booking.com/hotel/cz/legie.zh-tw.html"
      },
      {
        "label": "Google 地圖導航",
        "url": "https://www.google.com/maps/search/?api=1&query=Hotel+Legie+Sokolska+33+Prague"
      }
    ]
  },
  "C1": {
    "name": "Pension Faber（已訂 ✅）",
    "photo": "./images/hotels/pension_faber.jpg",
    "url": "https://www.booking.com/hotel/cz/pension-faber.html",
    "dates": "5/8 → 5/9，1 晚",
    "address": "Latrán 38, 381 01 Český Krumlov",
    "price": "房價 €82.25（NT$2,879）＋現場稅 100 CZK（約 €4）→ 全包約 €86.3（約 NT$3,019｜評價 9.2★）",
    "info": "已訂。Latrán 38，無常駐櫃檯，自助鑰匙盒取匙。5/7 分開確認 5/8 12:40–13:00 能否寄箱、密碼及最早入房時間。未確認寄物先查 Port 1560（Pivovarská 27）。公開退房時間有 10:00／11:00 兩種說法，先核對訂單。5/9 09:40 退房，10:00 前依訂單還匙，10:25 拖箱往 AN 留 25 分。",
    "city": "庫倫洛夫",
    "station": "Český Krumlov 火車站",
    "walk": "抵達拖箱步行留 40–50 分，隔日至 AN 客運站留 25 分",
    "origin": "Český Krumlov railway station",
    "destination": "Pension Faber, Latrán 38, Český Krumlov",
    "bookingTip": "已確認訂房（€82.25 ≈ NT$2,879，現場另付城市稅 50 CZK／人）！自助取匙不代表能提前放行李。存好入住指示與還匙方式，若有約寄箱，抵站前 30–60 分再聯絡。電話 +420 608 973 700，WhatsApp +420 777 096 936。老宅無電梯，另備一袋輕裝。",
    "bookingLinks": [
      {
        "label": "民宿官網與自助取匙方式",
        "url": "https://www.pensionfaber.cz/en/"
      },
      {
        "label": "Booking 民宿頁面",
        "url": "https://www.booking.com/hotel/cz/pension-faber.html"
      },
      {
        "label": "Google 地圖導航",
        "url": "https://www.google.com/maps/search/?api=1&query=Pension+Faber+Latran+38+Cesky+Krumlov"
      }
    ]
  },
  "S1": {
    "name": "Hotel Modus（已訂 ✅）",
    "photo": "./images/hotels/hotel_modus.jpg",
    "url": "https://www.booking.com/hotel/at/modus.zh-tw.html?checkin=2027-05-09&checkout=2027-05-13&group_adults=2&no_rooms=1",
    "dates": "5/9 → 5/13，4 晚",
    "address": "Paracelsusstraße 12a, 5020 Salzburg",
    "price": "房價 €424.45（NT$14,200）＋現場稅 €37.20（含免費交通卡）→ 全包 €461.65（約 NT$15,502｜均 NT$3,876／晚）",
    "info": "公開資料列 10:00 退房，依訂單確認 5/13 07:30 早退還匙。無櫃檯、無電梯，先索取門碼、寄物箱說明與電子交通卡。米拉貝爾花園步行約 9 分。",
    "city": "薩爾茲堡",
    "station": "Salzburg Hbf",
    "walk": "步行約 10 分",
    "origin": "Salzburg Hauptbahnhof",
    "destination": "Hotel Modus Salzburg",
    "bookingTip": "務必選 Comfort Double Room 1st floor（台灣 2 樓，避開 Souterrain 半地下室）並確認入住日為 2027/5/9–5/13！出發前留意自助入住密碼信件。",
    "bookingLinks": [
      {
        "label": "Booking 5/9–5/13 訂房頁",
        "url": "https://www.booking.com/hotel/at/modus.zh-tw.html?checkin=2027-05-09&checkout=2027-05-13&group_adults=2&no_rooms=1"
      },
      {
        "label": "Google Hotels 比價",
        "url": "https://www.google.com/travel/hotels?q=Hotel+Modus+Salzburg&checkin=2027-05-09&checkout=2027-05-13&adults=2&hl=zh-TW&gl=TW"
      },
      {
        "label": "Google 地圖導航",
        "url": "https://www.google.com/maps/search/?api=1&query=Hotel+Modus+Paracelsusstrasse+12a+Salzburg"
      }
    ],
    "backup": {
      "name": "Hotel Adlerhof（車站步行 4 分免公車備案）",
      "price": "約 NT$3,200–4,000／晚 · 4 晚約 NT$14,400（評價 8.6★）",
      "info": "近車站的替代住宿，另查價格與空房。",
      "url": "https://www.gosalzburg.com/"
    }
  },
  "V2": {
    "name": "B&B Hotel Wien-Hbf（已訂 ✅）",
    "photo": "./images/hotels/bb_vienna.jpg",
    "url": hotWater.V2.url,
    "dates": "5/13 → 5/15，2 晚",
    "address": "Bloch-Bauer-Promenade 5, 1100 Wien",
    "price": "房價 €202.97（NT$7,104）＋現場 3.2% 稅約 €6.50 → 全包約 €209.5（約 NT$7,332｜均 NT$3,666／晚・免費取消）",
    "info": "已訂。早到先帶箱休息，若需寄物先問櫃檯，備用 Wien Hbf 地下層 Schließfächer。5/15 07:10 退房、07:30 離店，搭 08:23 REX7。",
    "city": "維也納",
    "station": "Wien Hbf",
    "walk": "輕裝到中央車站約 10 分，找地下電車站約 10 分。拖箱到站留 20 分，找火車月台另留 15 分",
    "origin": "Wien Hauptbahnhof",
    "destination": "B&B Hotel Wien-Hbf",
    "bookingTip": "最便宜秘訣：直接沿用 B&B 官網 B&me 會員帳號直訂，同步比對 Google Hotels 與 Booking！",
    "bookingLinks": [
      {
        "label": "B&B 官網直訂（可能需驗證）",
        "url": "https://www.hotel-bb.com/en/hotel/wien-hbf"
      },
      {
        "label": "Google Hotels 比價",
        "url": "https://www.google.com/travel/hotels?q=B%26B+Hotel+Wien-Hbf&checkin=2027-05-13&checkout=2027-05-15&adults=2&hl=zh-TW&gl=TW"
      },
      {
        "label": "Booking 查房",
        "url": "https://www.booking.com/searchresults.zh-tw.html?ss=B%26B+Hotel+Wien-Hbf&checkin=2027-05-13&checkout=2027-05-15&group_adults=2&no_rooms=1"
      }
    ]
  }
};

for (const [id, water] of Object.entries(hotWater)) STAYS[id].info += water.note;

export const MEAL_CITIES = {
  "V": "維也納",
  "B": "布達佩斯",
  "S": "薩爾茲堡",
  "K": "國王湖",
  "H": "哈修塔特",
  "C": "庫倫洛夫",
  "P": "布拉格"
};

export const MEALS = {
  "V-R1": {
    "name": "Trzesniewski（維也納百年一口三明治）",
    "dishPhoto": "./images/food/trzesniewski.jpg",
    "venuePhoto": "./images/venues/trzesniewski.jpg",
    "url": "https://www.trzesniewski.at/filialen/dorotheergasse",
    "when": "4/26 11:40 · 約 NT$250–400",
    "info": "Dorotheergasse 1 店週一 08:30–19:30。11:40 到店，排隊、點餐與結帳共留 20 分，外帶用餐 20 分。12:20 沿 Graben 步行至教堂。",
    "dishes": [
      {
        "name": "Speck mit Ei（培根蛋沙拉）",
        "note": "鎮店人氣 No.1 鹹香滑順｜約 €1.8／片"
      },
      {
        "name": "Matjes（醃鯡魚洋蔥抹醬）",
        "note": "在地老饕最愛微酸開胃｜約 €1.8／片"
      },
      {
        "name": "Pfefferoni / 嫩雞肝抹醬",
        "note": "微辣甜椒起司或綿密雞肝｜約 €1.8／片"
      }
    ],
    "orderTip": "雙人挑 6–8 片分食最剛好，搭無酒精氣泡蘋果汁 Apfelsaft gespritzt 或 125ml 迷你生啤 Pfiff。"
  },
  "V-R2": {
    "name": "Reinthaler's Beisl（4.6★ 維也納經典炸排小館）",
    "dishPhoto": "./images/food/schnitzel.jpg",
    "venuePhoto": "./images/venues/reinthalers.jpg",
    "url": "https://www.reinthalersbeisl.com/kontakt",
    "when": "4/27 17:00 · 約 NT$550–750",
    "info": "Dorotheergasse 2–4 每天 11–23，熱食到 22:30。" + dinnerContact + "18:55 離店，步行去金色大廳。",
    "dishes": [
      {
        "name": "Wiener Schnitzel（經典薄脆維也納炸排）",
        "note": "外皮金黃酥鬆不油膩、可選小牛或豬肉｜約 €16–24"
      },
      {
        "name": "Erdäpfelsalat（維也納手工微酸洋芋沙拉）",
        "note": "酸香平衡最獲在地老饕稱讚｜約 €4.5"
      },
      {
        "name": "Gulaschsuppe / 奧地利傳統燉牛肉",
        "note": "老酒館慢燉家常招牌｜約 €6–17"
      }
    ],
    "orderTip": "營業、點餐與付款方式依當天店家公告。"
  },
  "V-R3": {
    "name": "Salm Bräu（下美景宮旁修道院啤酒館）",
    "dishPhoto": "./images/food/spareribs.jpg",
    "venuePhoto": "./images/venues/salm_braeu.jpg",
    "url": "https://salmbraeu.com/restaurant/",
    "when": "4/28 11:45 · 約 NT$550–750",
    "info": "每天 11–23:30，廚房到 22:30。從下美景宮出來吃，預留至 13:25 結帳離席。",
    "dishes": [
      {
        "name": "Spareribs（招牌炭烤豬肋排）",
        "note": "附烤馬鈴薯與蒜味白醬、香嫩多汁｜約 €22"
      },
      {
        "name": "Stelze（奧地利脆皮烤豬腳）",
        "note": "外皮酥脆份量十足、適合雙人分食｜約 €24"
      },
      {
        "name": "Tafelspitz（皇帝清燉牛肉）",
        "note": "維也納宮廷名菜附蘋果辣根醬｜約 €23"
      }
    ],
    "orderTip": "必搭自家釀造修道院生啤 Salm Bräu Helles，不喝酒推薦奧地利國民草本汽水 Almdudler！"
  },
  "V-R4": {
    "name": "Leberkas-Pepi（維也納車站熱肉餅堡）",
    "dishPhoto": "./images/food/leberkaese.jpg",
    "venuePhoto": "./images/venues/leberkas_pepi.jpg",
    "url": "https://www.leberkaspepi.at/standorte.php",
    "when": "備選・不排入主線 · 約 NT$150–300",
    "info": "Wien Hbf 店每天 09–22，不要套用林茲或歌劇院店。主線吃自備餐。",
    "dishes": [
      {
        "name": "Käse-Chili Leberkäse（起司辣味熱肉餅堡）",
        "note": "融化起司配微辣香氣、人氣必點｜約 €4.5"
      },
      {
        "name": "Klassik Leberkäse（經典原味厚切肉餅堡）",
        "note": "外脆圓麵包夾厚切多汁熱肉餅｜約 €3.8"
      },
      {
        "name": "Pikant / 洋蔥起司肉餅堡",
        "note": "香料胡椒風味更濃郁｜約 €4.2"
      }
    ],
    "orderTip": "跟店員說加甜芥末醬（süßer Senf）或微辣芥末（scharfer Senf）最道地，熱騰騰拿著吃最香！"
  },
  "B-R1": {
    "name": "Belvárosi Disznótoros（Király 肉舖食堂）",
    "dishPhoto": "./images/food/disznotoros.jpg",
    "venuePhoto": "./images/venues/belvarosi.jpg",
    "url": "https://belvarosidisznotoros.hu/kapcsolat/",
    "when": "備選・未排入主線 · 約 NT$300–450",
    "info": "Király 店週四 11–21，Károlyi 店平日至 18。名字相似，市場晚了選前者。",
    "dishes": [
      {
        "name": "Sült kolbász（匈牙利紅椒烤香腸）",
        "note": "外脆噴汁、紅椒香氣迷人｜約 NT$150"
      },
      {
        "name": "Ropogós csülök（脆皮烤豬腳）",
        "note": "秤重現切外酥內嫩超划算｜約 NT$220"
      },
      {
        "name": "Kacsacomb（油封金黃烤鴨腿）",
        "note": "搭紫甘藍菜經典不油膩｜約 NT$240"
      }
    ],
    "orderTip": "直接指著熱食櫥窗挑肉，必夾一份匈牙利酸黃瓜（Savanyúság）配芥末醬超級解膩！"
  },
  "B-R2": {
    "name": "Gettó Gulyás（4.6★ 猶太區正統燉肉名館）",
    "dishPhoto": "./images/food/gulyas.jpg",
    "venuePhoto": "./images/venues/getto_gulyas.jpg",
    "url": "https://gettogulyas.hu/kapcsolat/",
    "when": "4/30 18:15 · 約 NT$450–650",
    "info": "Wesselényi 18 每天 12–23。歌劇院只看外觀，沿路休息，18:15 訂位待確認。",
    "dishes": [
      {
        "name": "Gulyásleves（正統匈牙利紅椒牛肉湯）",
        "note": "香料層次飽滿、肉塊軟嫩絕非稀湯｜約 €8"
      },
      {
        "name": "Borjúpaprikás（小牛紅椒奶油燉肉配麵疙瘩）",
        "note": "全場最高人氣招牌，醬汁濃香｜約 €13"
      },
      {
        "name": "Velős csont（爐烤牛骨髓配烤酸種麵包）",
        "note": "老饕必點銷魂前菜、入口即化｜約 €9"
      }
    ],
    "orderTip": "營業、點餐與付款方式依當天店家公告。"
  },
  "B-R3": {
    "name": "Kisharang Étkezde（聖殿旁阿嬤小廚房）",
    "dishPhoto": "./images/food/kisharang.jpg",
    "venuePhoto": "./images/venues/kisharang.jpg",
    "url": "https://kisharang.hu/kapcsolat/",
    "when": "備選・未排入主線 · 約 NT$300–450",
    "info": "每天 11:30–22，桌數少且不收訂位。Hungarikum 未訂到就先看現場座位，客滿改吃備餐。",
    "dishes": [
      {
        "name": "Marhapörkölt galuskával（紅椒慢燉牛肉配麵疙瘩）",
        "note": "牛肉燉到入口即化、口碑招牌｜約 NT$240"
      },
      {
        "name": "Rántott sajt（酥炸起司排配塔塔醬）",
        "note": "外脆內牽絲、不吃肉也超愛｜約 NT$200"
      },
      {
        "name": "Hideg meggyleves（冰鎮酸櫻桃果湯）",
        "note": "匈牙利特色清爽開胃甜湯｜約 NT$120"
      }
    ],
    "orderTip": "營業、點餐與付款方式依當天店家公告。"
  },
  "S-R1": {
    "name": "Augustiner Bräustübl Mülln（修道院啤酒大廳）",
    "dishPhoto": "./images/food/augustiner.jpg",
    "venuePhoto": "./images/venues/augustiner_hall.jpg",
    "url": "https://www.augustinerbier.at/oeffnungszeiten.html",
    "when": "5/9 18:45 · 單攤預算 €13（約 NT$455）",
    "info": "週日通常 14:30–23，5/9 熟食攤營業待確認。只收現金。18:00 已安頓才去，18:45 用餐，20:25 離席。未安頓改吃已在車站買好的外帶，留 20 分。",
    "dishes": [
      {
        "name": "Schweinshaxe（脆皮烤豬腳／烤豬肉）",
        "note": "美食走廊現切外酥內嫩｜約 €12–15"
      },
      {
        "name": "Grillhendl（半隻香料現烤嫩雞）",
        "note": "皮香多汁配酸菜超涮嘴｜約 €9.5"
      },
      {
        "name": "Brezel & Obatzda（蝴蝶餅配起司抹醬）",
        "note": "巴伐利亞經典下酒輕食｜約 €5"
      }
    ],
    "orderTip": "預算內優先單點半雞，飲料另計。想喝啤酒可自己拿陶杯沖冷水再去木桶櫃檯買 0.5L 修道院生啤（不喝酒可買蘋果氣泡飲），再逛美食街買熟食端去花園！"
  },
  "S-R2": {
    "name": "Balkan Grill Walter（4.9★ 百年 Bosna 烤腸）",
    "dishPhoto": "./images/food/bosna.jpg",
    "venuePhoto": "./images/salzburg.webp",
    "url": "https://www.gay.salzburg.info/de/kulinarik-shopping/traditionsbetriebe/balkan-grill",
    "when": "其他日期備選 · 約 NT$250–350",
    "info": "觀光局列每天 11–18:30。湖區日帶自備餐，不繞行。",
    "dishes": [
      {
        "name": "Original Bosna Nr. 1（招牌 1 號咖哩烤腸堡）",
        "note": "雙細香腸＋洋蔥＋荷蘭芹＋秘製咖哩粉｜約 €4.8"
      },
      {
        "name": "Bosna Nr. 2（2 號芥末洋蔥版）",
        "note": "香氣更濃郁微嗆開胃｜約 €4.8"
      },
      {
        "name": "Bosna Nr. 3（3 號番茄香料溫和版）",
        "note": "不愛辛辣洋蔥者的首選｜約 €4.8"
      }
    ],
    "orderTip": "直接點「Original Nummer Eins（1 號）」最經典！現烤脆白麵包趁熱吃超級香。"
  },
  "K-R1": {
    "name": "Fischerei St. Bartholomä（國王湖煙燻湖魚）",
    "dishPhoto": "./images/food/koenigssee_fish.jpg",
    "venuePhoto": "./images/venues/koenigssee_hut.jpg",
    "url": "https://www.koenigssee.de/gastro/fischer-vom-koenigssee",
    "when": "自由加選，5/10 不排入行程",
    "info": "僅供另日參考。鹽礦日自備簡餐，10:35 排回船。",
    "dishes": [
      {
        "name": "Geräucherter Saibling（現燻國王湖紅點鮭）",
        "note": "國王湖特產、肉質細嫩完全無土味｜約 €14"
      },
      {
        "name": "Geräucherte Forelle（現燻阿爾卑斯鱒魚）",
        "note": "附黑麥麵包與奶油、鮮甜彈牙｜約 €12.5"
      },
      {
        "name": "Fischsemmel（煙燻魚片圓麵包堡）",
        "note": "輕食快吃首選、配湖景剛剛好｜約 €6.5"
      }
    ],
    "orderTip": "櫃檯點完直接端到湖邊木桌配紅蔥頭教堂美景！推薦搭無酒精德國小麥啤或蘋果氣泡汁。"
  },
  "H-R1": {
    "name": "Seewirt Zauner（Hallstatt）",
    "dishPhoto": "./images/food/hallstatt_trout.jpg",
    "venuePhoto": "./images/venues/zauner_hallstatt.jpg",
    "url": "https://dachstein.salzkammergut.at/oesterreich-gastronomie/detail/102841/seewirt-zauner.html",
    "when": "僅供另日參考 · 約 NT$750–1,050",
    "info": "主線自備午餐。若另日內用請先確認營業、訂位及回船。",
    "dishes": [
      {
        "name": "Hallstätter Reinanke（香煎在地湖白魚）",
        "note": "哈修塔特湖特產、肉質細嫩鮮甜｜約 €24"
      },
      {
        "name": "Gebratene Forelle（香草奶油烤湖鱒魚）",
        "note": "魚皮香酥配奶油馬鈴薯｜約 €23"
      },
      {
        "name": "Kaspressknödelsuppe（阿爾卑斯起司煎丸子湯）",
        "note": "山區經典暖胃前湯｜約 €7.5"
      }
    ],
    "orderTip": "Zum Bader 僅作週二備選，若換到週三就吃自備簡餐。"
  },
  "C-R1": {
    "name": "Restaurace Depo（舊釀酒廠寬敞餐館）",
    "dishPhoto": "./images/food/krumlov_depo.jpg",
    "venuePhoto": "./images/venues/krumlov_depo.jpg",
    "url": "https://www.depokrumlov.cz/kontakty",
    "when": "5/8 17:45 · 約 NT$630–910",
    "info": "Latrán 74 一般週六 11–23。5/8 假日營業與 17:45 訂位待確認，可先致電 +420 739 408 109。",
    "dishes": [
      {
        "name": "Hovězí líčka（紅酒慢燉嫩牛頰）",
        "note": "配綿密馬鈴薯泥、招牌口碑菜｜約 NT$360"
      },
      {
        "name": "Pečené vepřové koleno（波希米亞脆皮烤豬腳）",
        "note": "附芥末與辣根醬、雙人分食超飽｜約 NT$420"
      },
      {
        "name": "Česnečka（捷克傳統大蒜起司熱湯）",
        "note": "加酥脆麵包丁、夜晚最暖胃｜約 NT$100"
      }
    ],
    "orderTip": "必搭新鮮槽裝皮爾森生啤（Tanková Plzeň）或不喝酒試捷克國民草本可樂 Kofola！"
  },
  "P-R1": {
    "name": "Lokál Dlouhááá（4.6★ 現煮正統捷克餐酒館）",
    "dishPhoto": "./images/food/svickova.jpg",
    "venuePhoto": "./images/venues/lokal_dlouha.jpg",
    "url": "https://lokal-dlouha.ambi.cz/",
    "when": "布拉格另日備選 · 約 NT$530–730",
    "info": "5/3 房內泡麵，另日有空再訂 Dlouhá 店。",
    "dishes": [
      {
        "name": "Svíčková na smetaně（現煮捷克奶油燉牛肉）",
        "note": "根莖蔬菜甜味細緻不膩口、招牌必吃｜約 NT$360"
      },
      {
        "name": "Smažený sýr（現炸牽絲起司排配自製塔塔醬）",
        "note": "外殼薄脆不油膩、神級捷克國民菜｜約 NT$290"
      },
      {
        "name": "Hovězí guláš（洋蔥慢燉嫩牛肉）",
        "note": "熱騰騰現盛配手工鬆軟麵團｜約 NT$330"
      }
    ],
    "orderTip": "官網可直接線上訂位。從老城回 Hotel Legie 可在 Náměstí Republiky 搭 B 至 Florenc 轉 C。"
  },
  "P-R2": {
    "name": "Kantýna（布拉格傳奇肉舖大食堂）",
    "dishPhoto": "./images/food/kantyna.jpg",
    "venuePhoto": "./images/venues/kantyna_hall.jpg",
    "url": "https://www.kantyna.ambi.cz/kantyna",
    "when": "5/4 17:00 · 約 NT$560–840",
    "info": "週二 11:30 起，點餐到 22。17:00 目標，排隊、取餐與付款另留 35 分。",
    "dishes": [
      {
        "name": "Pečený bůček / Krkovice（炭烤嫩豬五花／梅花排）",
        "note": "肉舖現烤現切多汁焦香｜約 NT$320"
      },
      {
        "name": "Grilovaný hovězí steak（熟成捷克現煎牛排）",
        "note": "玻璃櫃挑部位秤重現煎、肉香四溢｜約 NT$450"
      },
      {
        "name": "Hovězí tatarák（招牌生牛肉塔塔配大蒜吐司）",
        "note": "布拉格名菜（不敢吃生肉可改點牛肉清湯 Vývar）｜約 NT$340"
      }
    ],
    "orderTip": "營業、點餐與付款方式依當天店家公告。"
  },
  "P-R3": {
    "name": "Kuchyň（城堡露台景觀餐廳）",
    "dishPhoto": "./images/food/kuchyn_prague.jpg",
    "venuePhoto": "./images/days/day16_prague_castle.jpg",
    "url": "https://kuchyn.ambi.cz/en/reservation",
    "when": "5/5 12:30 · 每人 650 CZK（NT$910）",
    "info": "一般 11:30–23。先訂 12:30，露台視天氣及現場安排，室內也接受才訂。",
    "dishes": [
      {
        "name": "蒔蘿醬水波蛋與烤馬鈴薯",
        "priced": true,
        "note": "368 CZK（NT$515） 或 498 CZK（NT$697）"
      },
      {
        "name": "紅酒牛排搭薯泥",
        "priced": true,
        "note": "498 CZK（NT$697）"
      },
      {
        "name": "奶油根莖醬牛肉配麵包丸子",
        "priced": true,
        "note": "498 CZK（NT$697）"
      },
      {
        "name": "巧克力蛋糕",
        "priced": true,
        "note": "248 CZK（NT$347）"
      }
    ],
    "orderTip": "建議提前 3–4 週，室內也可。"
  },
  "P-R4": {
    "name": "Alma Prague（午間菜單）",
    "dishPhoto": "./images/food/alma_bib.jpg",
    "venuePhoto": "./images/venues/alma_prague.jpg",
    "url": "https://www.almaprague.cz/en/reservation",
    "when": "5/6 12:30 · 每人 550 CZK（NT$770）",
    "info": "平日午餐 11:30–15，最後入座 14:15。訂 12:30，預計 14:10 離席。14:15 還在店內或廣場施工繞路就跳過博物館外觀。",
    "dishes": [
      {
        "name": "烤葡萄酒香腸佐薯泥",
        "priced": true,
        "note": "415 CZK（NT$581）"
      },
      {
        "name": "烤菇大麥佐煙燻芹菜根",
        "priced": true,
        "note": "315 CZK（NT$441）"
      },
      {
        "name": "煎布拉格火腿前菜",
        "priced": true,
        "note": "195 CZK（NT$273）"
      },
      {
        "name": "魚湯",
        "priced": true,
        "note": "155 CZK（NT$217）"
      },
      {
        "name": "法式吐司佐冰淇淋",
        "priced": true,
        "note": "185 CZK（NT$259）"
      }
    ],
    "orderTip": "營業、點餐與付款方式依當天店家公告。"
  }
};

export const HOURLY = {
  "2027-04-25": [
    {
      "time": "16:30",
      "title": "出門前晚餐",
      "detail": "16:30 可先備好晚餐，依住家到機場車程調整。出門早就先吃，若 19:15–19:45 到 T2 且要等人工交運，也可抵達後找好櫃檯再吃，不排餐廳。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "出門前檢查（依住址提前）",
      "detail": "依住家交通倒推，另留 30 分候車、轉乘及進航廈。若從 A1 搭直達車到 A13，車程抓 40 分，目標 19:45 抵 T2 可約 18:35 到 A1 候車。4/22 再查去程，住家段與當日機捷班次待確認。台北出發若機捷中斷，提前改到台北轉運站搭 1819，另留塞車時間。",
      "meals": []
    },
    {
      "time": "19:45",
      "title": "桃園機場 T2 抵達目標",
      "detail": `已線上報到且接駁穩定才採 19:45。若需人工協助或交通難預估，改抓 19:15。${tpeDesk}已取得登機證可依現場指示到 16、17 櫃自助託運。`,
      "meals": []
    },
    {
      "time": "20:35",
      "title": "自助託運後安檢出境｜人工另計",
      "detail": "20:35 是自助託運順利的預估進度。需人工交運就先確認排隊位置，略過購物。辦妥託運就直接過安檢、出境找登機門。",
      "meals": []
    },
    {
      "time": "21:05",
      "backupFor": "20:35",
      "title": "人工行李託運｜已交運可略過",
      "detail": "已報到且仍需交運才到 18–20 號櫃檯區，依螢幕及地勤指引辦理。22:35 前完成，交運後立即前往安檢、出境。",
      "meals": []
    },
    {
      "time": "22:00",
      "title": "抵達登機門",
      "detail": "22:00 為自助託運順利的目標。人工交運後直接前往，按登機證時間就位。",
      "meals": []
    },
    {
      "time": BR65.depart,
      "title": "長榮 BR65 桃園 T2 起飛｜原表定，待複核",
      "detail": `${BR65.line}（當地時間）。直飛 ${BR65.duration}。出門前核對電子機票與改班通知，登機門看機場螢幕。`,
      "cost": "來回機票 NT$33,153／人（已購）",
      "meals": []
    }
  ],
  "2027-04-26": [
    {
      "time": BR65.arrive,
      "title": "BR65 抵達維也納 T3｜原表定，待複核",
      "detail": "4/26 查維也納抵達看板，預留入境、採指紋與領行李時間。領箱後先買票。09:36 前到月台搭 09:46。",
      "meals": []
    },
    {
      "time": "09:46",
      "title": "REX7 直達 Wien Hbf｜首選",
      "detail": "10:06 到，機場段另購。市區鐵路施工期間優先直達中央站，別沿用往 Wien Mitte 的舊路線。 抵站即找地下層寄物櫃，含拖箱找櫃及操作預留 25–35 分。",
      "note": "早到可搭 IC548 09:34–09:48，備 RJ752 10:02–10:17，再晚改 REX7 10:16–10:36。VAB1 10:00–10:25 另付費。",
      "meals": []
    },
    {
      "time": "10:36",
      "deadline": "10:56",
      "placeId": "wien-hbf",
      "title": "Wien Hbf 地下層寄物｜完成目標",
      "detail": "Wien Hbf（Am Hauptbahnhof 1）地面大廳循 Gleis 1/2 方向往下一層 UG，找行李箱圖示 Schließfächer，不要下到月台。大箱走電梯，找不到就問 ÖBB Info。10:06 到站就辦，約 10:36 寄妥。提早到市區可先沿 Graben 散步。Tamburi 螢幕選 Gepäck，按時長和尺寸選櫃，感應付款。XL 71×41×62、XXL 89×41×62 公分，含輪量尺寸。拍下櫃區與編號、存好取件碼。住宿無現場寄物。滿櫃先查 Radical Storage 附近據點，確認容量、地址及取件時間再走。 寄物後循 U1 標誌往 Leopoldau 方向，Wien Hbf → Stephansplatz，首選 11:12–11:17。往 Graben 出站，沿街走到 Dorotheergasse 1，留 15 分出站找店。",
      "note": "10:56 前寄妥仍可照原定時間搭車。備班 11:16–11:21、11:19–11:25。",
      "meals": []
    },
    {
      "time": "11:40",
      "title": "Trzesniewski",
      "placeId": "meal-v1",
      "detail": "先到 Dorotheergasse 1 分店買一口三明治，12:20 吃完。排隊久就縮短教堂外拍，保留用餐時間。",
      "meals": ["V-R1"]
    },
    {
      "time": "12:20",
      "title": "步行往聖史蒂芬大教堂",
      "detail": "從 Dorotheergasse 走回 Graben，沿街往 Stephansplatz，留 15 分步行與找拍攝位置。",
      "meals": []
    },
    {
      "time": "12:35",
      "placeId": "stephansdom",
      "title": "聖史蒂芬大教堂外觀",
      "detail": "12:35–13:00 拍正面、彩瓦尖塔和側巷，接著休息、找入口。",
      "note": "晚到就縮短外拍，13:05 前到入口，13:15 購票。",
      "meals": []
    },
    {
      "time": "13:15",
      "placeId": "dom-inside",
      "title": "聖史蒂芬大教堂購票與入內",
      "detail": "週一午後一般 13:00–16:30 開放，禮拜及活動依現場公告。共 70 分，購票留 10 分，成人 €8，兩人 €16。13:25–14:25 參觀中殿與側廊開放區，留足 60 分，不登塔。",
      "note": "若排隊多花 10 分，14:35 再逛精品街，後續順延。",
      "meals": []
    },
    {
      "time": "14:25",
      "title": "Graben、Kohlmarkt 精品街",
      "placeId": "kohl",
      "detail": "14:25–15:45 共 80 分。由教堂沿 Graben 經黑死病紀念柱，轉 Kohlmarkt 往米歇爾廣場。沿街步行拍照留 20 分，挑 1–2 間店逛 60 分，含結帳。最後 15 分不再排新店。",
      "meals": []
    },
    {
      "time": "15:45",
      "title": "霍夫堡外圍",
      "placeId": "hofburg",
      "detail": "米歇爾廣場進入庭院，沿途看瑞士門，再到英雄廣場，保留 35 分，不入館。16:20 動身回站。",
      "note": "前面晚 10 分可順延到 16:30。",
      "meals": []
    },
    {
      "time": "16:20",
      "title": "離開霍夫堡取行李",
      "placeId": "wien-back",
      "detail": "從英雄廣場步行至 Herrengasse，留 13 分找月台。搭 U3 往 Simmering，於 Stephansplatz 轉 U1 往 Oberlaa 到 Wien Hbf。4/26 查得 16:35–16:45。下車留 7 分出站找寄物櫃與商店。",
      "note": "備班 16:38–16:48。16:30 才動身可搭 16:46–16:57。",
      "meals": []
    },
    {
      "time": "16:55",
      "placeId": "pronto",
      "title": "中央車站分工取箱與採買",
      "detail": "一人循 Gleis 1/2 標誌到地下層 UG 原櫃，用 QR 或取件碼取箱、清點，留 15 分。另一人到地面層 EG134 的 INTERSPAR-pronto，選購和結帳留 20 分。買今晚配菜、水、明早早餐、坡頂備餐及 4/29 車餐，選效期足夠的常溫食品。17:15 在超市門口會合，留 5 分整理。若無法分工，先一起取箱，只買今晚和明早必需品，車餐改 4/28 晚上補買。",
      "meals": []
    },
    {
      "time": "17:20",
      "title": "拖行李步行至 smartments",
      "detail": "從超市門口一起出發，拖箱步行約 13 分至 Gertrude-Fröhlich-Sandner-Straße 15。採買已完成，入住後不用再走回車站。",
      "meals": []
    },
    {
      "time": "17:33",
      "placeId": "stay-v1",
      "title": "smartments 自助入住｜時間彈性",
      "detail": "15:00 起可入住，預先存好門碼和入住指引。進房放行李及確認熱水設備估 7 分，目標 17:40 安頓。18:00 準備晚餐，沒有熱水就吃備餐。",
      "note": "晚到可至 17:50。",
      "meals": []
    },
    {
      "time": "18:00",
      "title": "房內泡麵晚餐",
      "detail": "吃完早休。",
      "note": "晚到順延。",
      "meals": []
    },
    {
      "time": "19:45",
      "title": "調整時差",
      "detail": "備好明早車票，不再外出。",
      "meals": []
    }
  ],
  "2027-04-27": [
    {
      "time": "08:30",
      "title": "前往美泉宮",
      "detail": "08:30 離店，Wien Hbf 搭 08:49 U1 往 Leopoldau，08:53 在 Karlsplatz 下車，轉 08:58 U4 往 Hütteldorf，09:08 到 Schönbrunn。離店至上車留 19 分。轉乘含步行約 3 分，不趕車。下車走到正門估 16 分。",
      "note": "備班 08:55–09:11、08:58–09:14。錯過就搭下一班 U4。",
      "meals": []
    },
    {
      "time": "09:24",
      "title": "美泉宮正門與入口確認",
      "detail": "只帶小型隨身包，按免寄物規劃，現場規定優先。留 5 分核對票面與入口，約 09:29 就位。順利可拍正面與廣場。",
      "note": "晚到或臨時需寄物就先取消外拍。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "美泉宮短版 State Apartments｜時段待確認",
      "detail": "成人預估 €30，參觀約 40 分，另留 10 分出場。未取得合適時段就只逛一般花園。 典禮廳修復期間仍可通行，當日展陳待確認。晚場依到街時間縮短購物。",
      "meals": []
    },
    {
      "time": "10:50",
      "title": "巴洛克花園",
      "detail": "沿花壇中軸往海神噴泉走 15 分，途中回望宮殿。 僅走中軸，不含迷宮與動物園。",
      "meals": []
    },
    {
      "time": "11:05",
      "title": "海神噴泉與緩坡",
      "detail": "沿曲折步道慢走上山約 30 分。下雨、路滑或體力不足就取消上坡與咖啡廳，改吃自備簡餐。",
      "note": "若沿途多拍照，先縮短拍照，保留 12:00 午餐。",
      "meals": []
    },
    {
      "time": "11:35",
      "title": "凱旋門坡頂 Gloriette",
      "detail": "留 25 分拍皇宮全景及走到中央咖啡廳。不含另售票的屋頂觀景台。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "Café Gloriette 輕食",
      "detail": "坡頂拍完再吃，每人預留 €23。店家僅接受 Sisi Buffet 訂位，午餐現場排隊。候位滿 20 分改吃自備三明治，不等窗位。",
      "meals": [
        "mich-v-gloriette"
      ]
    },
    {
      "time": "13:45",
      "title": "原路下坡",
      "detail": "步行約 30 分回宮殿，沿途不用趕路。",
      "note": "濕滑多留 10 分，依到街時間調整購物。",
      "meals": []
    },
    {
      "time": "14:15",
      "title": "往 Schönbrunn 地鐵站",
      "detail": "從宮殿經正門走到 U4，抓 20 分含找月台。",
      "meals": []
    },
    {
      "time": "14:35",
      "title": "美泉宮 U4 轉 U6 至西站",
      "placeId": "schonbrunn-u4",
      "detail": westbahnhof + "留 12 分出站，15:05 開始逛 Mariahilfer Straße。",
      "note": "查整段可能顯示 14:39 的 U6，只有 1 分轉車，不必追。若搭 14:39 的 U4，14:42 到站，可轉 14:53 的 U6，仍可在 15:05 開始購物。",
      "meals": []
    },
    {
      "time": "15:05",
      "title": "Mariahilfer Straße 購物街｜目標 75 分",
      "placeId": "wien-west",
      "detail": "西站循 Mariahilfer Straße 指標，往市中心沿內側購物街經 Zieglergasse 逛到 Neubaugasse。15:05–16:20 逛 75 分，含街上步行，不含結帳。",
      "note": "晚到 15 分仍可逛 60 分，沿街單向走，不折返。16:20 收尾，遇長隊放棄結帳。",
      "meals": []
    },
    {
      "time": "16:20",
      "title": "結帳並走往 Neubaugasse",
      "placeId": "maria",
      "detail": "在 Mariahilfer Straße 70 附近收尾，預留 10 分結帳及走到地鐵入口。16:30 到入口。",
      "meals": []
    },
    {
      "time": "16:30",
      "title": "搭 U3 赴 Reinthaler’s Beisl",
      "placeId": "neubau-u3",
      "detail": "從 Neubaugasse 搭 U3 往 Simmering，Stephansplatz 下車，沿 Graben 往 Dorotheergasse 2–4。例 16:37–16:42。含候車及找店抓 30 分，17:00 到店。",
      "note": "備班 16:40–16:44。若搭 16:42–16:47，出站直接到店。",
      "meals": []
    },
    {
      "time": "17:00",
      "title": "Reinthaler’s Beisl",
      "detail": "Dorotheergasse 2–4。" + dinnerContact + "預留 115 分，含 60 分用餐。18:45 請店員結帳，18:55 離店。",
      "note": "若預計 17:20 仍無座位，改附近外帶，在場外吃完。18:55 出發，勿帶食物飲品入場。",
      "meals": ["V-R2"]
    },
    {
      "time": "18:55",
      "title": "步行前往金色大廳",
      "detail": "沿 Graben 往 Kärntner Straße，經國家歌劇院、穿過環城大道，沿 Kärntner Ring 往 Canovagasse，走到 Musikvereinsplatz 1。含找入口留 25 分。",
      "meals": []
    },
    {
      "time": "19:20",
      "placeId": "musikverein",
      "title": "金色大廳報到",
      "detail": "預留 40 分。出示有效電子票，確認 Großer Saal 入口與樓層，依規定寄衣、驗票，聽鈴入座。禁止攜帶食物及飲品。",
      "note": "只有訂單就預先確認換票方式。19:35 還在排隊請找服務人員，拍照留到散場。",
      "meals": []
    },
    {
      "time": "20:00",
      "placeId": "musikverein",
      "title": "Camerata Classica｜金色大廳",
      "detail": "海頓第 44 號交響曲、莫札特第 5 號小提琴協奏曲、貝多芬《命運》。約 22:00 散場。主辦方選位頁點選「Select your seats by yourself」。" + seatAdvice,
      "meals": []
    },
    {
      "time": "22:32",
      "title": "Karlsplatz 搭 U1 回中央站",
      "detail": "22:00 散場後取衣，步行至 Karlsplatz。搭 U1 往 Oberlaa，22:32–22:36 到 Wien Hbf，步行回房。",
      "note": "備班 22:40–22:43，不追 22:25。隔日 07:35 出門。",
      "meals": []
    }
  ],
  "2027-04-28": [
    {
      "time": "07:35",
      "title": "離店往 Wien Hbf",
      "placeId": "wien-hbf",
      "detail": "步行及找 U1 月台留 20 分。確認明日車餐是否需要補買。",
      "meals": []
    },
    {
      "time": "07:55",
      "title": "U1 轉 U4 往納許市場",
      "placeId": "ketten-u4",
      "detail": "U1 往 Leopoldau，在 Karlsplatz 轉 U4 往 Hütteldorf，Kettenbrückengasse 下車。例 07:55–08:04，出站往市場西端。",
      "note": "備班 07:57–08:07、08:00–08:10。",
      "meals": []
    },
    {
      "time": "08:15",
      "title": "納許市場 Naschmarkt",
      "placeId": "naschmarkt",
      "detail": "西端往東端 Karlsplatz 方向逛 35 分。早上部分攤位可能尚未開，不等開攤、不排隊。",
      "note": "08:35 才到就逛 25 分，最晚 09:00 離開。",
      "meals": []
    },
    {
      "time": "08:50",
      "title": "走往 Oper 電車站",
      "placeId": "oper-tram",
      "detail": "從市場東端經 Karlsplatz 步行約 15 分，找 Oper（Opernring Hauptfahrbahn）往 Absberggasse 的 D 路。",
      "meals": []
    },
    {
      "time": "09:18",
      "title": "D 路電車到 Schloss Belvedere",
      "placeId": "belvedere-tram",
      "detail": "09:18–09:25。下車步行至上美景宮倒影池留 10 分。早到就先拍照，10:00 開始逛花園。",
      "note": "備 09:25–09:33、09:33–09:40。",
      "meals": []
    },
    {
      "time": "10:00",
      "placeId": "upper-belvedere",
      "title": "上美景宮倒影池",
      "detail": "只逛花園，宮內展覽需另購票。 扣掉往下宮步行，花園約留 40–45 分。",
      "meals": []
    },
    {
      "time": "11:00",
      "placeId": "lower",
      "title": "下美景宮",
      "detail": "只看外觀。11:20 往 Salm Bräu，從園內走到出口再到餐廳留 10–15 分。",
      "meals": []
    },
    {
      "time": "11:45",
      "title": "Salm Bräu",
      "detail": "約 13:25 離店。步行經 Schwarzenbergplatz 至 Josefsplatz 的國家圖書館入口，含找路抓 30–35 分。歌劇院留到出館後再拍。",
      "meals": [
        "V-R3"
      ]
    },
    {
      "time": "14:00",
      "placeId": "library",
      "title": "奧地利國家圖書館 Prunksaal",
      "detail": "週三常態開放，臨時閉館另查。驗票及寄物留 15 分，14:15–15:15 參觀，取物出館抓 10 分。",
      "note": "午餐或排隊延誤先留 30 分看大廳、穹頂壁畫和地球儀。15:30 仍未入場才改拍外觀。",
      "meals": []
    },
    {
      "time": "15:25",
      "title": "圖書館出館｜STEFFL 買 Jellycat 備案",
      "detail": "主線直接走往歌劇院。準時出館才選去 Kärntner Straße 19，步行 15 分，15:40–16:00 選購含結帳，先問庫存。16:00 離店，16:10–16:30 歌劇院、16:35–16:50 Albertina 露台，17:00 餐車。地圖可勾選支線。",
      "note": "晚 10 分只逛 10 分，15:35 後才出館或排隊長就走主線。",
      "meals": []
    },
    {
      "time": "15:40",
      "placeId": "staatsoper",
      "title": "國家歌劇院外觀",
      "detail": "主線從 Josefsplatz 沿 Augustinerstraße 走往歌劇院，約 10–15 分。先看環城大道一側主立面及拱廊，留 20–25 分。",
      "note": "晚到只看一側，16:40 前往餐車。",
      "meals": []
    },
    {
      "time": "16:15",
      "title": "Albertina 入口露台｜選去",
      "detail": "從歌劇院走約 5–10 分，站在 Albertina 入口旁的戶外露台看歌劇院屋頂，預留 15–20 分，不入館。若管制或下雨，就在 Albertinaplatz 休息，主線 16:40 下樓找餐車。走 STEFFL 支線則 16:35–16:50 看露台。",
      "meals": [],
      "placeId": "albertina-view"
    },
    {
      "time": "17:00",
      "title": "Bitzinger Albertina",
      "detail": "認 Albertinaplatz 的香腸攤，約 17:50 吃完。吃完步行去卡爾教堂。",
      "note": "17:40 仍未點到就吃備餐。",
      "meals": [
        "EX-V1"
      ]
    },
    {
      "time": "18:10",
      "placeId": "karlskirche",
      "title": "卡爾教堂外觀",
      "detail": "從餐車經 Karlsplatz 步行 20 分，拍水池倒影與教堂圓頂至 18:35，再沿 Resselpark 散步，19:00 往 Karlsplatz 找 U2 月台。",
      "note": "用餐晚就縮短公園散步，保留教堂外拍。",
      "meals": []
    },
    {
      "time": "19:21",
      "title": "Karlsplatz 搭 U2 往市政廳",
      "detail": "搭 U2 往 Seestadt，19:21–19:26 到 Rathaus，往環城大道方向走，沿途看國會大廈外觀，再到 Rathausplatz。",
      "note": "備班 19:26–19:31。若下大雨，從 Karlsplatz 搭 U1 直接回 Wien Hbf。",
      "meals": []
    },
    {
      "time": "19:45",
      "placeId": "vienna-rathaus",
      "title": "市政廳廣場與環城大道夕景",
      "detail": "拍市政廳立面與晚霞，20:20 動身往 Rathaus 站，留 16 分找月台。亮燈時間依現場。",
      "note": "廣場若有活動，改從 Burgtheater 一側拍市政廳。",
      "meals": []
    },
    {
      "time": "20:36",
      "title": "Rathaus 搭 U2 轉 U1 回中央站",
      "detail": "U2 往 Karlsplatz，終點轉 U1 往 Oberlaa，20:36–20:47 到 Wien Hbf，步行回房。",
      "note": "備班 20:41–20:52、20:46–20:57。若缺 4/29 車上餐，在 Wien Hbf 地面層 EG134 的 INTERSPAR-pronto 補買常溫食品，含結帳留 20 分。",
      "meals": []
    }
  ],
  "2027-04-29": [
    {
      "time": "08:15",
      "title": "整理行李並退房",
      "detail": "08:30 離店。前晚打包，帶好 D2 或 D4 預買的常溫午餐。退房留 15 分，直接拖箱去車站。",
      "meals": []
    },
    {
      "time": "08:45",
      "placeId": "wien-hbf",
      "title": "抵達 Wien Hbf",
      "detail": "看電子看板找月台，核對兩人車廂和座號，準備車上點心。 找月台 15 分、找車廂 10 分，09:10 就位。",
      "meals": []
    },
    {
      "time": "09:40",
      "title": "RJX 1269 直達 Keleti",
      "detail": "到 Kelenföld 留在車上。",
      "note": "錯過先核票，備 RJX 1161 11:40–14:29 或 EC145 12:42–15:35。 改搭備班抵達後就略過市場。",
      "meals": []
    },
    {
      "time": "11:00",
      "title": "車上午餐 20 分",
      "detail": "吃預先買好的常溫午餐，留時間整理行李。",
      "meals": []
    },
    {
      "time": "12:29",
      "placeId": "budapest-keleti",
      "title": "Budapest-Keleti 下車",
      "detail": "大箱優先走到 Keleti pályaudvar M 街面站 F01314。上車前先購票並啟用。搭 8E 往 Kelenföld vasútállomás M 一站，或 7 往 Albertfalva vasútállomás 經 Huszár utca 兩站，到 Blaha Lujza tér M（F01166）。輕裝可搭 M2 往 Déli 一站，兩站皆非全程無階梯。含下車、購票、拖箱至飯店留 35–50 分。4/29 班次與站位待查 BudapestGO。若 12:45 啟用 BKK 72 小時票，5/2 同時到期。",
      "meals": []
    },
    {
      "time": "13:20",
      "placeId": "stay-b1",
      "title": "The Honest 寄行李",
      "detail": "循 Erzsébet körút 往 Dohány utca 64，向 The Honest by chic&basic 正門內 24 小時櫃檯出示訂房。即到即辦，房好就入住，否則問 luggage storage。確認件數、費用，索取寄物憑證，先問能否提供泡麵用沸水。目標 13:45 前辦妥。",
      "note": "無位先請櫃檯協助另找寄存，14:35 還沒辦妥就跳過市場。",
      "meals": []
    },
    {
      "time": "14:15",
      "placeId": "central-market-bp",
      "title": "中央市場二樓點心選去",
      "detail": "13:45 寄妥就走。從 Blaha 搭 4 或 6 號電車至 Rákóczi tér，轉 M4 往 Kelenföld 至 Fővám tér，或直接步行，各估 25–30 分。逛 50 分，二樓有開才買點心。準時可早走或坐下休息，最晚 15:40 離開。",
      "note": "15:00 後才到就縮短，14:35 未寄妥直接省市場。",
      "meals": [
        "EX-B1"
      ]
    },
    {
      "time": "15:40",
      "title": "最晚離開市場往鏈橋",
      "detail": "從 Fővám tér M 搭 2 號電車往 Jászai Mari tér，於 Széchenyi István tér 下車。含候車和步行留 25–30 分，當日查 BudapestGO。",
      "meals": []
    },
    {
      "time": "16:10",
      "placeId": "chain-bridge",
      "title": "鏈橋",
      "detail": "16:10–16:35 在佩斯端拍照，走往 Pichler 約 19 分。若過橋折返或 16:55 才走，省略點心，直接往 SPAR。想少走路就略過 Pichler，從佩斯端步行約 15–20 分至 Deák Ferenc tér，搭 M2 往 Örs vezér tere 至 Blaha Lujza tér，直接去 SPAR。",
      "meals": []
    },
    {
      "time": "16:55",
      "placeId": "pichler-bp",
      "title": "Pichler 煙囪捲｜選去",
      "detail": "Kossuth Lajos u. 4。現成免排隊才買，最多停 5 分，17:00 步行約 25 分至 Blaha Lujza tér。",
      "note": "延誤就直接去 SPAR。",
      "meals": []
    },
    {
      "time": "17:25",
      "placeId": "blaha",
      "title": "SPAR 採買",
      "detail": "先買晚餐、水果、勞動節早餐及 5/1 兩份常溫簡餐。選購結帳留 20 分，再走約 10 分回 The Honest。",
      "meals": []
    },
    {
      "time": "17:55",
      "title": "The Honest 領箱入住",
      "detail": "回 Dohány utca 64 正門內原櫃檯，出示寄物憑證，領回並清點行李。留 30 分領箱、入住與核對熱水。若下午已入住就直接回房。",
      "meals": []
    },
    {
      "time": "18:45",
      "title": "房內泡麵晚餐",
      "detail": "18:45 開始準備晚餐，約 18:55 開吃。若入住順利可提早。",
      "note": "晚到略過河岸散步。",
      "meals": []
    },
    {
      "time": "20:00",
      "placeId": "vigado",
      "title": "Vigadó tér 河岸散步｜選去",
      "detail": "安頓好才去。Blaha Lujza tér 與 Deák Ferenc tér 間搭 M2，步行到河岸，回程反向。21:30 前回住宿，準備隔日泡湯。5/1 會再經這一帶，今晚有體力且想拍河岸夜景才出門。",
      "meals": []
    }
  ],
  "2027-04-30": [
    {
      "time": "07:55",
      "title": "出發去溫泉",
      "detail": "Blaha Lujza tér 搭 M2 往 Déli，Deák Ferenc tér 轉 M1 往 Mexikói út，Széchenyi fürdő 下車。含步行、候車、轉乘和找入口留 50 分。4/30 班次及改道待確認。",
      "meals": []
    },
    {
      "time": "08:45",
      "title": "塞切尼溫泉",
      "detail": "預購一般票 15,000 HUF／人，走 Bath 入口找優先驗票標示，仍可能排隊。Fast Track 17,000 HUF 才走 Spa 入口。先下載 QR 碼換手環，兩人共用可加購一間更衣間 1,000 HUF，依結帳畫面核對。早鳥須現場買且 09:00 前入場，不建議。進場、置物及換裝留 25 分，09:10–10:35 分段泡湯、休息。查池區維修，自備泳裝、拖鞋與毛巾。",
      "note": "晚到就縮短。",
      "meals": []
    },
    {
      "time": "10:05",
      "title": "池畔確認更衣區人潮",
      "detail": "先查置物櫃、更衣區與往 Paprika 的路線。一般 10:35 離池，明顯長隊或封路就提早，順暢可多泡 5 分至 10:40。",
      "meals": [],
      "placeId": "szechenyi-bath"
    },
    {
      "time": "10:35",
      "title": "離池沖洗更衣",
      "detail": "沖洗更衣 30 分、出場 10 分，濕泳衣裝防水袋。11:15 出場步行 25 分到 Paprika。",
      "note": "整段多花 10 分，11:50 到店。",
      "meals": [],
      "placeId": "szechenyi-bath"
    },
    {
      "time": "10:40",
      "backupFor": "10:35",
      "title": "順暢才用｜最晚離池",
      "detail": "已經更衣就直接出場。順暢才泡到現在，11:20 前離場。11:20 仍未出場就聯絡餐廳。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "Paprika Vendéglő",
      "detail": "先預約，預計 13:40 離席。",
      "note": "若 13:50 還沒離席就跳過音樂之家，直往城堡。",
      "meals": [
        "EX-B2"
      ]
    },
    {
      "time": "14:00",
      "meals": [],
      "title": "匈牙利音樂之家外觀",
      "detail": "午餐後步行約 15 分。14:00–14:20 看樹冠屋頂，再走 15 分至城堡。"
    },
    {
      "time": "14:35",
      "meals": [],
      "title": "沃伊達奇城堡",
      "detail": "庭院與湖畔拍照 35 分，不另購展覽票，15:10 步行至英雄廣場。"
    },
    {
      "time": "15:25",
      "meals": [],
      "title": "英雄廣場",
      "detail": "廣場拍照 25 分。15:50 離開廣場，走到 Hősök tere 搭 M1 往 Vörösmarty tér，在 Opera 下車，含候車與步行留 30 分。"
    },
    {
      "time": "16:30",
      "title": "歌劇院外觀",
      "detail": "外觀 15–20 分。若昨天未買齊，16:50–17:20 補買勞動節早餐、午餐備案與晚餐。17:35 前動身，步行留 30 分。已備齊就沿 Andrássy út 散步或坐下休息，不必提早在餐廳外等。",
      "meals": []
    },
    {
      "time": "18:15",
      "title": "Gettó Gulyás",
      "detail": "預約待確認。約 19:55 離席，回房分裝隔天備餐，06:40 離店。",
      "meals": [
        "B-R2"
      ]
    }
  ],
  "2027-05-01": [
    {
      "time": "06:40",
      "title": "離店",
      "detail": "晨拍版 06:40 出門。願意少拍 20 分可 07:00 出門，估 07:55 到。Blaha Lujza tér 搭 M2 往 Déli，在 Széll Kálmán tér 轉 16 或 16A 至 Szentháromság tér。含步行與候車估 55 分。5/1 假日班次待確認，若 M2 西段停駛，查 4 或 6 號電車到 Széll Kálmán tér 再轉上山。",
      "meals": []
    },
    {
      "time": "07:35",
      "placeId": "fishermans-bastion",
      "title": "漁人堡晨光",
      "detail": "先看免費區，觀景台票務依現場。至 09:10 共 95 分，扣移動留約 80 分拍照。",
      "note": "晚到 20 分仍有約一小時。",
      "meals": []
    },
    {
      "time": "09:10",
      "placeId": "matthias-ext",
      "title": "馬提亞斯教堂外觀",
      "detail": "拍彩色屋瓦，09:25 沿城堡區街道前往王宮，不排隊入內。",
      "meals": []
    },
    {
      "time": "09:40",
      "placeId": "buda-castle",
      "title": "布達城堡",
      "detail": "從教堂步行約 15 分。王宮外圍及觀景留 80 分。10:40 用 BudapestGO 確認 16 號過河，正常 11:00 離開。",
      "note": "改道或未確認就 10:40 先走。若需繞路，略過遠端庭院。",
      "meals": []
    },
    {
      "time": "11:00",
      "placeId": "disz-stop",
      "title": "離開城堡赴 Cabrio",
      "detail": "步行約 15 分到 Dísz tér，11:15 到站候車（非固定班次）。找 F00074 搭 16 號往 Deák Ferenc tér M，同名首站後約 2 分到終點 F00985 再下車。F00073 是反方向。這些是 BKK 站點代碼，現場以車頭方向為準。候車與搭車留 25 分，下車步行找店留 12 分。5/1 班次待確認，改道先查 BudapestGO。 16A 不過河。10:40 查 BudapestGO，直達正常就等下一班 16。若改道且 M2 西段正常，才折返 Széll Kálmán tér 轉 M2 往 Örs vezér tere 到 Deák。",
      "note": "可能晚到先聯絡店家。",
      "meals": []
    },
    {
      "time": "12:30",
      "title": "Cabrio",
      "detail": "5/1 營業待確認。12:20 前到店確認座位、限桌時間與打包方式。午餐備案與岸邊晚餐分兩份帶。",
      "meals": [
        "mich-b-cabrio"
      ]
    },
    {
      "time": "14:30",
      "placeId": "b-back",
      "title": "午餐後步行回飯店休息",
      "detail": "通常 14:30 離席，從 Cabrio 經 Astoria、Dohány utca 走約 25–30 分回 The Honest。正常約 15:00 到房，可休息約 75 分，充電、核對船票及晚餐。",
      "note": "15:15 還沒離店、午餐改在別處或 M2 停駛就不回房，從 Cabrio 步行約 10 分到 Deák，附近休息至 17:05。",
      "meals": []
    },
    {
      "time": "16:15",
      "title": "離開飯店搭 M2 回市中心",
      "detail": "帶上船票、備餐和外套。步行至 Blaha Lujza tér 搭 M2 往 Déli pályaudvar，兩站到 Deák Ferenc tér，含找月台與出站留 30 分。5/1 勞動節班次待查。沒回飯店就留在市中心。",
      "meals": [],
      "placeId": "deak"
    },
    {
      "time": "17:05",
      "placeId": "legenda-dock7",
      "title": "步行至 Legenda 7 號碼頭",
      "detail": "從 Deák 動身，步行約 18 分，另留 22 分找碼頭及應付人潮。經 Vörösmarty tér 到 Vigadó tér，下樓梯，依號誌過馬路，左轉再走約 50 公尺。找 Jane Haining rakpart 的 Legenda 7 號碼頭，依船票確認。若沿岸管制依現場指示改道。",
      "meals": []
    },
    {
      "time": "18:05",
      "placeId": "legenda-dock7",
      "title": "碼頭岸邊自備晚餐",
      "detail": "先核對船公司及碼頭，18:05–18:25 在附近岸邊坐下吃自備輕食。下雨先找避雨處。",
      "note": "若晚到就近吃，保留 20 分，依船票提早報到。",
      "meals": []
    },
    {
      "time": "18:40",
      "placeId": "legenda-dock7",
      "title": "回 7 號碼頭確認登船位置",
      "detail": "確認入場隊伍與登船截止時間。19:00 是自行預留的驗票時間，依船票要求提前。",
      "meals": []
    },
    {
      "time": "19:00",
      "placeId": "legenda-dock7",
      "title": "夜船驗票預留",
      "detail": "這是自行預留時間。依現場指示驗票，勿把 19:00 當成開船時間。",
      "meals": []
    },
    {
      "time": "20:00",
      "placeId": "legenda-dock7",
      "title": "Legenda 多瑙河夜航",
      "detail": "5/1 售票頁曾列 20:00 Danube Legend，航程約一小時。約 19:55 日落，前半段仍有天光，約 20:30 民用暮光結束，後半段較適合夜拍。不保證亮燈。4/30 再核對票面與碼頭。散場走回 Deák，搭 M2 往 Örs vezér tere 至 Blaha Lujza tér，當晚分班待查。",
      "note": "備 20:20、20:40、21:00，須至碼頭詢問餘位和改票，勿買成晚宴船。",
      "meals": []
    }
  ],
  "2027-05-02": [
    {
      "time": "09:00",
      "placeId": "szimpla-kert",
      "title": "步行至 Szimpla 週日市集",
      "detail": "步行約 15 分，09:15–09:45 逛 30 分，5/2 攤次待確認。09:45 離開。",
      "note": "晚到就縮短，不排隊買早餐。",
      "meals": []
    },
    {
      "time": "09:55",
      "placeId": "dohany-synagogue",
      "title": "煙草街猶太會堂外觀",
      "detail": "從市集步行約 10 分，09:55–10:15 拍外觀，不入內。10:15 離開，留 10 分步行至 Tesco Astoria。",
      "meals": []
    },
    {
      "time": "10:25",
      "placeId": "tesco-astoria",
      "title": "Tesco Astoria 採買",
      "detail": "認 Rákóczi út 1–3，週日通常 08:00–22:00，5/2 待確認。選購結帳留 20 分，買明早早餐、火車午餐、備用的常溫麵包與堅果。10:45 還沒買到就放棄，步行約 5 分抵 Astoria，晚餐後補買。",
      "meals": []
    },
    {
      "time": "10:50",
      "title": "抵達 Astoria，找 M2 月台",
      "detail": "預留 10 分找月台，約 11:00 搭 M2 往 Déli 至 Kossuth Lajos tér，步行赴午餐。含候車及找店留 40 分，若 11:15 前已到廣場，可先看國會廣場一側立面，11:35 直接走往餐廳。5/2 班次待查。",
      "note": "晚到直接赴午餐，下午再看。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "Hungarikum Bisztró",
      "detail": "只接受線上訂位，以確認信為準。未訂到可先去 Kisharang 看現場座位，桌少且不收訂位，客滿就吃備餐。留意 BKK 到期時間。",
      "meals": [
        "EX-B3"
      ]
    },
    {
      "time": "13:45",
      "title": "檢查 BKK 票效期",
      "detail": "若 4/29 12:45 啟用 72 小時票，今天 12:45 已到期。下次搭 M2 前可買 24 小時票，涵蓋明早到西站的電車。若僅搭 1–3 趟可比較單程票，每次搭乘分別驗票。",
      "meals": []
    },
    {
      "time": "14:25",
      "placeId": "st-stephen-bp",
      "title": "聖史蒂芬聖殿",
      "detail": "從午餐店步行約 9 分。官網主表週日 13:00 售票、13:30 開中殿。預留 10 分買票，14:35–15:10 看中殿，不登塔。遇禮拜改看外觀。正常 15:10 往河岸走 20 分。",
      "note": "14:30 還在排隊就取消對岸，保留中殿與河岸。",
      "meals": []
    },
    {
      "time": "15:30",
      "placeId": "shoes-danube",
      "title": "多瑙河畔鞋子",
      "detail": "安靜參觀約 15 分，再沿河往北走 10 分至國會。多停留就順延國會拍照。",
      "meals": []
    },
    {
      "time": "15:55",
      "placeId": "parliament-bp",
      "title": "國會大廈外觀",
      "detail": "外觀約 25 分。早上已看立面，下午拍河側與廣場細節。" + parliament + "16:45 到河岸拍國會全景。",
      "note": "若 16:20 還沒離開國會或 M2 改道，留在佩斯，步行去晚餐。",
      "meals": []
    },
    {
      "time": "16:45",
      "placeId": "bat",
      "title": "Batthyány tér",
      "detail": "16:45 在對岸河堤拍國會全景約 20 分。17:05 往月台走，另抓 10 分找入口及候車。目標 17:15 前搭 M2 往 Örs vezér tere 到 Deák，步行往 Király 39，共留 40 分。",
      "note": "晚到縮短。已在月台就等下一班，不用跑。",
      "meals": []
    },
    {
      "time": "18:30",
      "title": "94’ Konyha & Bar",
      "detail": "Király utca 39，週日晚餐訂位待確認。約 20:10 吃完即可步行回房。缺明日餐食才繞去 Tesco Rákóczi út 20，步行往返及採買另留 45–55 分，週日通常至 23:00，5/2 待確認。Blaha SPAR 週日通常 18:00 已關。",
      "meals": [
        "mich-b-94konyha"
      ]
    },
    {
      "time": "20:10",
      "deadline": "21:05",
      "title": "離席回住宿",
      "detail": "回房分裝早餐、車上午餐與備用晚餐，確認 Legie 借壺回覆。",
      "note": "若久候，最晚 21:05 離席。缺備糧才到 Rákóczi út 20 補買。",
      "meals": []
    }
  ],
  "2027-05-03": [
    {
      "time": "07:50",
      "title": "退房前往西站",
      "detail": "平常 07:50 退房、08:05 離店。帶好 D8 買的早餐、午餐及晚餐備糧。核對 24 小時票效，改用單程票須另驗一張。往 Blaha Lujza tér M 搭 4 或 6 號電車往 Széll Kálmán tér M，Nyugati pályaudvar M 下。拖箱候車 15 分、市區交通留 12 分，約 08:32 到西站，再留 25 分找月台和放行李，08:57 就位。市區車程依一月平日樣本估，5/3 班次與改道待確認，當日查 BudapestGO。勿去 Keleti。",
      "note": "前晚若查到 4／6 改道或預估西站壅塞，改 07:30 退房、07:45 離店，依 BudapestGO 重查路線。",
      "meals": []
    },
    {
      "time": "09:30",
      "title": "EC 278",
      "detail": "途經斯洛伐克，護照隨身，帶午餐。",
      "note": "備 RJ276 11:30–18:23 或 RJ274 13:30–20:23，先核票。兩班備車都要在車上吃備用晚餐，若搭 13:30 班先在車站吃午餐。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "車上午餐 20 分",
      "detail": "自備午餐，不依賴餐車。",
      "meals": []
    },
    {
      "time": "16:23",
      "title": "抵達 Praha hl.n.",
      "detail": "先查 C 線施工和兩站電梯狀態，往 Háje 兩站至 I. P. Pavlova。若 16:40 啟用 72 小時票，5/6 同時到期。出站準時才順路到 Tesco（含繞路結帳最多 10 分），拖箱不便或排隊就直接入住。 地鐵車程約 3 分，買票、找電梯、拖箱出站另留 30–35 分。市區交通以 PID 一月樣本估，5 月班次及改道待確認。",
      "meals": []
    },
    {
      "time": "17:31",
      "deadline": "18:30",
      "title": "完成入住，放行李休息",
      "detail": "16:23 抵站，搭地鐵與採買估 48 分，入住抓 20 分。先確認能否借熱水壺，放好行李後休息至 18:35。",
      "note": "晚到不再採買，目標 18:30 前完成入住。",
      "meals": []
    },
    {
      "time": "18:35",
      "title": "房內泡麵晚餐",
      "detail": "沒買到蛋就配備糧。準備保暖外套、充好手機電量，20:30 關燈。",
      "meals": []
    },
    {
      "time": "20:30",
      "title": "關燈休息",
      "detail": "先存好老城橋塔定位，明天 07:00 離店。",
      "meals": []
    }
  ],
  "2027-05-04": [
    {
      "time": "07:00",
      "title": "從 Hotel Legie 步行至老城橋塔",
      "detail": "往老城橋塔（Staroměstská mostecká věž）步行約 29 分，預計 07:30 抵達查理大橋老城端。拍照時間彈性，沿途不用趕路。",
      "note": "若改 07:15 出門，07:45 左右才開始拍，用掉橋上預留的 15 分彈性，早餐照常。",
      "meals": []
    },
    {
      "time": "07:30",
      "title": "查理大橋自行拍照",
      "detail": "07:30–08:30 從老城橋塔往小城方向走，在橋上輪流拍照。08:30–08:45 拍小城橋塔與巷弄，再留 15 分自由散步，09:00 前往坎帕島。貴重物品隨身帶。 只拍橋塔外觀，不登塔。走得慢可順延拍攝，把自由散步留作緩衝。",
      "meals": []
    },
    {
      "time": "09:05",
      "title": "坎帕島",
      "detail": "從小城橋塔步行約 5 分到坎帕島，早餐與休息留 50 分，島上散步約 35 分，另留 15 分彈性時間。10:45 左右出發去華倫斯坦花園。",
      "meals": []
    },
    {
      "time": "11:00",
      "title": "華倫斯坦花園",
      "detail": "從坎帕島步行約 13 分。11:00–11:40 慢逛 40 分，2026 平日開放 07:00–19:00，2027 年 5/4 開放及臨時管制待確認。最晚 11:40 動身，步行 8 分到餐廳仍有 12 分。",
      "note": "晚到就縮短花園，臨時閉園改走小城巷弄。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "U Glaubiců",
      "detail": "步行約 8 分，先訂位。吃完搭下一班電車，不趕車。",
      "meals": [
        "EX-P1"
      ]
    },
    {
      "time": "14:00",
      "title": "22 號電車過河",
      "detail": "14:00 是動身目標，從 Malostranské náměstí 搭 22 號往市中心至 Národní divadlo。一月平日車程樣本 6 分，含走路候車留 35 分。5 月班次與施工查 PID。",
      "note": "晚到就搭下一班。",
      "meals": []
    },
    {
      "time": "14:35",
      "placeId": "narodni-divadlo",
      "title": "國家劇院站下車，河畔休息",
      "detail": "到站先坐下休息約 25 分。15:00 還沒休息到、下雨或腳痠就跳過小島，沿岸慢走或提早往晚餐區。",
      "meals": []
    },
    {
      "time": "15:00",
      "placeId": "slavonic-island",
      "title": "斯拉夫島與 Žofín 宮外觀｜選去",
      "detail": "從劇院沿 Masarykovo nábřeží 往南，過小橋到 Slovanský ostrov。看河景和宮殿外牆，來回含散步約 40 分，不進館。15:40 回劇院旁，沿河岸多拍 15 分再休息 10 分。遇封路直接留在劇院旁。",
      "meals": []
    },
    {
      "time": "15:40",
      "placeId": "narodni-return",
      "title": "劇院旁河岸拍照與歇腳",
      "detail": "15:40–15:55 從河岸拍橋景和劇院，15:55–16:05 坐下休息。",
      "note": "晚到就縮短河岸拍照，16:05 照常看劇院外觀。",
      "meals": []
    },
    {
      "time": "16:05",
      "placeId": "narodni-return",
      "title": "國家劇院外觀與河畔",
      "detail": "劇院外觀拍 10–20 分，16:25 前動身，步行約 25 分到 Kantýna。累了可查 PID 搭 9 號至 Václavské náměstí。",
      "meals": []
    },
    {
      "time": "17:00",
      "title": "Kantýna",
      "detail": "現場自助，若累或久候就改外帶回房。",
      "meals": [
        "P-R2"
      ]
    },
    {
      "time": "18:35",
      "deadline": "19:35",
      "title": "直接回 Hotel Legie",
      "detail": "約 18:35 用完餐就走。可步行回房，或走到 Muzeum 搭 C 線往 Háje 一站至 I. P. Pavlova。",
      "note": "若餐廳久候，最晚 19:35 動身。",
      "meals": []
    }
  ],
  "2027-05-05": [
    {
      "time": "07:50",
      "title": "出發上山",
      "detail": "到站候車留 15 分，I. P. Pavlova 搭 22 號到 Pražský hrad，車程估 22 分，再走約 18 分至教堂區，買票與安檢留 25 分。已有票、當日電車正常才可改 08:00 出發，最晚 08:15 上車，5 月班次及臨時管制待查。",
      "meals": []
    },
    {
      "time": "09:30",
      "title": "聖維特主教座堂",
      "detail": "聖維特教堂看至 10:20，步行到舊皇宮留 10 分。 保留 50 分看主堂，不加登塔。夏季週三通常 09:00–17:00，5/5 禮拜安排待公布，前一晚查教堂月曆及城堡臨時管制。",
      "note": "若遇禮拜或排隊，先縮短舊皇宮。",
      "meals": []
    },
    {
      "time": "10:30",
      "title": "舊皇宮與庭院",
      "detail": "順暢看舊皇宮 30 分，11:00 走向黃金巷，移動留 10 分。",
      "note": "若預期中午交接衛兵人多、下雨或已落後，改看庭院，10:40 動身，黃金巷改 10:50–11:20。",
      "meals": []
    },
    {
      "time": "11:10",
      "title": "黃金巷",
      "detail": "看彩色小屋與 22 號門前，留 30 分慢拍，略過購物。人多版已在 10:50 進巷。若教堂排隊，先省舊皇宮入內，別硬把黃金巷壓成 10 分。",
      "meals": []
    },
    {
      "time": "11:20",
      "backupFor": "11:40",
      "title": "雨天或人多｜提前往 Kuchyň",
      "detail": "只適用於 10:50 開始逛的版本。第一庭院通常 12:00 交接衛兵，現在先往西走，遇臨時封路聽從引導。早到可看城堡廣場。正常版逛到 11:40。",
      "meals": []
    },
    {
      "time": "11:40",
      "title": "正常版往城堡西側赴 Kuchyň",
      "detail": "步行往 Hradčanské náměstí 約 15 分，再留 5 分找餐廳入口。不停看交接，若西側管制按指示繞路。",
      "note": "可能晚到先聯絡餐廳。",
      "meals": []
    },
    {
      "time": "12:30",
      "title": "Kuchyň",
      "detail": "預約室內可接受的位置。",
      "note": "晚到就休息，不繞花園或教堂。",
      "meals": [
        "P-R3"
      ]
    },
    {
      "time": "15:00",
      "title": "南花園短走｜選去",
      "detail": "城堡第三庭院循 Bull Staircase 進入，留 45–60 分看花園，西門只能出。雨天或閉園可改用主線票看聖喬治教堂（Bazilika sv. Jiří）約 25 分，兩處擇一，當日開放與票種須確認。",
      "note": "15:15 未到任一入口就下坡。",
      "meals": []
    },
    {
      "time": "16:30",
      "title": "小城廣場下坡",
      "detail": "下坡到 Malostranské náměstí 留 25 分，搭 22 號至 I. P. Pavlova，車程樣本 14 分，含候車抓 30 分。",
      "note": "改道就延後採買。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "Tesco 外帶晚餐",
      "detail": "22 號電車至 I. P. Pavlova，買三明治、優格和水果回房，每人約 NT$210。關店就近買麵包外帶。I. P. Pavlova 站旁 Vocelova 11。週一、三參考 06:00–23:00。2027 當日時間待確認。",
      "meals": []
    },
    {
      "time": "18:35",
      "deadline": "20:00",
      "title": "飯後休息",
      "detail": "買餐、回房和用餐共約 50 分，飯後不另排夜景。",
      "note": "若電車改道或採買較久，20:00 前休息即可。",
      "meals": []
    }
  ],
  "2027-05-06": [
    {
      "time": "09:30",
      "title": "出發去高堡",
      "detail": "從 I. P. Pavlova 搭 C 線往 Háje 一站至 Vyšehrad，車程約 2 分，保守留 4 分，出站步行約 14 分。10:00 看城牆，走得慢可 10:10 開始。",
      "meals": []
    },
    {
      "time": "10:00",
      "placeId": "vysehrad",
      "title": "高堡城牆與教堂",
      "detail": "走城牆看河景、拍教堂外觀，預留 75 分。10:50 查 PID。順暢走到 11:15。",
      "note": "若 17 號電車改道或下坡濕滑，10:50 就走，仍有約 50 分遊覽。",
      "meals": []
    },
    {
      "time": "11:15",
      "title": "離開高堡赴 Alma",
      "detail": "11:15 出發。從河側下坡至 Výtoň，搭 17 號往市中心，在 Národní divadlo 下車。一月樣本車程約 5 分，連步行、候車和找店抓 40–50 分，當日查 PID 改道。",
      "meals": []
    },
    {
      "time": "12:30",
      "title": "Alma",
      "detail": "預訂午餐，估 14:10 離席。",
      "note": "14:15 尚未離席或遇工程繞路就略過博物館，直接走約 25 分到老城廣場，先看泰恩教堂外觀，保留 16:00 天文鐘。",
      "meals": [
        "P-R4"
      ]
    },
    {
      "time": "14:29",
      "placeId": "museum",
      "title": "國家博物館外觀｜通行順暢才去",
      "detail": "14:10 離席，步行 19 分、拍外觀 10 分，再沿瓦茨拉夫廣場步行 30 分，約 15:09 到老城，距目標僅 6 分。",
      "note": "最晚 14:35 開拍，14:45 前一定動身。遇圍籬就直接往老城。",
      "meals": []
    },
    {
      "time": "15:15",
      "placeId": "old-town-sq",
      "title": "老城廣場",
      "detail": "廣場與天文鐘共 70 分，自由拍照約 35–45 分。先拍泰恩教堂外觀，15:50 在鐘前找位置，16:00 看報時，散場後再拍廣場。",
      "note": "若人多或交通改道，16:05 先離開往 Karlín。",
      "meals": []
    },
    {
      "time": "15:40",
      "title": "檢查 PID 票效期",
      "detail": "若 5/3 16:40 啟用 72 小時票，今天 16:40 到期。避免中途失效，進站前換 24 小時票，手機票至少提前 1 分啟用，顯示有效才進站。",
      "meals": []
    },
    {
      "time": "16:25",
      "title": "天文鐘直赴 Karlín",
      "detail": "散場擁擠可 16:05 先走。往 Náměstí Republiky，查 PID 搭 B 線往 Černý Most 至 Křižíkova，再走到 Sugo。進站前確認車票生效，17:00 晚餐，19:20 報到，20:00–22:00 音樂會，22:32 U1 回站。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "Sugo Pasta Bar",
      "detail": "手工義大利麵選乾拌，估 19:25 結束。",
      "note": "19:50 未結帳就直接回飯店，取消十字軍廣場夜拍。",
      "meals": [
        "mich-p-sugo"
      ]
    },
    {
      "time": "20:20",
      "placeId": "cross",
      "title": "十字軍廣場｜選去",
      "detail": "19:25 吃完出發，從 Křižíkova 搭 B 往 Zličín 到 Můstek，步行至老城橋塔，含候車抓 45–55 分。20:20–20:50 拍城堡剪影。" + bridgeReturn,
      "note": "19:50 尚未結帳、下雨或累了，取消夜拍，從 Křižíkova 搭 B 到 Florenc 轉 C 直接回房。錯過晚霞就回房，不等點燈。",
      "meals": []
    },
    {
      "time": "21:10",
      "backupFor": "20:20",
      "placeId": "stay-p1",
      "title": "直接返房目標｜取消夜拍時",
      "detail": "從餐廳直接回 Hotel Legie 才用這個時間，步行及轉車留 35 分。若有拍晚霞，20:50 從廣場離開，含步行、等車及轉乘另抓 45–50 分，約 21:35–21:40 回房。",
      "meals": []
    }
  ],
  "2027-05-07": [
    {
      "time": "08:25",
      "title": "從 Hotel Legie 出門",
      "detail": "I. P. Pavlova 搭 22 號往 Bílá Hora 或 Vypich，Pohořelec 下車。交通估 29 分，候車和走到巷口另留 15 分。5 月實際班次及施工待 PID 確認。",
      "meals": []
    },
    {
      "time": "09:15",
      "title": "新世界巷",
      "detail": "沿 Nový Svět 慢拍 40 分。09:55 出發，最遲 10:05 離開。",
      "note": "晚到保留 25 分，不繞鹿壕。",
      "meals": []
    },
    {
      "time": "09:55",
      "title": "直赴 Smíchov 午餐",
      "detail": "走到 Brusnice 搭 22 號至 Malostranská，轉 12 或 20 號到 Anděl。不追 6 分鐘內的轉乘，優先抓 10 分以上。連步行、候車和找店抓 40–50 分，PHO 100 平日通常 11:00 開。",
      "meals": []
    },
    {
      "time": "11:10",
      "title": "PHO 100",
      "detail": "清湯河粉，內用 60 分，候餐與結帳另計，約 12:40 結束。Nádražní 300/100，不接受訂位，排隊過久先找 Anděl 附近同類清湯河粉。",
      "meals": [
        "mich-p-pho100"
      ]
    },
    {
      "time": "13:30",
      "placeId": "powder",
      "title": "火藥塔與市民會館",
      "detail": "從 Anděl 搭 B 線往 Černý Most 到 Náměstí Republiky，車程約 6 分，連候車步行約 30 分。先輕裝看塔和隔壁市民會館，外拍約 65 分，14:35 往黑聖母之屋，不登塔。",
      "note": "晚到保留 25 分，取消下一站。",
      "meals": []
    },
    {
      "time": "14:40",
      "placeId": "black-madonna",
      "title": "黑聖母之屋｜選看立體派建築",
      "detail": "從火藥塔沿 Celetná 走到 Ovocný trh 19，看看轉角黑聖母像和折面窗框，不進館。含折返約 30 分。",
      "note": "晚到或想休息就留在市民會館旁。",
      "meals": []
    },
    {
      "time": "15:15",
      "placeId": "municipal",
      "title": "市民會館周邊休息",
      "detail": "聯絡 Pension Faber，分別問 5/8 12:40–13:00 能否提前寄箱、自助鑰匙盒密碼及最早入房時間，存好回覆。另核對 5/9 退房及還匙時間。確認 Depo 假日營業與 17:45 訂位。",
      "note": "晚到略過飲料，先傳訊息，步行到 Palladium 約 5–10 分。",
      "meals": []
    },
    {
      "time": "15:50",
      "placeId": "albert",
      "title": "Palladium 地下二樓 Albert 採買",
      "detail": "留 25 分找店、選購和結帳。5/8 大型商店原則休業，買足 5/8、5/9 早餐與午餐，確認能常溫保存到 5/9 下午。沒開就在附近買麵包及堅果。買完在商場休息、查明天交通，最晚 17:00 從地面出口出發。",
      "meals": []
    },
    {
      "time": "17:00",
      "meals": [],
      "title": "步行赴晚餐",
      "detail": "從 Palladium 往 Café Imperial 走 Na Poříčí，含找入口留 10 分，17:30 用餐。"
    },
    {
      "time": "17:30",
      "title": "Café Imperial",
      "detail": "需先確認 17:30 正餐訂位。正常 19:30 用完就回飯店。若只剩晚場先查對街備案，勿久候。",
      "meals": [
        "mich-p-imperial"
      ]
    },
    {
      "time": "20:10",
      "title": "返回飯店整理行李",
      "detail": imperialReturn + "5/6 的 24 小時票若已到期，進站前先補 90 分票。收好大行李，隔天 07:40 退房。",
      "meals": []
    },
    {
      "time": "21:20",
      "backupFor": "20:10",
      "title": "延誤備案｜最晚回房目標",
      "detail": "19:45 前離席約 20:25 回房。若餐廳及轉車都延誤，結帳後直接回房，不加夜拍或採買。",
      "meals": []
    }
  ],
  "2027-05-08": [
    {
      "time": "07:40",
      "title": "退房並搬行李",
      "detail": "Hotel Legie 官網一般 10:00 退房，依訂單為準。07:55 離店。I. P. Pavlova 搭 C 線往 Letňany，到 Hlavní nádraží 下車。拖箱進出站與搭車留 25 分，等車另留 10 分，約 08:30 到站。先查 PID 假日改道及電梯，抵達車站後、進入付費區前確認 30 分票已生效，若繞路會超時就先買 90 分票，超過 25×45×70 cm 的行李另補票。",
      "note": "08:15 前仍未上車就查替代路線。",
      "meals": []
    },
    {
      "time": "08:50",
      "placeId": "praha-hl-n",
      "title": "Praha hl.n. 候車",
      "detail": "抵達就看大廳看板，找月台和車廂留 20 分，08:50 為就位目標。月台尚未公布就在看板附近等。假日先訂座。",
      "meals": []
    },
    {
      "time": "09:20",
      "title": "IC 533 直達庫倫洛夫",
      "detail": "主班 11:49 到，已約寄箱才在抵達前 30–60 分再聯絡。",
      "note": "誤車先核票，優先查 10:45 R 713 至 České Budějovice 12:49，留 33 分轉 13:22 GW 8125，14:06 抵達。改在車上吃午餐，略過館塔。若已搭 10:20 EC 333，11:59 到轉 12:09 GW 8107 僅 10 分，來不及就核票改 13:22。",
      "meals": []
    },
    {
      "time": "11:49",
      "placeId": "ck-rail",
      "title": "Český Krumlov 火車站",
      "detail": "取箱 10 分，沿 Třída Míru、Serpentina、Latrán 拖箱步行 40–50 分。已獲同意才在 12:40–13:00 到 Pension Faber（Latrán 38）寄箱。未確認就直往 Port 1560（Pivovarská 27）24 小時自助櫃，尺寸、空位待查。滿櫃帶箱聯絡民宿 +420 608 973 700，不把行李留門口。",
      "meals": []
    },
    {
      "time": "13:30",
      "title": "自備午餐與休息",
      "detail": "寄好就先吃，自備餐留 20 分。若 Port 1560 滿櫃，也可問修道院院內 Caffé Klášter（Klášterní dvůr 67）假日能否寄物、費用和取件期限。13:50 從 Faber 動身，上坡與購票留 25 分。若從寄物櫃出發另留步行時間，寄物未妥優先用餐與安置行李，略過登塔。轉車已吃就跳過。",
      "meals": []
    },
    {
      "time": "14:15",
      "placeId": "ck-castle",
      "title": "城堡博物館與彩繪塔",
      "detail": "在博物館入口獨立售票處購票。2027 年 5 月官表 09:00–16:30，館塔自遊約 55 分至 15:10，無需跟導覽。",
      "note": "排隊延誤縮短庭院，14:30 尚未入場就只看庭院與斗篷橋。",
      "meals": []
    },
    {
      "time": "15:10",
      "placeId": "ck-castle",
      "title": "城堡庭院",
      "detail": "沿庭院往高處走約 20 分，15:30 前往斗篷橋。若接近 14:30 才入場，15:25 前直接穿過庭院往橋，不折返逛街。",
      "note": "若搭備班 14:06 才到，先處理行李，已入住才輕裝看庭院與橋。",
      "meals": []
    },
    {
      "time": "15:30",
      "placeId": "cloak-bridge",
      "title": "斗篷橋與第五庭院觀景牆",
      "detail": "走到橋約 4 分，拍河彎和紅屋頂約 15 分。15:50 往原寄物點，若取件期限更早就提早走。已入住才可延長散步，17:00 前回到 Faber。",
      "meals": []
    },
    {
      "time": "15:50",
      "placeId": "ck-checkin",
      "title": "回原寄物點取箱、Faber 入住",
      "detail": "從原寄物處取回行李，連步行及入住共留 40–55 分。如寄在 Port 1560 或咖啡館，以約定取件時間為準，必要時提早走。寄在 Faber 就直接回 Latrán 38，按民宿指示取匙入住。約 16:45 安頓好，休息後 17:25 出門，留 10 分走到 Depo。",
      "note": "若 17:25 尚未安頓就聯絡餐廳。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "Restaurace Depo",
      "detail": "5/8 假日先確認訂位。約 19:25 吃完。無位就近外帶或吃備餐，不連排兩家，不依賴大型超市。",
      "meals": [
        "C-R1"
      ]
    },
    {
      "time": "19:35",
      "placeId": "ck-square",
      "title": "老城廣場傍晚散步｜選去",
      "detail": "餐後沿 Latrán 過木橋到老城廣場，約 10 分。看彩色拱廊和廣場噴泉 20–30 分，20:30 前回房。木橋留明早專程拍。晚餐後已過 19:55 或累了就直接回房。",
      "meals": []
    },
    {
      "time": "20:30",
      "placeId": "ck-back",
      "title": "回到 Faber 整理行李",
      "detail": "早到就先休息，核對明天 11:45 客運上車站，先收好大件行李。",
      "meals": []
    }
  ],
  "2027-05-09": [
    {
      "time": "07:30",
      "title": "起床、盥洗",
      "detail": "前晚先收好大件行李、存好車票與上車站定位。 若已打包可 07:45 起床，08:40 才出門。",
      "meals": []
    },
    {
      "time": "08:00",
      "title": "房內自備早餐",
      "detail": "用 5/7 預購的常溫食品（溫泉鎮備案提前 5/6 買），吃早餐和整理各留 20 分。",
      "meals": []
    },
    {
      "time": "08:40",
      "placeId": "ck-wooden-bridge",
      "title": "拉特朗街、木橋與河畔晨拍",
      "detail": "從 Pension Faber（Latrán 38）輕裝出發，留 30 分沿 Latrán 走到 Lazebnický most 木橋，拍河岸與城堡塔。09:10 折返，09:25 前回房。雨天可省略。",
      "meals": []
    },
    {
      "time": "09:25",
      "placeId": "ck-back",
      "title": "回房整理行李",
      "detail": "留 15 分檢查證件、充電器與行李，確認交鑰匙方式。",
      "meals": []
    },
    {
      "time": "09:40",
      "title": "搬箱退房",
      "detail": "下樓、交鑰匙共留 20 分，預計 10:00 前完成。公開資料有 10:00 與 11:00 兩種說法，不延後交匙，退房期限依訂單，若需提早就縮短晨拍。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "核對上車站與行李",
      "detail": "依住宿指示還匙後，用 5 分核票和證件。10:05–10:25 帶箱在住宿外附近休息，不占房、不另寄物。下雨或不方便停留就先走。FlixBus 一般每人車底箱 1 件 20 kg（80×50×30 cm）、隨身包 1 件 7 kg（42×30×18 cm），以票面規定為準，超限要事先處理。",
      "meals": []
    },
    {
      "time": "10:25",
      "placeId": "ck-bus-station",
      "title": "帶行李出發至 AN 客運總站",
      "detail": "石板路拖箱留 25 分，預計 10:50 抵達 Český Krumlov autobusové nádraží（AN），Nemocniční 586。Špičák 是另一站，依實際票面上車。",
      "meals": []
    },
    {
      "time": "10:50",
      "placeId": "ck-bus-station",
      "title": "抵達 AN、找上車月台",
      "detail": "留 10 分核對電子看板、車票及往 Linz 的月台，依現場公告。",
      "meals": []
    },
    {
      "time": "11:00",
      "placeId": "ck-bus-station",
      "title": "月台候車",
      "detail": "距發車 45 分，扣除驗票及裝箱 15 分，還有 30 分。備妥車票和護照。",
      "note": "若收到停駛通知就先核票和前往 CK 火車站所需時間，別等到發車才找替代路線。",
      "meals": []
    },
    {
      "time": "11:45",
      "placeId": "ck-bus-station",
      "title": "FlixBus 往 Linz Wissensturm",
      "detail": "11:45–13:00 直達 Linz central train station (Wissensturm)。",
      "note": "09:35、13:35 停 Industriezeile，換車要重算。若停駛且能在 12:36 前到 CK 火車站，查 12:56 GW 8106→České Budějovice 13:42，轉 14:05 Sp 3→Linz 16:24。轉乘僅 23 分，抵達時離發車不足 10 分就先核票改查同站 16:05 EC 335，18:06 抵林茲。不要追 16:26，查 17:56 WB922→19:08，轉乘留 92 分。16:36 後才到就查更晚班次。先核票，車上午餐，林茲先吃晚餐，取消啤酒館。",
      "meals": []
    },
    {
      "time": "13:00",
      "placeId": "linz",
      "title": "林茲取箱，步行進 Linz Hbf",
      "detail": "Wissensturm 下車，取箱及步行進站留 20 分。兩人輪流看行李，先查發車看板。",
      "note": "若停駛且來不及搭 12:56，改查 CK 火車站 14:54 GW 8108→České Budějovice 15:40，轉 16:05 EC 335→Linz 18:06，再查 19:26 WB11968→20:38。換車剛好 80 分，晚到再查後班。",
      "meals": []
    },
    {
      "time": "13:30",
      "placeId": "linz-hbf",
      "title": "站內自備午餐",
      "detail": "林茲站內吃 20 分，13:50 吃完距主班 96 分。",
      "note": "若改鐵路，車上或等車時吃，不必等到林茲。客運晚到就順延，保留取箱、用餐及換車共 80 分。",
      "meals": []
    },
    {
      "time": "13:50",
      "placeId": "linz-hbf",
      "title": "林茲車站 SPAR｜午餐準時吃完才買",
      "detail": "站內 Bahnhofplatz 3–6，週日通常 06:00–23:00，5/9 再查。一人看行李，一人買今晚備餐和 D16–D18 常溫餐，確認保存期限。含結帳 25 分，14:15 前離店，距主班尚有 71 分。",
      "note": "晚到、排隊或帶不動就改在薩爾茲堡買。",
      "meals": []
    },
    {
      "time": "15:26",
      "placeId": "linz-hbf",
      "title": "WESTbahn WB732",
      "detail": "16:38 抵 Salzburg Hbf。林茲暫列 6A–F，現場看板優先。",
      "note": "客運 14:06 後抵達，查 WB918 15:56–17:08；14:36 後改查 WB11976 16:26–17:38。15:06 後再查更晚班次。分票須核對改票或補差額。若改鐵路 16:24 抵達，核票後改搭 17:56。",
      "meals": []
    },
    {
      "time": "16:38",
      "placeId": "sbShop",
      "title": "Salzburg Hbf 補買｜已買齊直接去飯店",
      "detail": "下車出站留 10 分，林茲已買齊就直接去飯店。缺餐找 Südtiroler Platz 1 的 SPAR，週日通常 08:00–23:00，5/9 再查，避開 13 號 EUROSPAR。先買今晚外帶備餐，再買 D16–D18 常溫餐與點心，含國王湖日泡麵配菜、哈修塔特日外帶晚餐（每人 €5–8）、聖吉爾根日兩餐。D19 晚餐與 D20 兩餐留到 D19 採買。確認效期。採買結帳留 20 分，估 17:08 完成。",
      "note": "17:15 還未離站就取消啤酒館。",
      "meals": []
    },
    {
      "time": "17:10",
      "placeId": "stay-s1",
      "title": "Hotel Modus 自助入住",
      "detail": "先存門碼。拖箱步行約 20 分，無電梯，搬箱、安頓及檢查熱水另留 25 分。已在林茲買齊約 17:08 到、17:33 安頓好。需補買約 17:28 到、17:53 完成。",
      "meals": []
    },
    {
      "time": "18:00",
      "title": "入住完成才往啤酒館",
      "detail": "準時才出發，帶現金，經 Müllner Steg 步行至 Augustiner，含找路留 35 分，約 18:35 到，距用餐 10 分。米拉貝爾花園留 D19。",
      "meals": []
    },
    {
      "time": "18:45",
      "title": "Augustiner Bräu Mülln",
      "detail": "只收現金，選一攤，內用 60 分另計排隊點餐。久候就回房吃備餐。約 20:25 離席，步行約 22 分，20:47 到飯店，明早 06:30 出門。",
      "meals": [
        "S-R1"
      ]
    },
    {
      "time": "19:45",
      "backupFor": "18:45",
      "title": "晚到備案｜房內用餐結束目標",
      "detail": "搭主班但入住較慢，安頓後就吃外帶 20 分，最晚目標 19:25 開始。若改晚班或預計太晚回房，先在車站吃再走。已在林茲用餐或到啤酒館就跳過。",
      "meals": []
    }
  ],
  "2027-05-10": [
    {
      "time": "06:30",
      "title": "帶護照正本離店",
      "detail": "Hotel Modus 步行約 10 分到 Salzburg Hbf，找 Engelbert-Weiß-Weg 的 J 站（Forum 1 兩棟樓之間）。找站核票 15 分，06:55 就位，距發車 15 分。前晚認站並備好早餐與簡餐。住宿交通票只到國界，向司機確認德國段及鹽礦中停。",
      "meals": []
    },
    {
      "time": "07:10",
      "placeId": "salzburg-hbf",
      "title": "J 月台搭 840 直達",
      "detail": "08:17 到 Königssee Seestraße。",
      "note": "若改搭 08:10→09:17，距推估備船只剩 13 分，未達提前 20 分的建議，改走湖岸。",
      "meals": []
    },
    {
      "time": "08:17",
      "placeId": "park",
      "title": "Königssee Seestraße（停車場）",
      "detail": "步行 8 分到 Seelände，另留 10 分找入口驗票。預計 08:35 完成，距 08:40 目標僅 5 分。預購往返 St. Bartholomä，選 09:00 出發，現行成人 €23.40，五月票價再核。現場排隊過長就留岸，不另買早餐。",
      "meals": []
    },
    {
      "time": "09:00",
      "placeId": "koenigssee-pier",
      "title": "國王湖首班船｜優先",
      "detail": "已驗票且有位才搭。船程約 35 分，往 St. Bartholomä。",
      "meals": []
    },
    {
      "time": "09:30",
      "backupFor": "09:00",
      "placeId": "koenigssee-pier",
      "title": "國王湖備船｜推估，只搭一班",
      "detail": "09:10 還沒到碼頭就留岸邊。09:00 後約每半小時一班，09:30 是推估，先問船公司能否改搭，逾時原票不保證有效。船程約 35 分，不去 Salet。09:30 未上船就留岸邊，跳過紅蔥頭教堂和回船。天晴且步道開放才從碼頭面湖左轉，沿船屋旁指標走到 Malerwinkl 眺望紅蔥頭教堂。單程抓 30 分，觀景 20 分，10:40 前原路折返。勿沿湖走廢棄窄徑。下雨就在 Seestraße 休息。岸上先吃自備餐，13:11 前回站，搭 13:26。",
      "meals": []
    },
    {
      "time": "09:35",
      "placeId": "st-bartholomae",
      "title": "紅蔥頭教堂與湖畔",
      "detail": "沿湖看教堂、山景，留 45 分。10:20 往回船碼頭，最晚 10:35 排隊。",
      "meals": []
    },
    {
      "time": "10:05",
      "backupFor": "09:35",
      "placeId": "st-bartholomae",
      "title": "備船抵紅蔥頭教堂｜估抵",
      "detail": "只有搭 09:30 備船才用此時間。隊伍正常可看教堂外觀與湖岸至 10:45，10:50 排回船。若人潮多或去程延誤，10:20 起就往回船碼頭。",
      "meals": []
    },
    {
      "time": "10:35",
      "placeId": "st-bartholomae",
      "title": "首船旅客排回船",
      "detail": "St. Bartholomä 首回 10:15–10:50，其後約每半小時一班。" + lakeReturn,
      "note": "搭備船最遲 10:50 排隊。",
      "meals": []
    },
    {
      "time": "12:15",
      "backupFor": "10:35",
      "placeId": "st-bartholomae",
      "title": "尚在排隊時的判斷點",
      "detail": "12:15 只是假設上船時間。航程 35 分、下船 5 分、步行 8 分，約 13:03 到公車站。仍未上船就問船員預計回岸時間，先核對 13:56 公車和 16:15 報到。",
      "meals": []
    },
    {
      "time": "12:25",
      "placeId": "lake-pier-back",
      "title": "回岸自備午餐｜時間可前後移",
      "estimated": true,
      "detail": lakeLunch,
      "note": "若 13:03 才到站，吃到 13:23 距主班只剩 3 分，吃完搭 13:56，或先搭 13:26 到礦區再吃。兩者擇一。",
      "meals": []
    },
    {
      "time": "12:56",
      "backupFor": "13:26",
      "placeId": "park-back",
      "title": "840 早班選項",
      "detail": "12:41 前已吃完且到站才搭，13:22 到 Salzbergwerk（B305）。按 12:25 開餐會吃到 12:45，不必趕。",
      "meals": []
    },
    {
      "time": "13:05",
      "backupFor": "13:26",
      "placeId": "park-back",
      "title": "回站檢查點",
      "detail": "13:11 前吃完且就位搭 13:26，否則在站旁吃滿 20 分再搭 13:56。若決定到礦區才吃，13:11 前就位仍可搭 13:26。午餐只吃一次。",
      "meals": []
    },
    {
      "time": "13:26",
      "placeId": "park-back",
      "title": "840 主班往鹽礦",
      "detail": "13:52 到 Salzbergwerk（B305），走 7 分約 13:59 到入口，距報到 136 分，可先休息。",
      "meals": []
    },
    {
      "time": "13:56",
      "backupFor": "13:26",
      "placeId": "park-back",
      "title": "840 保底班｜往 Salzbergwerk",
      "detail": "14:22 到 B305。應急 14:56→15:22，步行 7 分到入口後距報到 46 分。車與找路合計晚 10 分還有 36 分，還不含午餐。",
      "meals": []
    },
    {
      "time": "13:59",
      "placeId": "salt",
      "title": "確認入口與回程站",
      "detail": "13:59 抵入口，確認 B305 回程站及導覽報到位置，休息後再走探索步道。",
      "note": "若改搭 13:56，約 14:29 抵入口，未吃午餐先補餐。",
      "meals": []
    },
    {
      "time": "14:30",
      "placeId": "berchtesgaden-saltmine",
      "title": "鹽礦探索步道｜選走",
      "detail": "吃完午餐、確認步道開放且免加購、天氣好才走 SalzErlebnisPfad。從戶外售票處循藍色指標上露台，經舊坑道、火藥塔到山景展望台。官方約 45 分，加留 15 分，15:30 回遊客中心。",
      "note": "晚到、地滑或累了就只看露台或在入口休息。",
      "meals": []
    },
    {
      "time": "16:15",
      "placeId": "berchtesgaden-saltmine",
      "title": "鹽礦坑道入口｜提前 15 分報到",
      "detail": "先寄放背包，導覽途中禁止拍照與錄影。16:00 到入口附近整理隨身物，16:15 前到坑道入口報到更衣，若票面要求更早則依票面。個人網購票不能退換，遲到恐失效。",
      "meals": []
    },
    {
      "time": "16:30",
      "placeId": "berchtesgaden-saltmine",
      "title": "鹽礦導覽｜已開賣，尚未訂票",
      "detail": "售票頁先填 2 位成人，再選 5/10。選 16:30，成人 €27.50，餘位依即時畫面。導覽與更衣 90 分、離場 15 分、步行 2 分，估 18:17 到站。",
      "note": "查核時另有 16:00 和 16:50 場次，若更換須重新核對往返公車。",
      "meals": []
    },
    {
      "time": "18:20",
      "title": "候車前吃點心",
      "detail": "在站旁吃常溫麵包、堅果，回飯店再吃泡麵。",
      "note": "導覽延長則到站再吃。",
      "meals": []
    },
    {
      "time": "18:22",
      "backupFor": "19:22",
      "placeId": "salt-back",
      "title": "840 早回選項",
      "detail": "18:07 已到 B305 站才搭，19:04 抵 Salzburg Hbf。正常估 18:17 才到站，直接等 19:22。",
      "meals": []
    },
    {
      "time": "19:22",
      "placeId": "salt-back",
      "title": "840 回程｜最晚直達 Salzburg Hbf",
      "detail": "19:07 前到 B305 就位，20:04 抵 Salzburg Hbf。到總站再走約 10 分回房。",
      "note": "錯過時先核對票種及站牌，19:52 改搭反向 840 至 Berchtesgaden Hbf，20:05 抵達。轉 20:20 S4，21:12 到 Freilassing，不追只隔 7 分的 S3，改搭 21:36→21:48 到 Salzburg Hbf。",
      "meals": []
    },
    {
      "time": "20:15",
      "title": "房內泡麵晚餐",
      "detail": "約 20:25 開吃。D15 已買好常溫配餐，不再跑超市。",
      "meals": []
    },
    {
      "time": "22:00",
      "title": "最晚休息目標",
      "detail": "把明日午晚餐及水裝好，直接早休。",
      "meals": []
    }
  ],
  "2027-05-11": [
    {
      "time": "06:30",
      "title": "離開飯店，前往已確認的 F 站",
      "detail": "前晚認好 Salzburg Hbf 的 F 站，備歐元現金與常溫午晚餐。步行 10 分、找站核票 15 分，約 06:55 就位。",
      "note": "不熟路 06:20 離店，約 06:45 就位。07:05 還沒就位就改搭 07:45 或 08:00 的 150X，先核票。",
      "meals": []
    },
    {
      "time": "07:15",
      "placeId": "salzburg-hbf",
      "title": "150 往 Bad Ischl",
      "detail": "08:45 到 Bad Ischl E 站，轉火車有 79 分。",
      "note": "備 07:45→09:15 或 08:00 的 150X→09:13。若搭 07:45，車與找月台合計晚 10 分，含步行約 09:35 就位，距 10:04 尚有 29 分。",
      "meals": []
    },
    {
      "time": "08:55",
      "placeId": "bad",
      "title": "Bad Ischl 柱廊散步｜選去",
      "detail": "搭 07:15 且準點才考慮。先認月台、查渡船，08:55 前確認正常再步行至 Trinkhalle（Auböckplatz 5）。看柱廊外觀，09:10 就折返，來回各估 10–15 分，09:25 回站。",
      "note": "改搭備班、路不熟或停航就留站。",
      "meals": []
    },
    {
      "time": "09:50",
      "backupFor": "10:04",
      "placeId": "bad",
      "title": "若渡船停航｜改搭 541",
      "detail": "在 Bad Ischl 上火車前決定。搭 541 直達 Hallstatt Lahn，09:50→10:24 或 10:14→10:54，另核票。從 Lahn 沿湖南端經施工通道往中央廣場與觀景點，留 30–35 分。下午仍回 Lahn。",
      "meals": []
    },
    {
      "time": "10:04",
      "placeId": "bad",
      "title": "REX70 3410 往 Hallstatt",
      "detail": "表定 1 月台，10:24 抵站。",
      "note": "來不及改查 R70 11:10→11:47，接 12:30 船。錯過先核票，10:18 前就位改搭 IC 1118 10:28→10:54，接 12:00 船。",
      "meals": []
    },
    {
      "time": "10:24",
      "placeId": "hallstatt-bahnhof",
      "title": "下車轉渡船",
      "detail": "下車步行 7 分、排隊與備現金 8 分，約 10:39 就位。",
      "note": "若火車和轉船合計晚 10 分，10:49 才就位，過了 10:45 目標，直接改搭 12:00。不追只隔 6 分鐘的 10:30 船。",
      "meals": []
    },
    {
      "time": "11:00",
      "placeId": "hallstatt-bahnhof",
      "title": "優先渡船進村",
      "detail": "約 11:07 到 Markt，至 16:10 扣午餐 20 分仍有 283 分含步行。11:20–12:05 先去北側觀景點拍照，再回碼頭附近吃飯。人多或逆光就留待午餐後，不必走兩趟。",
      "meals": []
    },
    {
      "time": "12:00",
      "backupFor": "11:00",
      "placeId": "hallstatt-bahnhof",
      "title": "備用渡船｜錯過早船才搭",
      "detail": "約 12:07 到 Markt，扣午餐後至 16:10 仍有 223 分含步行。先吃自備餐，觀景點、廣場照走，縮短自由時間。11:50 還沒就位就問 12:30 船，延後午餐，保留 16:10 動身。",
      "meals": []
    },
    {
      "time": "12:15",
      "placeId": "hallstatt-markt",
      "title": "湖畔自備午餐 20 分",
      "detail": "碼頭附近吃自備餐，不排餐廳。早船進村可先逛再吃。",
      "meals": []
    },
    {
      "time": "12:45",
      "placeId": "hallstatt-viewpoint",
      "title": "經典觀景點",
      "detail": "早船已拍好就從碼頭看福音教堂外觀、逛廣場旁巷弄。還沒拍才沿湖北行至 Gosaumühlstraße 觀景點，往返抓 15 分、拍照 40 分，13:40 抵中央廣場。人多從自由時間回補。",
      "meals": []
    },
    {
      "time": "13:40",
      "placeId": "hall-square",
      "title": "中央廣場、木屋與休息",
      "detail": "Marktplatz 周邊慢逛，保留原有觀景時間。",
      "note": "若搭中午船，按抵達時間順延。",
      "meals": []
    },
    {
      "time": "14:40",
      "title": "湖畔散步與自由時間",
      "detail": "沿 Seestraße 向南看湖景。Polreich 至 Kriegerdenkmal 施工，行人走約 2 公尺寬的通道。",
      "note": "晚進村先縮短休息，保留北端取景。",
      "meals": []
    },
    {
      "time": "16:10",
      "placeId": "lahn-bus",
      "title": "沿湖往 Hallstatt Lahn",
      "detail": "最晚現在停止拍照，沿 Seestraße 往南到 Seelände，不折回碼頭。通過工區、步行和找站估 30–35 分，16:45 前就位。",
      "note": "遇人潮或臨時改道再提早 10 分動身。",
      "meals": []
    },
    {
      "time": "16:45",
      "placeId": "lahn-bus",
      "title": "Hallstatt Lahn（Seelände）候車",
      "detail": "確認 544 往 Hallstatt Gosaumühle 續駛 541 Bad Ischl。預先核票，距 17:03 尚有 18 分，旺季可能客滿，別在 Hallstatt Bahnhof 等。",
      "meals": []
    },
    {
      "time": "17:03",
      "placeId": "lahn-bus",
      "title": "544 續駛 541 至 Bad Ischl",
      "detail": "表定直通，17:45 抵 Bad Ischl C 站，上車先向司機核對。",
      "note": "錯過就先在 Lahn 吃晚餐（17:15–17:35），17:48 前回站。18:03 的 544 到 Gosaumühle 18:12 下車，從 3 站換至 2 站搭 18:20 的 541，僅 8 分，先問能否接上。錯過則原地等 19:20。19:03 從 Lahn 出發同樣只留 8 分，不刻意等。若 18:45 到 Bad Ischl，改搭 19:24。若 19:45 到，改搭 20:24→21:39，另查 21:24→22:39。若錯過 19:20 的 541，後續直達未核到，立刻請司機協助查詢。",
      "meals": []
    },
    {
      "time": "17:45",
      "placeId": "bad-back",
      "title": "Bad Ischl Bahnhof 轉車",
      "detail": "C 站下車，沿站內人行動線循 D、E 標示到 E 站，核對 150 往 Salzburg Hbf。地圖上 C、E 中心直線約 16 公尺，步行估 1–2 分，含下車、找站共留 5 分，非官方實測。依現場看板，不穿越車道。",
      "meals": []
    },
    {
      "time": "17:50",
      "placeId": "bad-back",
      "title": "Bad Ischl 外帶晚餐",
      "detail": "在 E 站附近吃預買外帶，每人 €5–8。吃滿 20 分，18:10 完成，距主班 14 分，另查排隊位置。已在 Lahn 用餐就略過。",
      "meals": []
    },
    {
      "time": "18:24",
      "placeId": "bad-back",
      "title": "主班｜150 往 Salzburg Hbf",
      "detail": "E 站出發，19:44 到站。回房步行約 10 分。",
      "note": "備班 18:54–20:14、19:24–20:39，擇一搭乘。",
      "meals": []
    },
    {
      "time": "18:54",
      "backupFor": "18:24",
      "placeId": "bad-back",
      "title": "第一備班｜150 回薩爾茲堡",
      "detail": "18:44 前就位，20:14 抵達。抵站、找站、用餐合計晚 10 分，18:20 吃完仍有 34 分。已搭早班就略過。",
      "meals": []
    },
    {
      "time": "19:24",
      "backupFor": "18:24",
      "placeId": "bad-back",
      "title": "第二備班｜150 回薩爾茲堡",
      "detail": "18:44 後才吃完或就位，改搭 19:24。20:39 抵達。19:14 未就位就查 19:54→21:09，約 21:19 回房。",
      "meals": []
    },
    {
      "time": "19:55",
      "placeId": "s-home",
      "title": "回 Hotel Modus｜依班次順延",
      "detail": "19:44 抵總站，步行約 10 分回房，不再採買。",
      "note": "兩班備車約 20:24 或 20:49 回房。泡麵只在外帶餐不能吃且房內有熱水時備用，沒熱水用常溫餅乾及堅果。",
      "meals": []
    },
    {
      "time": "22:05",
      "title": "最晚休息目標",
      "detail": "依回程車次調整，先分裝明日午晚餐及水，核對湖區天氣。",
      "meals": []
    }
  ],
  "2027-05-12": [
    {
      "time": "08:35",
      "title": "Hotel Modus 出發",
      "detail": "帶好 D15 預買的午晚餐和水。步行 10 分到 Salzburg Hbf，找 F 站留 15 分，09:00 就位，距發車 15 分。",
      "meals": []
    },
    {
      "time": "09:15",
      "placeId": "salzburg-hbf",
      "title": "搭 150 直達聖吉爾根",
      "detail": "Salzburg Hbf F 站→St. Gilgen Busbahnhof（Raiffeisenplatz）。採 Salzburg Verkehr 平日表，09:15→10:08，車程 53 分。ÖBB 顯示 10:04，當天再看公告。",
      "note": "備 09:45→10:38。",
      "meals": []
    },
    {
      "time": "10:08",
      "placeId": "horn-base",
      "title": "步行至十二角峰纜車站",
      "detail": "步行 10 分、購票排隊估 10 分，約 10:28 可搭纜車，沒有額外緩衝。強風、濃霧或停駛改逛湖岸。",
      "note": "依序搭乘，晚到先縮短自由觀景，保留 11:24 午餐。備班 10:38 抵達，約 10:58 上山。",
      "meals": []
    },
    {
      "time": "10:28",
      "placeId": "horn-base",
      "title": "十二角峰纜車上山｜營運待確認",
      "detail": "這是規劃時間。Zwölferhorn 來回暫估 €37、單程約 11 分。官網營運時間僅列至 2027/3/31，季票 4/1–11/1 的效期不能確認五月營運。先查風況，不要買成 Schafbergbahn。",
      "meals": []
    },
    {
      "time": "10:39",
      "placeId": "horn-top",
      "title": "山頂觀景",
      "detail": "山站旁看湖景 45 分，不另排長程步道。雲霧濃就提早下山。",
      "note": "若晚到，11:24 先吃自備餐，餐後可補看景再下山，縮短湖岸散步。",
      "meals": []
    },
    {
      "time": "11:24",
      "title": "自備簡餐",
      "detail": "用餐留 20 分，山上不適合就改山下吃，不排餐廳。下山或用餐晚了，先減少湖岸自由時間。",
      "meals": []
    },
    {
      "time": "11:44",
      "placeId": "horn-top",
      "title": "纜車下山",
      "detail": "候車 10 分、搭乘 11 分，約 12:05 回山下，步行 10 分到湖邊。",
      "meals": []
    },
    {
      "time": "12:15",
      "placeId": "gilgen-pier",
      "title": "聖吉爾根湖畔｜決定是否搭船",
      "detail": "先認碼頭、核票及確認船位。12:35 前辦妥再沿湖走走，12:50 折返，13:15 就位。",
      "note": "山下用餐則吃到 12:35，再留 15 分購票。下山晚先縮短湖畔散步。停航或疲累直接搭 150 返程。",
      "meals": []
    },
    {
      "time": "13:30",
      "placeId": "gilgen-pier",
      "title": "優先搭早船｜2027 已公布",
      "detail": "St. Gilgen 上船，14:05 經 Schafbergbahn，別提早下。14:15 到 St. Wolfgang Markt，扣下船及移動後可逛約 85–95 分。",
      "meals": []
    },
    {
      "time": "14:15",
      "placeId": "wolf-pier",
      "title": "聖沃夫岡散步｜僅搭早船",
      "detail": "在 Markt 下船，先確認回程站方向。14:30 看白馬飯店招牌及湖景，14:50–15:20 到朝聖教堂看帕赫的哥德式翼壇。祭壇依當日展示，禮拜、閉門或需購票就只看外觀。再沿湖散步休息，16:05 往車站。",
      "note": "晚船旅客略過本段。",
      "meals": []
    },
    {
      "time": "15:00",
      "backupFor": "13:30",
      "placeId": "gilgen-pier",
      "title": "備用晚船｜2027 已公布",
      "detail": "兩班擇一，成人單程 €12.30。15:35 經 Schafbergbahn，15:45 到 Markt，先找 Pilgergasse 站牌。距 17:00 回站有 75 分，確認站位後只在附近短逛。未能上船就回聖吉爾根車站查 15:34 或 16:04。",
      "meals": []
    },
    {
      "time": "16:05",
      "title": "結束湖畔散步",
      "detail": "沿湖走回 Markt 站牌，預留找站及洗手間時間。",
      "note": "晚船到就先找 Markt 站牌，只在附近短逛。",
      "meals": []
    },
    {
      "time": "16:40",
      "placeId": "troop",
      "title": "Markt 候車目標",
      "detail": "認明 St. Wolfgang Markt（Pilgergasse）往 Strobl。距開車 35 分，在附近休息，17:00 前回站。",
      "meals": []
    },
    {
      "time": "17:15",
      "placeId": "troop",
      "title": "546 往 Strobl",
      "detail": "17:24 抵 Strobl D 站，步行找 B 站估 10 分。",
      "note": "備 17:32→17:41、18:15→18:24。搭末一班備車約 18:34–18:54 吃飯，接 19:11 或 19:40。",
      "meals": []
    },
    {
      "time": "17:34",
      "placeId": "strobl-back",
      "title": "Strobl 自備晚餐",
      "detail": "在 B 站附近吃滿 20 分，17:54 吃完。",
      "note": "搭 17:32 的 546 則 17:51–18:11 吃，改搭 18:41，仍有 30 分。",
      "meals": []
    },
    {
      "time": "18:11",
      "placeId": "strobl-back",
      "title": "150 主班回 Salzburg Hbf",
      "detail": "18:01 前吃完並到 B 站，19:14 抵 Salzburg Hbf，步行約 10 分回飯店。",
      "meals": []
    },
    {
      "time": "18:41",
      "backupFor": "18:11",
      "placeId": "strobl-back",
      "title": "150 備班回 Salzburg Hbf",
      "detail": "18:31 前吃完並在 B 站就位，搭備班 18:41→19:44。18:31 後改搭 19:11→20:14。19:01 未就位改 19:40→20:39。",
      "meals": []
    },
    {
      "time": "19:24",
      "endTime": "20:30",
      "title": "回住宿休息",
      "detail": "主班約 19:24 回房，先確認明日行李。",
      "note": "備班約 19:54、20:24 或 20:49 回房，不再採買。",
      "meals": []
    }
  ],
  "2027-05-13": [
    {
      "time": "07:30",
      "title": "Hotel Modus 退房",
      "detail": "Hotel Modus 公開資料列 10:00 退房，早退還匙依訂單。前晚整理行李、查寄物櫃與車票。07:45 離店，拖箱步行約 15 分至 Salzburg Hbf 的 Südtiroler Platz 正門。",
      "meals": []
    },
    {
      "time": "08:00",
      "placeId": "salz-lockers",
      "title": "Salzburg Hbf 寄放行李",
      "detail": "進正門沿月台下方中央通道直走，以 Gleis 6／7 附近為找櫃起點，右側找 WC、候車室及失物招領處，往內找 Schließfächer／Tamburi，不上月台。櫃位、尺寸與空位依現場。預留 20 分，選櫃刷卡、填電郵。兩人都截圖保存 QR、取件碼及櫃號。超過 3 小時按兩個 XXL 估 €16，依含輪尺寸和現價選櫃。若無櫃，僅在已確認退房後可寄取時用飯店休息室寄物箱，提前回飯店取箱。否則留站、不拖箱走石板路。",
      "meals": []
    },
    {
      "time": "08:20",
      "title": "輕裝步行往米拉貝爾花園",
      "detail": "沿 Rainerstraße 往 Mirabellplatz，留 20 分。",
      "note": "寄物較慢就跳過外帶店。若 09:00 才能離站，保留花園和廣場，沿街只拍重點。",
      "meals": []
    },
    {
      "time": "08:40",
      "placeId": "mirabell",
      "title": "米拉貝爾花園",
      "detail": "08:40–09:15 留 35 分逛花園中軸、拍要塞。橘園花園整修預計至 2027 年春，開放範圍看入口公告。" + gardenWalk,
      "note": squareWorks + gardenBypass,
      "meals": []
    },
    {
      "time": "09:25",
      "placeId": "makart",
      "title": bridgeName,
      "detail": "09:25–09:30 抵橋，留 15–20 分拍河岸與老城天際線，含走到購物街。",
      "meals": []
    },
    {
      "time": "09:45",
      "placeId": "getreidegasse",
      "title": "格特萊德街 Getreidegasse",
      "detail": "留 25 分看鐵藝招牌和巷弄，走往 9 號黃屋。",
      "meals": []
    },
    {
      "time": "10:10",
      "placeId": "mozart",
      "title": "莫札特出生地外觀",
      "detail": "拍黃色立面 10 分，不入館。10:20 步行往主教座堂。",
      "meals": []
    },
    {
      "time": "10:30",
      "placeId": "salzburg-dom",
      "title": "薩爾茲堡主教座堂廣場",
      "detail": "留 15 分看外觀，往南側 Kapitelplatz。",
      "meals": []
    },
    {
      "time": "10:45",
      "placeId": "kapitelplatz",
      "title": "Kapitelplatz 金球與要塞",
      "detail": "從廣場取景，不登要塞。",
      "meals": []
    },
    {
      "time": "11:00",
      "placeId": "residenzplatz",
      "title": "主教宮廣場與莫札特廣場",
      "detail": "從 Residenzplatz 依行人指標往 Mozartplatz 莫札特雕像，留 15 分。車站寄箱且自備午餐可留到 11:35。" + mozartWorks,
      "note": stationBypass + "飯店寄箱或要買餐仍以 11:15 為準。" + walkHelp,
      "meals": []
    },
    {
      "time": "11:15",
      "title": "老城多逛 20 分｜買餐或飯店取箱先走",
      "detail": "車站寄箱且自備餐，沿廣場慢逛至 11:35。" + stationWalk + "想外帶才折回 Getreidegasse 11，11:25 前能點餐才買，點餐至結帳留 15 分。",
      "note": "若預期繞路，11:25 從 Residenzplatz 經 Staatsbrücke 回站。飯店寄箱者現在就回去取箱。",
      "meals": [
        "EX-V2"
      ]
    },
    {
      "time": "11:35",
      "placeId": "mozartplatz",
      "title": "離開莫札特廣場，步行回中央車站",
      "detail": "車站寄箱且自備午餐，最晚現在走 Mozartsteg 回站，估 12:15 抵達。",
      "note": "若已點餐，最晚 11:40 取餐離店，再走 30 分回站。行李寄在飯店則 11:15 直接先去取箱。",
      "meals": []
    },
    {
      "time": "12:15",
      "placeId": "salzburg-hbf",
      "title": "Salzburg Hbf 站內午餐｜20 分",
      "detail": "12:15 開始，吃滿 20 分，12:35 吃完。自備或外帶擇一。",
      "note": "再晚優先取箱，先省採買，找好月台再吃，必要時上車後補。",
      "meals": []
    },
    {
      "time": "12:35",
      "placeId": "salz-pickup",
      "title": "原櫃取箱",
      "detail": "回原櫃掃 QR 或輸入 Abholcode，取箱、清點及洗手間共 15 分，最晚 12:50 取好。已在飯店取箱就略過。",
      "meals": []
    },
    {
      "time": "12:50",
      "placeId": "sbShop",
      "title": "Salzburg Hbf 站內 SPAR 採買",
      "detail": "取好箱再去 Südtiroler Platz 1 的 SPAR，兩人輪流看箱。選購、結帳留 25 分，約 13:15 完成。買今晚泡麵配菜、明日兩餐及水，選常溫即食品。",
      "note": "13:00 才取到箱或排隊過長就略過，13:25 停止選購，13:35 前離店。",
      "meals": []
    },
    {
      "time": "13:15",
      "placeId": "salzburg-hbf",
      "title": "站內休息、確認車廂",
      "detail": "採買結束再看 RJX 13161 月台與車廂，找月台留 12 分。13:15 買完可 13:27 就位，距開車尚有 40 分。",
      "note": "13:35 才離開超市就直接上月台，約 13:47 就位。",
      "meals": []
    },
    {
      "time": "14:07",
      "placeId": "salzburg-hbf",
      "title": "RJX 13161 直達 Wien Hbf",
      "detail": "午餐若移到車上，放妥行李後吃備餐 20 分。16:32 到維也納中央車站，出發月台當天核對。若已買舊班次先確認能否改票。",
      "note": "錯過不追 14:11，核票改查 15:07 RJX 11867，17:32 抵達，晚餐可改在車上吃備餐。",
      "meals": []
    },
    {
      "time": "16:32",
      "placeId": "wien-hbf",
      "title": "抵 Wien Hbf｜缺餐才採買",
      "shop": "pronto",
      "detail": "找出口留 13 分，從 Karl-Popper-Straße 出口拖箱走 20 分至 Bloch-Bauer-Promenade 5。已備足餐食就直接入住。缺餐先在 Wien Hbf 買今晚及明日常溫餐（INTERSPAR-pronto），含結帳估 20 分，約 17:25 到飯店，取消公園。",
      "meals": []
    },
    {
      "time": "17:05",
      "title": "B&B 入住",
      "detail": "先備妥訂單和證件。報到、放行李及確認熱水抓 15 分，補齊餐食或有排隊就略過散步。",
      "meals": []
    },
    {
      "time": "17:20",
      "placeId": "zilk",
      "title": "Helmut-Zilk-Park｜選去",
      "detail": "17:30 前安頓好且有體力才去。步行來回留 30 分，散步 15 分，最晚 18:00 往回走，18:15 前回房。",
      "meals": []
    },
    {
      "time": "18:30",
      "title": "房內泡麵晚餐",
      "detail": "備好常溫即食餐，不再出門。",
      "meals": []
    },
    {
      "time": "20:00",
      "title": "整理隔日備餐",
      "detail": "分裝明天午餐、車上晚餐和水，確認西站車次。",
      "meals": []
    }
  ],
  "2027-05-14": [
    {
      "time": "07:00",
      "title": "早餐後離開 B&B",
      "detail": "大行李留房內，不退房。① 從 Bloch-Bauer-Promenade 5 沿步道走約 200 公尺到 Maria-Lassnig-Straße，朝 Karl-Popper-Straße 走，過 D 線軌道後由 Karl-Popper-Straße 入口進 Wien Hbf，預估 07:10。② 沿站內通道往大廳和 Südtiroler Platz，循 U1／Straßenbahn 18 標誌下到地下通道。③ 不用搭 U1，改循 18 路電車標誌到 Tiefgeschoß Straßenbahn，確認車頭往 Burggasse, Stadthalle，途經 Westbahnhof。站內估 10 分，約 07:20 就位，距 07:28 有 8 分。往西站的 18 路先到先搭，別等指定班。",
      "meals": []
    },
    {
      "time": "07:28",
      "title": "18 路先到先搭｜往 Wien Westbahnhof",
      "detail": "07:44 在 Wien Westbahnhof（Neubaugürtel Mitte/Westeingang）下車。循 ÖBB／Bahnsteige 指標找月台約 12 分，07:56 就位，距火車開車 22 分。暫列中央站地下 H 站上、西站 B 站下，請核對看板。",
      "note": "備班 07:34–07:50、07:40–07:56，扣除找月台時間各剩 16、10 分。 電車及找月台合計晚 10 分，三班依序 08:06、08:12、08:18 就位。沒把握上車就不追，改查 09:18。",
      "meals": []
    },
    {
      "time": "08:18",
      "title": "西站 CJX5 直達 Melk",
      "detail": "在 Wien Westbahnhof 上車，暫列 3 月台，車程 63 分。船票要求較早就提早離院。",
      "note": "錯過先核對票種，必要時改票或另購，改搭 09:18–10:21，留 39 分上坡買票。備班才改 11:00–12:00 看修道院重點，12:30 到碼頭，先核船席和報到期限，12:40–13:00 岸上午餐。備班若 11:30 才入內，只走重點，12:00 前出院。",
      "meals": []
    },
    {
      "time": "09:21",
      "title": "Melk Bahnhof 下車",
      "detail": "穿過老城，循 Stift Melk 指標上坡。步行約 10–15 分，含出站找路留 19 分。",
      "note": "備班 10:21 下車。",
      "meals": []
    },
    {
      "time": "09:40",
      "title": "修道院入口與購票",
      "detail": "第一進庭院找 Kassa，預留 20 分買票、洗手間及確認入口。散客自行參觀，10:00 是規劃時間。 圖書館修復期間部分開放，依現場動線。",
      "note": "備班約 10:40 抵達。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "梅爾克修道院入內｜90 分",
      "detail": "主班 10:00–11:30 看博物館、大理石廳、觀景露台、圖書館開放區與教堂。室內禁止拍照，露台依標示。11:20 往出口。",
      "note": "備班才改 11:00–12:00，不另排導覽或花園。",
      "meals": []
    },
    {
      "time": "11:30",
      "title": "主班離院，步行至 Hafenspitz",
      "detail": "沿老城步行區下坡，過綠色升降橋，循 Fährstraße 往多瑙河碼頭。步行留 30 分，不繞路購物。",
      "note": "備班最晚 12:00 離院。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "確認 DDSG 碼頭與船席",
      "detail": "導航 Kolomaniau 1，Melk/Hafenspitz。找 Donaustation 9A／9B，留 10 分核對當日船席與登船時間。",
      "note": "備班約 12:30 到，先辦報到。",
      "meals": []
    },
    {
      "time": "12:10",
      "title": "岸上自備午餐｜20 分",
      "detail": "吃 5/13 在 Salzburg Hbf 的 SPAR 預買或 Wien Hbf 補買的簡餐。12:30 吃完，至報到留 15 分。DDSG 船上不吃自帶餐飲。",
      "note": "備班正常 12:40–13:00 吃。預留 10 分回隊伍，最晚 12:45 開吃（用餐也會多花 10 分則 12:35）。若來不及，改買船餐，另計費。",
      "meals": []
    },
    {
      "time": "12:45",
      "title": "碼頭報到目標",
      "detail": "12:45 是主班自訂目標。辦妥且尚未開放登船才在碼頭旁看河景，13:15 前回候船區，不再走回老城。",
      "note": "若已知停航，步行回 Melk Bahnhof，核票後可查 CJX5 13:40–14:42 或 14:40–15:42 直達維也納西站。備班抵達就報到，兩案都依船票規定提前。",
      "meals": []
    },
    {
      "time": "13:50",
      "title": "DDSG 瓦豪河谷遊船",
      "detail": "MS Dürnstein 13:50–15:30 到 Krems/Stein，途中看杜倫施坦藍塔，不換船。",
      "note": "錯過先問能否改搭 MS Austria 14:35–16:25，核餘位、票差與改票規則。",
      "meals": []
    },
    {
      "time": "15:30",
      "meals": [],
      "title": "Krems/Stein 下船",
      "detail": "直達 Krems Bahnhof 步行留 45 分，下船找月台另留 15 分。搭 17:52 且 15:40 已離船、體力足才繞行 Steiner Tor 城門，步行估 40 分，16:20 看城門和 Obere Landstraße 街景。16:40 前動身去車站，含找月台估 30 分，約 17:10 就位。",
      "note": "晚靠、下雨或想早回就直走車站。",
    },
    {
      "time": "16:30",
      "meals": [],
      "title": "Krems/Donau Bahnhof 到站目標",
      "detail": "直接回站約 16:30 就位。繞看城門則約 17:10 到月台，搭 17:52。",
      "note": "16:30 已在正確月台且票種允許，可提早回城。備船 16:25 才靠岸，約 17:25 到站，不追 17:22，搭 17:52。"
    },
    {
      "time": "16:52",
      "backupFor": "17:52",
      "title": "REX4 提早回城｜有彈性票才搭",
      "detail": "16:42 前已就位才搭 16:52–17:53，17:15 在車上吃備餐 20 分。Spittelau 下車，走到 Heiligenstädter Straße 轉 D 電車 18:10–18:46 到 Wien Hbf Ost（Karl-Popper-Straße）。也可搭 17:22–18:26，接 18:40–19:15 的 D 電車。已上車就跳過原班。",
      "meals": []
    },
    {
      "time": "17:52",
      "meals": [],
      "title": "REX4 2855 往 Wien Spittelau｜原定班次",
      "detail": "17:52–18:53 往 Wien Franz-Josefs-Bahnhof，在 Spittelau 提前下車。",
      "note": "錯過核票改 18:22–19:26，接 19:41–20:13 的 D 電車至 Hbf Ost。"
    },
    {
      "time": "17:55",
      "title": "回維也納列車自備晚餐",
      "detail": "17:52 上車，放好隨身物品再用餐。只吃一次，收好餐點再下車。",
      "note": "搭 16:52 可 17:15 吃，搭 17:22 可 17:40 吃，搭 18:22 就 18:25 吃。",
      "meals": []
    },
    {
      "time": "18:53",
      "meals": [],
      "title": "原班抵 Spittelau，轉 D 電車",
      "detail": "18:53 下車，經大廳循 Heiligenstädter Straße 出口，依行人號誌過街找 D 往 Absberggasse，留 10 分找站。別搭往 Nußdorf 的反向車。搭 19:11–19:45 直達 Hauptbahnhof Ost（Karl-Popper-Straße）。下車沿 Karl-Popper-Straße 往南，再轉往 Bloch-Bauer-Promenade 5，約 480 公尺，含找路留 10–12 分。",
      "note": "備 19:14–19:48、19:18–19:52。若下火車就知道電車停駛，改搭 U4 往 Hütteldorf 19:05–19:16 到 Karlsplatz，換 U1 往南 19:29–19:32 到 Südtiroler Platz／Hauptbahnhof，步行 20 分回房。晚到查下一班，不追車。"
    },
    {
      "time": "19:57",
      "meals": [],
      "title": "回到 B&B",
      "detail": "19:45 下電車，步行約 12 分回房，整理退稅物品後早休。",
      "note": "改搭較晚班次就直接回房，目標 20:45 前抵達。"
    }
  ],
  "2027-05-15": [
    {
      "time": "07:10",
      "title": "退房整理",
      "detail": "前晚先辦線上報到（如可用），備妥護照、機票、早餐、退稅品及單據。行李仍走人工託運。檢查託運和手提行李，不帶肉製品或新鮮水果返台。",
      "meals": []
    },
    {
      "time": "07:30",
      "title": "離店步行至 Wien Hbf",
      "detail": "早餐後從 Bloch-Bauer-Promenade 5 經 Maria-Lassnig-Straße、Karl-Popper-Straße 入站，跟 Bahnsteige 指標，今天不用下到電車站。拖箱 20 分，07:50 到站，找月台留 15 分，08:05 就位，餘 18 分。若鐵路停駛查 Hbf Süd 的 VAB1，另購票。",
      "meals": []
    },
    {
      "time": "08:05",
      "title": "機場列車月台就位",
      "detail": "看 Flughafen Wien 方向，至少提早 10 分到正確月台。",
      "note": "08:13 未就位就改搭下一班。",
      "meals": []
    },
    {
      "time": "08:23",
      "title": "REX7 直達機場",
      "detail": "主班 08:23–08:45 暫列 10C–E。改車重看月台與票種。",
      "note": "備班 08:42–08:57 RJ 655 暫列 6C–E、08:53–09:15 REX7 暫列 9A–B。再晚查 09:13–09:27 IC 543，約 09:42 才到 T3。",
      "meals": []
    },
    {
      "time": "08:45",
      "title": "機場站下車｜主班",
      "detail": "搭電梯、依 Departures 指標步行至 T3，留 15 分。",
      "note": "兩班備車準點約 09:12、09:30 到 T3。",
      "meals": []
    },
    {
      "time": "09:00",
      "title": "第三航廈 T3｜託運品 DEV 選辦",
      "detail": "自助機須掃描護照與登機證。只在免排隊、可於 15 分內完成時辦理。託運前用 DEV WiFi 或自助機驗證，保留商品供查驗。可選退卡就不排現金。手提品須過安檢後驗證，此行不預留。",
      "note": "未取得登機證或 09:05 後才到就直接找地勤。",
      "meals": []
    },
    {
      "time": "09:15",
      "title": "結束退稅，前往 T3 出境大廳",
      "detail": "到 Level 1 看 BR66 報到資訊，若尚未顯示就先問地勤。找櫃與備證件估 5 分。",
      "note": "09:20 停辦退稅。若仍在查驗，向人員說明班機時間並遵從指示。放棄驗證可能無法退款。抵達較晚不要等到整點才行動。",
      "meals": []
    },
    {
      "time": "09:30",
      "title": "BR66 找長榮地勤辦人工託運",
      "detail": `${vieDesk}備妥護照與機票，開櫃即辦，交運後直接安檢、出境。`,
      "meals": []
    },
    {
      "time": "10:10",
      "backupFor": "09:30",
      "title": "尚未交運時求助",
      "detail": "交運後直接前往安檢，不必等到 10:10。未交運先找地勤，安檢壅塞可問付費 FastTrack，不含證照查驗。",
      "meals": []
    },
    {
      "time": "11:30",
      "title": "登機門最晚規劃目標",
      "detail": "11:30 人工服務截止。行程目標是在此之前已通過安檢、出境並到登機門，依登機證和現場廣播提早就位。",
      "meals": []
    },
    {
      "time": "11:35",
      "title": "午餐｜登機優先",
      "detail": "只在已到登機門、登機前至少還有 30 分鐘且允許飲食時吃預備餐 20 分。勿離開排隊，時間不夠就等機上供餐。晚餐依機組安排。",
      "meals": []
    },
    {
      "time": BR66.depart,
      "title": "長榮 BR66 維也納 T3 起飛｜原表定，待複核",
      "detail": `${BR66.line}（當地時間）。直飛 ${BR66.duration}，當天核對長榮動態與機場螢幕。`,
      "meals": []
    }
  ],
  "2027-05-16": [
    {
      "time": BR66.arrive,
      "title": "BR66 抵達桃園 T2｜原表定，待複核",
      "detail": "5/16 查桃園抵達看板與行李轉盤。下機入境約 35 分、領箱約 35 分、通關步行至機捷約 20 分。",
      "meals": []
    },
    {
      "time": "07:05",
      "title": "提領行李、準備返家",
      "detail": "預計 07:05–07:40 等行李。機上剩餘餐食勿帶下機。肉製品和新鮮水果勿帶入境，不確定的食品主動申報檢疫。領齊後通關，依機場捷運指標下樓。晚出關就順延搭車。",
      "meals": []
    },
    {
      "time": "08:00",
      "endTime": "08:30",
      "title": "A13 機捷返家｜抵站估時",
      "detail": "預估 08:00–08:30 抵站。通關後直接往 A13，不必等固定時刻。往台北車站看北上直達或普通車，往高鐵桃園看老街溪方向並確認停 A18。依返家目的地與當日看板選車，5/13 複查，五月逐班待確認。機捷中斷看 T2 客運區，1819 回台北、5089 往高鐵桃園，核對方向與當日班次。午晚餐自理。",
      "meals": []
    }
  ]
};

// Both lake routes share the same mountain morning.
const directReturnAfternoon = [
    {
      "time": "12:30",
      "title": "聖吉爾根湖岸與老街",
      "detail": "湖濱到聖吉爾根的 Mozartplatz 約可逛 90 分。晚出門版 13:00 開始，仍有 60 分。天氣差就近室內休息。",
      "meals": []
    },
    {
      "time": "14:00",
      "title": "走回 St. Gilgen Busbahnhof",
      "detail": "步行 15 分、找站 10 分，14:25 就位。熟路可 14:15 離開，14:40 就位餘 24 分。晚下山先減老街時間。",
      "meals": []
    },
    {
      "time": "15:04",
      "title": "150 直返薩爾茲堡",
      "detail": "15:56 到 Salzburg Hbf。無需搭 546。",
      "note": "錯過改 15:34 → 16:26 或 16:04 → 16:56，當天複查。",
      "meals": []
    },
    {
      "time": "16:45",
      "title": "Hotel Modus 休息",
      "detail": "從總站步行約 10 分，主班約 16:06 回房。",
      "note": "16:45 是休息目標，第二備班約 17:06 回房。",
      "meals": []
    },
    {
      "time": "18:00",
      "title": "住宿自備晚餐",
      "detail": "前晚分裝 D15 採買的常溫餐，選擇在回房路上外帶就不重複用餐。確認翌日行程及行李。",
      "meals": []
    }
  ];

export const HOURLY_ALTERNATE = [
  {
    "time": "09:05",
    "title": "Hotel Modus 雨備出發",
    "detail": "步行留 20–25 分，雨勢大直接往自然博物館。先核對已購票券退改。",
    "meals": []
  },
  {
    "time": "09:30",
    "title": "米拉貝爾花園",
    "detail": "花園走約 30 分，10:00 前往自然博物館，步行 20 分、入場排隊 10 分。",
    "note": "大雨跳過花園。Makartplatz 通行不便時，從花園西側走 Müllner Steg 過河，沿老城側河岸往自然博物館。",
    "meals": []
  },
  {
    "time": "10:30",
    "title": "Haus der Natur",
    "detail": "一般 09:00–17:00，特殊閉館另查。逛到 11:55，留 20 分步行到糧食街。",
    "meals": []
  },
  {
    "time": "12:15",
    "title": "糧食街午餐",
    "detail": "內用 60 分加排隊、點餐及結帳，約 14:10 吃完，步行 10 分。",
    "note": "延誤先順延出生地。",
    "meals": []
  },
  {
    "time": "14:50",
    "title": "莫札特出生地",
    "detail": "參觀約 60 分，15:50 起散步至大教堂外觀。特殊閉館改逛老街。",
    "meals": []
  },
  {
    "time": "18:00",
    "title": "教堂廣場出發",
    "detail": "沿河步行 25–35 分，雨大提早出發。若改在老城吃飯，先取消原訂位。",
    "meals": []
  },
  {
    "time": "18:45",
    "title": "Bärenwirt",
    "detail": "只在雨備版安排，訂 Müllner Hauptstraße 8 原店，勿選 Waagplatz。約 20:25 吃完，走 25–30 分回 Modus。",
    "meals": [
      "EX-S1"
    ]
  }
];

export const ALTERNATE_SALZBURG_BLOCKS = [
  {
    "text": "雨備才走老城，停用國王湖、鹽礦和當晚泡麵。已買鹽礦個人網購票不能退換，改走整天雨備前先評估票款及餐廳訂位。僅遊船停駛且交通正常，留在湖岸後照原案搭 840 到鹽礦。",
    "sources": []
  }
];

export const HOURLY_KARLOVY_VARY = [
  {
    "time": "07:00",
    "title": "離店",
    "detail": "帶好前晚買的午晚餐。I. P. Pavlova 搭 C 線往 Letňany 三站至 Florenc，一月樣本車程約 4 分，含走路、候車、出站、找月台及驗票共抓 49 分。前晚查 PID 施工，出站循 ÚAN Florenc 指標，看即時看板找月台，沒有固定月台。",
    "meals": []
  },
  {
    "time": "08:30",
    "title": "RegioJet 去程候選",
    "detail": "3/5 同週五樣本 08:30 從 Praha ÚAN Florenc 出發，10:45 抵 Karlovy Vary Terminál。5/7 班次與站點待確認，雙程都有票才切換。",
    "meals": []
  },
  {
    "time": "10:45",
    "title": "Karlovy Vary Terminál｜預估抵達",
    "detail": "先認好回程站。從 Terminál 經 Tržnice 往 Thermal 飯店，沿河到磨坊迴廊，步行估 25–30 分。Tržnice 是另一站，以實際票面為準。",
    "meals": []
  },
  {
    "time": "11:00",
    "title": "沿河走往磨坊溫泉迴廊",
    "detail": "估 11:10–11:15 抵達，午餐前留 30–35 分賞景拍照。",
    "note": "若客運晚到，午餐後再續逛。",
    "meals": []
  },
  {
    "time": "11:45",
    "title": "溫泉區自備午餐",
    "detail": "自備吃 20 分。12:05–13:00 沿河經市場迴廊往熱泉迴廊，含步行 10–15 分。",
    "note": "晚到先略過咖啡。",
    "meals": []
  },
  {
    "time": "13:00",
    "title": "熱泉迴廊",
    "detail": "看開放區域約 10 分，13:10 沿河步行往 Pupp，留 15–20 分找店。遇改道直接回站。",
    "meals": []
  },
  {
    "time": "13:30",
    "title": "Café Pupp",
    "detail": "只喝咖啡或吃點心，含點餐和結帳留 45 分。13:40 未入座或無法準時結帳就略過，14:25 前離開。",
    "note": "等餐若多花 10 分就少坐 10 分。",
    "meals": []
  },
  {
    "time": "14:25",
    "title": "步行回 Karlovy Vary Terminál",
    "detail": "沿河原路經磨坊迴廊、Thermal、Tržnice 回到票面車站。步行估 40 分，找月台和驗票再留 20 分。15:30 仍未到站就立刻查改票與空位。",
    "meals": []
  },
  {
    "time": "16:00",
    "title": "RegioJet 回程候選",
    "detail": "3/5 同週五樣本從 Terminál 出發，16:00→18:15 抵 Praha ÚAN Florenc。5/7 班次及站點待確認。",
    "note": "備班 17:00→19:15，改搭須先確認票和座位，無位就查下一班。",
    "meals": []
  },
  {
    "time": "17:30",
    "title": "回程自備晚餐",
    "detail": "車上允許才吃，否則約 18:15 抵 Florenc 後吃。",
    "note": "若改搭 17:00，優先 16:15 在 Terminál 吃完再上車，已用餐就略過。",
    "meals": []
  },
  {
    "time": "18:15",
    "title": "Florenc 轉地鐵 C｜預估抵達",
    "detail": "先查 5/6 啟用的 24 小時票，已過期就先補票。留至少 15 分走到地鐵站與候車，搭 C 線往 Háje 至 I. P. Pavlova，未吃晚餐者另留 20 分。隔天 07:40 退房。",
    "note": "備班約 19:15 抵達。",
    "meals": []
  }
];

export const KARLOVY_VARY_BLOCKS = [
  {
    "text": "3/5 同週五樣本，5/7 的 08:30 去、16:00 回及 17:00 備班均待確認。雙程有票再取消市區訂位，當天放棄新世界巷、PHO 100、火藥塔、市民會館及帝國咖啡廳。5/6 先買 5/7 午晚餐和 5/8–9 常溫餐。聯絡 Faber，確認 5/8 提前寄箱、自助鑰匙盒密碼及最早入房時間。客運另估每人 €22，5/7 票價待確認，旅費總額未扣市區餐費。",
    "sources": [
      {"name": "RegioJet 往返查票", "url": "https://regiojet.com/"},
      {"name": "布拉格 PID 改道", "url": "https://pid.cz/en/changes/"}
    ]
  }
];

const kv = {
  "title": "卡羅維瓦利溫泉小鎮",
  "summary": [
    "07:00",
    "Florenc ↔ Karlovy Vary",
    KARLOVY_VARY_BLOCKS[0].text,
    "往返巴士與 PID 市區班次待確認"
  ]
};
const rain = {
  "title": "薩爾茲堡雨天備案",
  "summary": [
    "09:05",
    "Hotel Modus → 老城",
    "09:05 離店，10:30 自然博物館，12:15 午餐，14:50 莫札特出生地，18:00 步行赴 18:45 晚餐。",
    "規劃時間"
  ]
};

export function resolveDay(position, state = {}) {
  const { id, day, weekday } = DAYS[position];
  const bodyIndex = state.swapped && [16, 17].includes(position) ? 33 - position : position;
  const body = DAYS[bodyIndex];
  const result = { ...body, id, day, weekday, bodyIndex, schedule: HOURLY[body.id], plan: bodyIndex };
  if (bodyIndex === 11 && state.karlovyVary) {
    result.earlyShopping = true;
    result.summary = [...body.summary];
    result.summary[2] = '15:50 到天文鐘，16:00 看報時，16:05 先走往 Palladium 備餐，17:45 乾拌麵晚餐。';
    result.schedule = result.schedule.map(slot => {
      if (slot.time === '15:15') return { ...slot, detail: '15:50 前到天文鐘找位置，看完 16:00 報時於 16:05 動身，步行 20 分到 Náměstí Republiky 旁的 Palladium。' };
      if (slot.time === '16:25') return {
        ...slot, placeId: 'albert', title: 'Palladium 採買後往 Karlín',
        detail: '地下二樓 Albert，買 5/7 備餐及 5/8–9 常溫餐，確認效期至 5/9 下午。購物結帳共 25 分，16:50 往地鐵站，確認 24 小時票已生效，搭 B 線往 Černý Most 至 Křižíkova。排隊太長先去 Sugo，晚餐後取消夜拍，回房前補買。',
      };
      return slot;
    });
  }
  if (bodyIndex === 12 && state.karlovyVary) {
    Object.assign(result, kv, { city: '卡羅維瓦利', plan: 22, schedule: HOURLY_KARLOVY_VARY, blocks: KARLOVY_VARY_BLOCKS });
  }
  if (bodyIndex === 15 && state.alternate) {
    Object.assign(result, rain, { plan: 23, city: '薩爾茲堡', schedule: HOURLY_ALTERNATE, blocks: ALTERNATE_SALZBURG_BLOCKS });
  }
  if (bodyIndex === 17 && !(state.lakeCruise ?? true)) {
    result.plan = 24;
    result.blocks = [{ ...body.blocks[0], text: '直返備案不搭船。有效住宿交通票涵蓋 150，纜車另付。若確定纜車開放，可 09:05 離店、09:45 搭車，依下方晚出門版調整。' }];
    result.title = '十二角峰纜車與聖吉爾根湖畔｜直返備案';
    const morningNotes = {
      '08:35': '確認不搭船且纜車營運，才可改 09:05 離店。',
      '09:15': '晚出門版只搭 09:45，以下至湖畔順延 30 分。',
      '10:08': '直返晚出門版 10:38 到站，走到纜車站及購票各留 10 分。',
      '10:28': '晚出門版 10:58 為上山目標。',
      '10:39': '晚出門版 11:09–11:54 看景。',
      '11:24': '晚出門版 11:54–12:14 午餐。',
      '11:44': '晚出門版 12:14 開始等下山纜車，約 12:45 到湖邊。',
    };
    result.schedule = [...result.schedule.filter(slot => slot.time <= '12:15').map(slot => ({
      ...slot,
      title: slot.time === '12:15' ? '聖吉爾根湖畔｜直返' : slot.title,
      note: [slot.time === '12:15' ? null : slot.note, morningNotes[slot.time]].filter(Boolean).join(' '),
      detail: slot.time === '12:15'
        ? '直返版不搭船。晚出門版約 12:45 到湖邊，先查往 Salzburg Hbf 的 150，晚下山就縮短老街。'
        : slot.time === '10:08' ? '步行與購票預留 20 分，10:28 為上山目標。排隊久先縮短自由觀景。'
        : slot.detail,
    })), ...directReturnAfternoon];
    result.summary = ['09:15', '聖吉爾根 → 十二角峰 → 湖畔老街 → 薩爾茲堡',
      '08:35 出門，09:15 搭 150，按 10:08 抵達。14:00 回站，15:04 直返，15:56 抵總站。',
      '纜車營運待確認，直返已扣除船票預算'];
  }
  if (state.swapped && [16, 17].includes(position)) {
    result.summary = [...result.summary];
    result.summary[3] = '已換日・' + result.summary[3];
    const nextDay = position === 16
      ? '分裝明天哈修塔特的午晚餐及水，備好渡船現金，複查天氣與班次。'
      : '明天退房逛老城，確認車站寄物櫃與取件方式，整理行李。';
    result.schedule = result.schedule.map((slot, index, slots) => index !== slots.length - 1 ? slot : {
      ...slot,
      detail: slot.detail.replace(/先分裝明日午晚餐及水，核對湖區天氣。|先確認明日行李。|確認翌日行程及行李。/, nextDay),
    });
    result.blocks = result.blocks.map(block => ({
      ...block,
      sources: block.sources.map(source => ({
        ...source,
        url: source.url.replace(/date=1[12]\.05\.2027/, 'date=' + id.slice(-2) + '.05.2027'),
      })),
    }));
  }
  // Search and the connection tools need the full set of choices. Only the
  // selected route belongs on the timeline, including after a day swap.
  result.schedule = withMealTiming(result.plan, result.schedule).map(slot => {
    const rule = cutoffs[result.plan]?.find(item => item.slot === slot.time);
    const notes = [slot.note, rule && `【${rule.cutoff} 應變】${rule.action}`].filter(Boolean);
    return { ...slot, notes, primary: slot.detail, detail: [slot.detail, ...notes].join(' ') };
  });
  result.timeline = result.schedule.filter(slot => !slot.backupFor).map(slot => ({
    ...slot,
    detail: slot.primary,
    alternatives: result.schedule.filter(other => other.backupFor === slot.time),
  }));
  result.meals = result.timeline.flatMap(slot => slot.meals);
  return result;
}
