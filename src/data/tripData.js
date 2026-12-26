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
      "23:35",
      "桃園 T2 → 維也納",
      "19:15 到航廈，先查櫃檯開放時間。",
      "BR65 已列班・航廈依票面"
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
        "text": "11:25 還沒寄好就縮短教堂停留，必要時直赴午餐。第一段 7 日票無法涵蓋回訪，另查市區票。",
        "sources": [
          {
            "name": "維也納交通公告",
            "url": "https://www.wien.info/en/travel-info/arrival-departure/airport-to-center/important-information-for-airport-travellers-2026-2027-1118558"
          },
          {
            "name": "住宿合作寄存",
            "url": "https://help.smartments.com/hc/de/articles/36189934294173-Fr%C3%BCheres-Einchecken-und-Gep%C3%A4ckaufbewahrung"
          },
          {
            "name": "維也納七日票",
            "url": "https://www.wienerlinien.at/de/7-tage-wien"
          }
        ]
      }
    ],
    "summary": [
      "07:05",
      "機場 → Wien Hbf → 老城",
      "寄物後看教堂外觀，12:50 午餐，13:45 教堂入內，14:35 霍夫堡。",
      "BR65、RJ752 已列班・入境後選車"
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
    "title": "美泉宮短版、凱旋門坡頂與 Café Gloriette",
    "city": "維也納",
    "stay": "V1",
    "blocks": [
      {
        "text": "10:00 入宮時段待確認，選 State Apartments。前晚備三明治。雨天或路滑就留在平地，改吃備餐。坡頂咖啡廳等 20 分仍未入座就改吃備餐。15:20 後到市場略過購物，直接搭 U1 去晚餐區。準時才選購物街或 STEFFL，兩者擇一。",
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
            "name": "STEFFL｜Jellycat 樓層",
            "url": "https://www.steffl-vienna.at/en/brands/jellycat"
          }
        ]
      }
    ],
    "summary": [
      "08:15",
      "美泉宮短版 → 凱旋門坡頂 → U4 → 納許市場 → 市政廳",
      "08:15 出門，10:00 入宮，12:00 Café Gloriette 輕食，預計 14:35 搭 U4，納許市場後可選 STEFFL，17:45 晚餐。",
      "入場時段待確認・午餐現場候位"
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
    "title": "美景宮、國家圖書館與金色大廳",
    "city": "維也納",
    "stay": "V1",
    "blocks": [
      {
        "text": "圖書館找 Josefsplatz 入口。14:45 還沒入場就看外觀，保留晚餐及寄衣時間。",
        "sources": []
      }
    ],
    "summary": [
      "09:30",
      "上美景宮 → 國家圖書館 → Musikverein",
      "14:20 大廳入內，17:00 外帶，19:00 到場，20:15–22:05 音樂會。",
      "場次已公布・票況待確認"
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
        "text": "前晚備午餐，車上吃。14:35 還沒寄好就跳過市場。記下 BKK 72 小時票起算分鐘，5/2 同時到期。",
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
      "08:15 退房，08:30 離店，09:40–12:29 直達，Kelenföld 不下車。",
      "指定日已列班・票價及座位待確認"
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
        "text": "先備妥隔日常溫餐及點心。查池區維護。先吃午餐再走公園，兩座音樂建築都只看外觀。晚餐後步行回房。",
        "sources": []
      }
    ],
    "summary": [
      "07:55",
      "溫泉 → Paprika → 音樂之家 → 城堡 → 英雄廣場 → Opera",
      "10:40 更衣，12:00 午餐，18:15 晚餐。",
      "浴場開放與餐位待確認"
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
        "text": "前晚買好兩份備餐。確認勞動節 16 號公車改道、Cabrio 與備案 Marumba 營業，先認船票碼頭編號。",
        "sources": []
      }
    ],
    "summary": [
      "06:05",
      "漁人堡 → 城堡山 → 16 號公車 → Cabrio → Deák → 夜船",
      "10:40 離開城堡，12:30 午餐，16:45 自備晚餐，最晚 17:40 動身，18:40 到碼頭。",
      "20:00 已列船班・假日公車與午餐待確認"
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
        "text": "先確認 BKK 票效期與 Hungarikum 線上訂位。市集沒開可晚出門。",
        "sources": []
      }
    ],
    "summary": [
      "09:00",
      "Szimpla → 煙草街外觀 → 聖殿 → 鞋履 → 國會 → Batthyány tér",
      "10:30 往 Astoria，14:10 聖殿，最晚 17:15 離開對岸。",
      "市集、聖殿開放與餐位待確認"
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
      "07:50 退房，08:05 離店，09:30 → 16:23，前晚備車上餐及晚餐備糧，入住後早睡。",
      "指定日已列班・票價及座位待確認"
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
        "text": "先存老城橋塔的離線地圖，從老城往小城方向自行拍照。午餐後搭 22 號電車到國家劇院，河畔休息不爬坡。",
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
      "07:00 離店，07:30 查理大橋自行拍照，12:00 內用午餐，午後自由休息，17:00 晚餐。",
      "電車路線與餐廳座位待確認"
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
        "text": "先查禮拜和入口，教堂排太久就縮短舊皇宮，11:10 黃金巷、11:50 往午餐店，雨天略過南花園。",
        "sources": []
      }
    ],
    "summary": [
      "07:50",
      "城堡 → 黃金巷 → 南花園 → 小城廣場",
      "07:50 出門，12:30 Kuchyň 午餐後視開放狀況短走，16:30 下坡，搭 22 回住宿區買晚餐。",
      "花園開放待確認"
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
        "text": "15:40 先查票。若 5/3 16:40 啟用，今天 16:40 到期。搭車前先讓接續票生效。",
        "sources": [
          {
            "name": "PID 手機票",
            "url": "https://pid.cz/en/travel-information/airport-and-stations/"
          }
        ]
      }
    ],
    "summary": [
      "09:30",
      "高堡 → 天文鐘 → Karlín → 十字軍廣場",
      "15:40 檢查交通票，16:25 從天文鐘直赴 Karlín，17:45 晚餐，19:50 前結帳。",
      "規劃時間"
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
        "text": "不繞山坡。若改溫泉鎮，先處理市區餐廳訂位。",
        "sources": []
      }
    ],
    "summary": [
      "08:25",
      "新世界巷 → Smíchov → 火藥塔 → 市民會館",
      "08:25 出門，09:55 動身去午餐。13:30 Albert 採買，保留火藥塔，17:30 帝國咖啡廳待訂。",
      "咖啡廳訂位待確認"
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
        "text": "5/8 捷克假日，5/7 先買早餐和兩日常溫午餐。提前約好 Pension Faber 寄物與交鑰匙。晚到優先吃飯，只看城堡庭院及斗篷橋。",
        "sources": [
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
      "07:30 退房，07:45 離店，08:30 前到站。IC 533 直達 09:20–11:49，拖箱步行至 Faber。",
      "指定日已列班・票價及座位待確認"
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
        "text": "5/9 預計 10:00 前退房，以訂單為準。10:30 帶箱往 AN，若票面是 Špičák 就改走票面站點。兩段分票。認明 Wissensturm，預留至少 80 分鐘取箱、午餐和轉車。延誤先查票種，ÖBB 與 WESTbahn 不保證互通。晚到先採買，花園及啤酒館可略。",
        "sources": [
          {
            "name": "FlixBus 路線頁",
            "url": "https://www.flixbus.com/bus-routes/bus-cesky-krumlov-linz"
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
      "08:00 早餐，08:40 晨拍，09:40 開始退房，10:30 拖箱往 AN。FlixBus 11:45–13:00，13:30 林茲午餐，WESTbahn WB732 15:26–16:38。",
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
        "text": "840 住宿票只到國界。自備簡餐，取消湖魚午餐。船約每半小時一班，已購票仍需排隊。若 09:30 仍未上船，留在岸邊。",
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
      "06:30 出門，07:10 搭 840，09:00 優先上船，10:35 排回船。13:26 往鹽礦，早班 12:56、備班 13:56，16:15 報到，16:30 場待確認，早回 18:22，保留 19:22。",
      "840 與船班間隔已公布・實際開船及鹽礦場次待確認"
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
        "text": "帶歐元現金、午餐、常溫外帶晚餐和住宿交通票。火車、單程渡船及 544／541 另核票。停航查 541 去程，回程從村南 Lahn 搭車。",
        "sources": [
          {
            "name": "150 平日表",
            "url": "https://salzburg-verkehr.at/wp-content/uploads/2026/11/Buchseite-93-150-M-j27-10-1.pdf"
          },
          {
            "name": "ÖBB 170 表",
            "url": "https://www.oebb.at/de/dam/jcr:1d1c904f-9daf-475f-b7fc-af65df29c3c5/170.pdf"
          },
          {
            "name": "車站往村",
            "url": "https://hallstattschifffahrt.at/uploads/downloads/Fahrplan-Bahnhof-2027.pdf"
          },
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
      "06:20 離店，07:15 出發，10:04 REX70 3410，11:00 優先進村、12:00 備船，17:03 搭 544，17:50 Bad Ischl 外帶晚餐，150 主班 18:24，備 18:54／19:24。",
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
        "text": "有效住宿交通票涵蓋 150 與 546。纜車和船另付。前晚查天氣及營運，備好簡餐。船班沿用 2026 年五月平日表試算，2027 待確認。若無船，從聖吉爾根搭 150 直返。",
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
      "08:35 出門，09:15 搭 150，13:30 或 15:00 搭船（待確認），17:15 搭 546，18:41 轉 150。",
      "公車平日表已列・纜車營運與船班待確認"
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
        "text": "車站寄物後輕裝逛老城。午餐晚就改隨身備餐，11:55 前離開。取箱後在 Salzburg Hbf 買兩日餐食，抵維也納直接入住。",
        "sources": []
      }
    ],
    "summary": [
      "14:07",
      "Salzburg Hbf 寄物 → 老城 → Salzburg Hbf 取箱與採買 → Wien Hbf → B&B → 公園選去 → B&B",
      "07:30 退房，07:45 離店，11:15 老城外帶，RJX 13161 14:07–16:32，17:05 入住，18:30 房內泡麵。",
      "指定日已列班・票價及座位待確認"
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
        "text": "午晚餐前晚買好，大行李留飯店。中央車站搭電車，西站才搭火車。10:00 入內，11:30 離開修道院，12:10 在岸上吃自備午餐。",
        "sources": []
      }
    ],
    "summary": [
      "08:18",
      "Wien Westbahnhof → Melk → Krems/Stein → Spittelau",
      "07:00 離店，07:28 搭 18 路（備 07:34、07:40），西站 08:18–09:21 直達 Melk。10:00–11:30 修道院入內，12:45 到碼頭報到，13:50–15:30 搭船，17:52 火車回城。",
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
        "text": "先查機場直達列車與下一班。VAB1 另購票，若改搭巴士要另查車程並提前離店。",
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
      "Wien Hbf → Flughafen Wien → 桃園",
      "07:10 退房，07:30 離店，08:23 REX7 直達，備 08:42／08:53。預計 09:00 到 T3，09:05 後或需排隊就略過退稅，09:20 停止辦理，09:30 人工託運。11:30 到登機門。",
      "機場列車與 BR66 已列班・出發前複查，月台及櫃檯待當天確認"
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
      "06:30",
      "桃園 T2 → 機捷 A13",
      "06:30 落地，領箱後 09:15 前往機捷。",
      "機捷與返家接續待確認"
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
    "info": "已訂，附小廚房與洗衣設備。先到 Wien Hbf 地下層（Gleis 1/2 方向 Schließfächer）寄物，下午自助入住。smartments 列有小廚房，入住先核對煮水器具。",
    "city": "維也納",
    "station": "Wien Hbf",
    "walk": "中央車站步行約 3 分",
    "origin": "Wien Hauptbahnhof",
    "destination": "smartments Wien Hauptbahnhof",
    "bookingTip": "已確認訂房（3 晚實付 NT$8,065＋到店城市稅 €9.98）！出發前留意自助入住密碼信件／Hotelbird App 通知，4/26 早上抵站先用 Wien Hbf 寄物櫃。",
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
    "info": "從 Keleti 搭 M2 一站，拖箱含下車買票留 35–40 分，寄物到 Dohány utca 64 正門內的 24 小時櫃檯。前往 Nyugati 搭車約 12 分。The Honest 公共區有茶水，能否供泡麵用沸水待問，寄物時先確認。",
    "city": "布達佩斯",
    "station": "Blaha Lujza tér",
    "walk": "步行約 3 分",
    "origin": "Blaha Lujza tér Budapest",
    "destination": "The Honest Budapest",
    "bookingTip": "已選定此間！離 M2 紅線 Blaha Lujza tér 僅 3 分鐘，往返 Keleti 火車站完全免計程車；入住時另現場支付布達佩斯城市稅（約 4%）。",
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
    "info": "已訂。C 線往 Háje 兩站到 I. P. Pavlova，前往 Florenc 是反向三站。Hotel Legie 訂房平台問答提到可借壺，出發前先詢問並預留，數量未保證。",
    "city": "布拉格",
    "station": "I. P. Pavlova（C 線地鐵＆22 號觀光電車）",
    "walk": "從地鐵站步行約 1 分",
    "origin": "I. P. Pavlova Metro Station, Prague",
    "destination": "Hotel Legie, Sokolská 33, Prague",
    "bookingTip": "已確認訂房（5 晚 €338.75 ≈ NT$11,856，現場另付城市稅 50 CZK／人／晚）！出發前已備註面中庭安靜房（away from Sokolská street）。",
    "bookingLinks": [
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
    "info": "已訂。城堡步行約 3 分，前一天約好在 Latrán 38 正門交箱及取鑰匙，提早寄物待確認。5/9 09:40 開始退房，10:00 前交鑰匙（依訂單）。退房後行李隨身，10:30 拖箱往 AN 留 25 分。",
    "city": "庫倫洛夫",
    "station": "Český Krumlov 火車站",
    "walk": "抵達拖箱步行留 40–50 分，隔日至 AN 客運站留 25 分",
    "origin": "Český Krumlov railway station",
    "destination": "Pension Faber, Latrán 38, Český Krumlov",
    "bookingTip": "已確認訂房（€82.25 ≈ NT$2,879，現場另付城市稅 50 CZK／人）！無 24h 櫃檯，5/8 巴士抵達前 30–60 分鐘務必用 Booking 訊息通知屋主交鑰匙；老宅無電梯，可先備 1 袋輕裝過夜包。",
    "bookingLinks": [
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
    "info": "無櫃檯、無電梯，先索取門碼、寄物箱說明與電子交通卡。米拉貝爾花園步行約 9 分。Hotel Modus 訂房平台列有電熱壺，無櫃檯，先訊息核對房型，D15 入房再檢查。",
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
    "url": "https://www.hotel-bb.com/en/hotel/wien-hbf",
    "dates": "5/13 → 5/15，2 晚",
    "address": "Bloch-Bauer-Promenade 5, 1100 Wien",
    "price": "房價 €202.97（NT$7,104）＋現場 3.2% 稅約 €6.50 → 全包約 €209.5（約 NT$7,332｜均 NT$3,666／晚・免費取消）",
    "info": "已訂。早到先帶箱休息，若需寄物先問櫃檯，備用 Wien Hbf 地下層 Schließfächer。5/15 07:10 退房、07:30 離店，搭 08:23 REX7，備 08:42／08:53。B&B Wien-Hbf 官網未保證熱水壺，行前詢問，入住再問可否取沸水。",
    "city": "維也納",
    "station": "Wien Hbf",
    "walk": "輕裝到中央車站約 10 分，找地下電車站約 10 分。拖箱到站留 20 分，找火車月台另留 15 分",
    "origin": "Wien Hauptbahnhof",
    "destination": "B&B Hotel Wien-Hbf",
    "bookingTip": "最便宜秘訣：直接沿用 B&B 官網 B&me 會員帳號直訂，同步比對 Google Hotels 與 Booking！",
    "bookingLinks": [
      {
        "label": "B&B 官網直訂",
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
    "when": "4/26 12:50 · 約 NT$250–400",
    "info": "Dorotheergasse 店週一 08:30–19:30，12:50 可。點餐時看現場品項。",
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
    "when": "4/27 17:45 · 約 NT$550–750",
    "info": "Dorotheergasse 2–4 每天 11–23，熱食到 22:30。官網同頁有現場候位與電話說明，兩人先當現場排，17:45 排超過 20 分刪夜拍。",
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
    "name": "Salm Bräu（上美景宮旁修道院啤酒館）",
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
    "info": "每天 11:30–22，Hungarikum 沒訂到就用這家。",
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
    "info": "週日 14:30–23，原文 15–22 過時。各熟食攤分開營業，備現金，18:45 用餐。18:00 未安頓改車站外帶。",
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
    "orderTip": "想吃更輕鬆家常也可挑旁邊小店 Zum Bader，或於湖畔外帶攤 Maik's 點心快速解饞。"
  },
  "C-R1": {
    "name": "Restaurace Depo（舊釀酒廠寬敞餐館）",
    "dishPhoto": "./images/food/krumlov_depo.jpg",
    "venuePhoto": "./images/venues/krumlov_depo.jpg",
    "url": "https://www.depokrumlov.cz/kontakty",
    "when": "5/8 17:45 · 約 NT$630–910",
    "info": "5/8 假日營業與訂位待確認。Latrán 74 一般週六 11–23。國定假日需確認，17:45 先約位。",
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
    "info": "5/3 在住宿附近外帶，另日有空再訂 Dlouhá 店。",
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
    "orderTip": "官網可直接線上訂位！位在老城鬧區，吃完搭地鐵 C 線 2 站（約 8 分）直回 Hotel Legie。"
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
    "info": "平日午餐 11:30–15，最後入座 14:15。12:30 可，勿把吧台當保證座。",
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
      "detail": "午餐自行安排。吃自備餐，依住家到機場車程提前，勿等到機場才排隊。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "出門前檢查（依住址提前）",
      "detail": "依住家到機捷車站所需時間提前出門，搭到 A13 第二航廈，另留 30 分候車與轉乘。住家段待確認。",
      "meals": []
    },
    {
      "time": "19:15",
      "title": "抵達桃園機場 T2",
      "detail": "先吃好晚餐。若搭長榮，先線上報到並確認可否當日自助託運。人工櫃檯若較晚開，提早到也未必能提早交運，排隊過長就詢問地勤。",
      "meals": []
    },
    {
      "time": "20:35",
      "title": "直接安檢出境",
      "detail": "交運後直接過安檢找登機門。若 20:35 尚未辦妥，向地勤確認截止時間。",
      "meals": []
    },
    {
      "time": "22:00",
      "title": "抵達登機門",
      "detail": "目標已到登機門，依登機證和現場廣播提早就位。",
      "meals": []
    },
    {
      "time": "23:35",
      "title": "長榮 BR65 桃園起飛",
      "detail": "BR65 已列班・航廈依票面時間。維也納當地隔日 07:05 抵達。",
      "cost": "來回機票 NT$33,153／人（已購）",
      "meals": []
    }
  ],
  "2027-04-26": [
    {
      "time": "07:05",
      "title": "抵達維也納",
      "detail": "依機票核對航廈，預留入境、採指紋與領行李時間。",
      "meals": []
    },
    {
      "time": "10:02",
      "title": "RJ752 直達 Wien Hbf",
      "detail": "10:17 到。機場段另購。早到可搭 IC548 09:34–09:48 或 REX7 09:46–10:06，晚到改 REX7 10:16–10:36。VAB1 10:00–10:25 另付費。",
      "meals": []
    },
    {
      "time": "11:02",
      "title": "Wien Hbf 地下層寄物",
      "detail": "Wien Hbf（Am Hauptbahnhof 1）地面大廳循 Gleis 1/2 方向往下一層 UG，找行李箱圖示 Schließfächer，不要下到月台。大箱走電梯，找不到就問 ÖBB Info。到站就辦，不必等到 11:02。Tamburi 螢幕選 Gepäck，按時長和尺寸選櫃，感應付款。XL 71×41×62、XXL 89×41×62 公分，含輪量尺寸。拍下櫃區與編號、存好取件碼。滿櫃先查住宿合作寄存，確認地址再走。",
      "meals": []
    },
    {
      "time": "12:25",
      "title": "聖史蒂芬大教堂外觀",
      "detail": "搭 U1 至 Stephansplatz。中午暫停一般觀光入內，先拍外觀。",
      "meals": []
    },
    {
      "time": "12:35",
      "title": "從教堂步行往午餐店",
      "detail": "沿 Graben 往 Dorotheergasse，留 15 分步行及找店，12:50 吃午餐。",
      "meals": []
    },
    {
      "time": "12:50",
      "title": "Trzesniewski",
      "detail": "認 Dorotheergasse 分店。約 13:30 吃完，沿 Graben 走回教堂。午餐拖到 13:50 後就略過回教堂，直接去霍夫堡。",
      "meals": [
        "V-R1"
      ]
    },
    {
      "time": "13:45",
      "title": "聖史蒂芬大教堂入內",
      "detail": "平日午後一般參觀從 13:00 起。按現場開放範圍參觀 30 分，不登塔。遇禮拜或排隊太久只看外觀，14:15 出發往霍夫堡。",
      "meals": []
    },
    {
      "time": "14:35",
      "title": "霍夫堡外圍",
      "detail": "從教堂經 Graben、Kohlmarkt 到霍夫堡，步行留 20 分。穿過庭院走向英雄廣場。",
      "meals": []
    },
    {
      "time": "15:00",
      "title": "離開霍夫堡取行李",
      "detail": "搭車約 16 分回 Wien Hbf，循 Gleis 1/2 方向回 UG 原櫃。刷電郵 QR 或輸入取件碼，取箱關門，兩人點清件數再走到 smartments。",
      "meals": []
    },
    {
      "time": "16:30",
      "title": "smartments 自助入住",
      "detail": "15:00 起可入住。先存好門碼，確認能否煮水再採買。取箱晚就順延，晚餐在車站買。",
      "meals": []
    },
    {
      "time": "17:00",
      "title": "步行回 Wien Hbf 採買",
      "detail": "從 smartments 往返抓 25 分，地面層 INTERSPAR-pronto 選購、結帳留 20 分。買水及明早早餐。",
      "meals": []
    },
    {
      "time": "18:00",
      "title": "房內泡麵晚餐",
      "detail": "晚到順延，吃完早休。",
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
      "time": "08:15",
      "title": "前往美泉宮",
      "detail": "U1 轉 U4 至 Schönbrunn，交通約 39 分，找月台與等車再留 15 分。",
      "meals": []
    },
    {
      "time": "09:09",
      "title": "正門與寄物",
      "detail": "核對票面入口，先留 15 分找入口、寄物。提早抵達可在外拍照。大行李留飯店。進宮前循 Garderobe／Locker 標示寄背包及超過 A4 的包，離開宮殿前領回再走花園。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "美泉宮短版 State Apartments｜時段待確認",
      "detail": "成人預估 €30，參觀約 40 分，另留 10 分出場。未取得合適時段就只逛一般花園。",
      "meals": []
    },
    {
      "time": "10:50",
      "title": "巴洛克花園",
      "detail": "沿花壇中軸往海神噴泉走 15 分，途中回望宮殿。",
      "meals": []
    },
    {
      "time": "11:05",
      "title": "海神噴泉與緩坡",
      "detail": "沿曲折步道慢走上山約 30 分。下雨、路滑或體力不足就取消上坡與咖啡廳，改吃自備簡餐。",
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
      "detail": "坡頂看完再吃，每人預留 €23。候位滿 20 分改吃自備三明治，不等窗位。",
      "meals": [
        "mich-v-gloriette"
      ]
    },
    {
      "time": "13:45",
      "title": "原路下坡",
      "detail": "步行約 30 分回宮殿，沿途不用趕路。",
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
      "title": "U4 往 Heiligenstadt｜預估",
      "detail": "在 Kettenbrückengasse 下車，含候車、出站與步行到市場共抓 30 分。出門前查 WienMobil 當日改道。",
      "meals": []
    },
    {
      "time": "15:05",
      "title": "納許市場 Naschmarkt",
      "detail": "逛約 35 分。15:20 後才到就取消購物，若延誤再加重就穿過市場直接去 Karlsplatz。",
      "meals": []
    },
    {
      "time": "15:45",
      "title": "購物街或 STEFFL｜選去一處",
      "detail": "原路線步行 18 分至 Mariahilfer Straße 70，16:40 回地鐵入口。想買 Jellycat 才改走備案：15:45 從市場東端步行到 Karlsplatz，搭 U1 往 Leopoldau 至 Stephansplatz，走至 Kärntner Straße 19。估 16:15–16:50 逛 STEFFL，含結帳。先看 1F Marketplace，有空再上 4F Kids，排隊太長就放棄。",
      "meals": []
    },
    {
      "time": "16:50",
      "title": "出發去 Reinthaler’s Beisl",
      "detail": "購物街搭 U3 至 Stephansplatz。STEFFL 備案最晚 16:50 離店，沿 Kärntner Straße 經 Graben 到 Dorotheergasse 2–4，步行抓 15 分。不購物就從 Karlsplatz 搭 U1 直赴晚餐區。提早抵達可在附近休息，17:45 用餐。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "Reinthaler’s Beisl",
      "detail": "Dorotheergasse 2–4，現場候位。等超過 20 分或用餐延誤就取消市政廳夜拍。",
      "meals": [
        "V-R2"
      ]
    },
    {
      "time": "20:00",
      "title": "市政廳廣場｜選去",
      "detail": "餐廳步行約 19 分。19:40 還沒離席或累了就直接回房。",
      "meals": []
    }
  ],
  "2027-04-28": [
    {
      "time": "09:30",
      "title": "走往上美景宮",
      "detail": "從飯店步行 15 分。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "上美景宮倒影池",
      "detail": "只逛花園，宮內展覽需另購票。",
      "meals": []
    },
    {
      "time": "11:00",
      "title": "下美景宮",
      "detail": "只看外觀。11:20 往 Salm Bräu，從園內走到出口再到餐廳留 10–15 分。",
      "meals": []
    },
    {
      "time": "11:45",
      "title": "Salm Bräu",
      "detail": "預約午餐，約 13:25 離店。13:35 尚未離席就略過歌劇院，直往圖書館。",
      "meals": [
        "V-R3"
      ]
    },
    {
      "time": "14:05",
      "title": "國家歌劇院外觀",
      "detail": "走約 17 分，只拍外觀。若延誤，直接到 Josefsplatz。",
      "meals": []
    },
    {
      "time": "14:20",
      "title": "奧地利國家圖書館 Prunksaal",
      "detail": "正常看 45 分，14:45 未入場就只看外觀，先找音樂廳入口。",
      "meals": []
    },
    {
      "time": "16:05",
      "title": "卡爾教堂與音樂廳外觀",
      "detail": "先認音樂廳入口，卡爾教堂視時間選看，16:40 動身去餐車。",
      "meals": []
    },
    {
      "time": "17:00",
      "title": "Bitzinger Albertina",
      "detail": "17:40 還沒點到就吃備餐。18:25 前離開，走約 9 分再找入口。",
      "meals": [
        "EX-V1"
      ]
    },
    {
      "time": "19:00",
      "title": "金色大廳報到",
      "detail": "先找 Großer Saal，依開門時間寄衣、驗票。若尚未開門就在入口休息。",
      "meals": []
    },
    {
      "time": "20:15",
      "title": "Wiener Mozart Orchester",
      "detail": "預計 22:05 散場，回住宿搭車約 18 分。",
      "meals": []
    }
  ],
  "2027-04-29": [
    {
      "time": "08:15",
      "title": "整理行李並退房",
      "detail": "08:30 離店。前晚打包及備午餐。退房留 15 分，直接拖箱去車站。",
      "meals": []
    },
    {
      "time": "08:45",
      "title": "抵達 Wien Hbf",
      "detail": "看電子看板找月台，核對兩人車廂和座號，準備車上點心。",
      "meals": []
    },
    {
      "time": "09:40",
      "title": "RJX 1269 直達 Keleti",
      "detail": "到 Kelenföld 留在車上。錯過先核票，備 RJX 1161 11:40–14:29 或 EC145 12:42–15:35。",
      "meals": []
    },
    {
      "time": "11:00",
      "title": "車上午餐 20 分",
      "detail": "吃前晚準備的午餐，留時間整理行李。",
      "meals": []
    },
    {
      "time": "12:29",
      "title": "Budapest-Keleti 下車",
      "detail": "若 12:45 啟用 BKK 72 小時票，5/2 同時到期。",
      "meals": []
    },
    {
      "time": "14:25",
      "title": "The Honest 寄行李",
      "detail": "Keleti 搭 M2 一站至 Blaha Lujza tér，循 Erzsébet körút 往 Dohány utca，找 64 號 The Honest by chic&basic 正門。進門向 24 小時接待櫃檯出示訂房，問 luggage storage；房好就直接入住。寄好記件數與領取憑證，費用及空間以櫃檯為準。14:35 還沒好就留附近。",
      "meals": []
    },
    {
      "time": "15:05",
      "title": "中央市場二樓點心選去",
      "detail": "午餐已在車上吃，攤位有開再買點心。若晚到就直接去鏈橋。",
      "meals": [
        "EX-B1"
      ]
    },
    {
      "time": "16:30",
      "title": "鏈橋",
      "detail": "沿河搭車約 13 分，往 Pichler 步行約 19 分。",
      "meals": []
    },
    {
      "time": "17:15",
      "title": "Pichler 選去 → SPAR 採買",
      "detail": "Kossuth Lajos u. 4，最多停 5 分，延誤就跳過。步行約 25 分至 Blaha Lujza tér，選購結帳留 20 分，再走約 10 分回房。另備勞動節早餐。回 The Honest 原櫃檯領回行李，再帶上房；若已入住就直接回房。",
      "meals": []
    },
    {
      "time": "18:15",
      "title": "房內泡麵晚餐",
      "detail": "依回房時間順延，晚了就取消河岸散步。",
      "meals": []
    },
    {
      "time": "20:00",
      "title": "Vigadó tér 河岸散步｜選去",
      "detail": "若已順利入住且不累再去。回程從 Deák 搭 M2。",
      "meals": []
    }
  ],
  "2027-04-30": [
    {
      "time": "07:55",
      "title": "出發去溫泉",
      "detail": "M2 轉 M1 至 Széchenyi fürdő，車程估 18 分。其餘 32 分含步行、等車、轉乘及找入口，先查 M1 施工改道。",
      "meals": []
    },
    {
      "time": "08:45",
      "title": "塞切尼溫泉",
      "detail": "預先購票，進場、置物及換裝留 25 分，09:10–10:40 泡湯約 90 分，入場晚就縮短。確認池區維修，自備泳裝、拖鞋及毛巾。",
      "meals": []
    },
    {
      "time": "10:40",
      "title": "沖洗更衣",
      "detail": "若更衣室壅塞就 10:20 提早離池。沖洗更衣 30 分、出場 10 分，11:20 前離開，走到 Paprika 抓 25 分。11:30 還沒出場先聯絡餐廳。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "Paprika Vendéglő",
      "detail": "先預約。13:40 尚未離席就跳過音樂之家，直接走往城堡。",
      "meals": [
        "EX-B2"
      ]
    },
    {
      "time": "13:55",
      "meals": [],
      "title": "匈牙利音樂之家外觀",
      "detail": "沿公園步道欣賞樹冠屋頂。晚到就略過。"
    },
    {
      "time": "14:20",
      "meals": [],
      "title": "沃伊達奇城堡",
      "detail": "庭院與湖畔拍照約 30 分，不另購展覽票。"
    },
    {
      "time": "15:20",
      "meals": [],
      "title": "英雄廣場",
      "detail": "廣場拍照後搭 M1 至 Opera，候車與搭乘抓 30 分。"
    },
    {
      "time": "16:30",
      "title": "歌劇院外觀",
      "detail": "只拍外觀，沿途休息，預留 30 分步行赴晚餐。",
      "meals": []
    },
    {
      "time": "18:15",
      "title": "Gettó Gulyás",
      "detail": "預約待確認。晚餐後回房，準備隔天的備餐，06:05 要出門。",
      "meals": [
        "B-R2"
      ]
    }
  ],
  "2027-05-01": [
    {
      "time": "06:05",
      "title": "離店",
      "detail": "M2 轉 16 或 16A，搭車估 25 分。另有 30 分走到車站、等車轉乘及上堡，5/1 假日班次待查。",
      "meals": []
    },
    {
      "time": "07:00",
      "title": "漁人堡晨光",
      "detail": "先看免費區域，觀景台票務以現場為準。",
      "meals": []
    },
    {
      "time": "09:10",
      "title": "馬提亞斯教堂外觀",
      "detail": "拍彩色屋瓦，09:25 沿城堡區街道前往王宮，不排隊入內。",
      "meals": []
    },
    {
      "time": "09:40",
      "title": "布達城堡",
      "detail": "從教堂步行約 15 分。王宮外圍及觀景留 60 分，依現場工區繞行，10:40 準時離開。",
      "meals": []
    },
    {
      "time": "10:40",
      "title": "離開城堡赴 Cabrio",
      "detail": "步行約 15 分到 Dísz tér，10:55 到站候車（非固定班次）。搭 16 號往 Deák Ferenc tér M，候車與搭車留 25 分，下車步行找店留 12 分。5/1 班次待確認，改道先查 BudapestGO，可能晚到先聯絡店家。",
      "meals": []
    },
    {
      "time": "12:30",
      "title": "Cabrio",
      "detail": "5/1 營業待確認。先告知店家用餐時間限制。",
      "meals": [
        "mich-b-cabrio"
      ]
    },
    {
      "time": "15:55",
      "title": "回到 Deák 廣場休息",
      "detail": "餐後步行約 10 分即可回廣場，15:55 前核對碼頭編號。早到就休息。",
      "meals": []
    },
    {
      "time": "16:45",
      "title": "佩斯自備晚餐與休息",
      "detail": "D6 先備主食、水和點心。坐下吃 20 分，準時就 17:20 動身，延誤最晚 17:40，點心留到碼頭。",
      "meals": []
    },
    {
      "time": "17:40",
      "title": "最晚出發去碼頭",
      "detail": "優先 17:20 出發，依票面提前報到。",
      "meals": []
    },
    {
      "time": "18:40",
      "title": "到船票指定碼頭",
      "detail": "Vigadó tér 僅示意。核對公司、碼頭編號及報到截止，先驗票再拍照。",
      "meals": []
    },
    {
      "time": "19:00",
      "title": "夜船驗票預留",
      "detail": "18:40 為到場目標，最晚規劃 19:00 就位。實際報到依票面。",
      "meals": []
    },
    {
      "time": "20:00",
      "title": "Legenda 多瑙河夜航",
      "detail": "選 Danube Legend。備選 20:20、20:40、21:00，改搭須另核票，勿買成晚宴船。",
      "meals": []
    }
  ],
  "2027-05-02": [
    {
      "time": "09:00",
      "title": "步行至 Szimpla 週日市集",
      "detail": "營業待確認，停留 20 分，不排隊。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "煙草街猶太會堂外觀",
      "detail": "只看外觀，步行到 Astoria。",
      "meals": []
    },
    {
      "time": "10:30",
      "title": "Astoria 搭 M2",
      "detail": "往 Kossuth Lajos tér，步行到午餐店。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "Hungarikum Bisztró",
      "detail": "只接受線上訂位，未訂到就改備餐。票效提醒在座位上看。",
      "meals": [
        "EX-B3"
      ]
    },
    {
      "time": "13:45",
      "title": "檢查 BKK 票效期",
      "detail": "用餐後檢查票效，若 4/29 12:45 啟用，今天 12:45 已到期，搭車前補票。",
      "meals": []
    },
    {
      "time": "14:10",
      "title": "聖史蒂芬聖殿",
      "detail": "午餐店步行約 9 分。週日中殿目前 13:30 開放，預留 10 分買票，14:20–14:55 看中殿，不登塔。遇宗教活動改看外觀，14:55 往河岸走 20 分。",
      "meals": []
    },
    {
      "time": "15:15",
      "title": "多瑙河畔鞋子",
      "detail": "沿河往北走，安靜參觀。",
      "meals": []
    },
    {
      "time": "15:40",
      "title": "國會大廈外觀",
      "detail": "步行至 Kossuth Lajos tér 搭 M2 過河。",
      "meals": []
    },
    {
      "time": "16:30",
      "title": "Batthyány tér",
      "detail": "從對岸看國會，17:15 前搭 M2 回佩斯。晚了直接赴晚餐。",
      "meals": []
    },
    {
      "time": "18:30",
      "title": "94’ Konyha & Bar",
      "detail": "Király 39，晚餐後直接回房。",
      "meals": [
        "mich-b-94konyha"
      ]
    },
    {
      "time": "21:05",
      "title": "最晚離席回住宿",
      "detail": "先備明日車上餐、常溫麵包和堅果，確認 Legie 借壺回覆。吃完直接回房。",
      "meals": []
    }
  ],
  "2027-05-03": [
    {
      "time": "07:50",
      "title": "退房前往西站",
      "detail": "08:05 離店。拖箱到站與等車留 15 分，市區車程估 12 分，約 08:32 抵 Nyugati。另留 25 分找月台、放行李，勿去 Keleti。",
      "meals": []
    },
    {
      "time": "09:30",
      "title": "EC 278",
      "detail": "途經斯洛伐克，護照隨身，帶午餐。備 RJ276 11:30–18:23 或 RJ274 13:30–20:23，先核票。",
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
      "detail": "先查 C 線施工，往 Háje 兩站至 I. P. Pavlova。若 16:40 啟用 72 小時票，5/6 同時到期。出站準時才順路到 Tesco（含繞路結帳最多 10 分），拖箱不便或排隊就直接入住。",
      "meals": []
    },
    {
      "time": "18:30",
      "title": "完成入住，放行李休息",
      "detail": "放好行李就休息。晚餐提前買好。",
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
      "meals": []
    },
    {
      "time": "07:30",
      "title": "查理大橋自行拍照",
      "detail": "07:30–08:30 從老城橋塔往小城方向走，在橋上輪流拍照。08:30–08:45 拍小城橋塔與巷弄，再留 15 分自由散步，09:00 前往坎帕島。貴重物品隨身帶。",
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
      "detail": "步行約 13 分，短逛 25 分。拍照晚結束或花園未開就直接往午餐。",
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
      "detail": "結帳後從 Malostranské náměstí 搭往市中心方向，Národní divadlo 下車。含步行候車抓 35 分，當日查 PID。",
      "meals": []
    },
    {
      "time": "15:30",
      "title": "河畔自由休息｜時間彈性",
      "detail": "不用等到 15:30，抵達後就近休息。若午餐延誤或下雨，直接往晚餐區。",
      "meals": []
    },
    {
      "time": "16:05",
      "title": "國家劇院外觀與河畔",
      "detail": "有餘力才拍劇院外觀，步行約 25 分赴晚餐，累了查 PID 搭電車到 Václavské náměstí。",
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
      "time": "19:35",
      "title": "直接回 Hotel Legie",
      "detail": "用完餐直接回房，19:35 是最晚規劃出發時間。",
      "meals": []
    }
  ],
  "2027-05-05": [
    {
      "time": "07:50",
      "title": "出發上山",
      "detail": "搭車到 Pražský hrad 約 22 分，再走約 18 分。預留安檢、買票與找入口。",
      "meals": []
    },
    {
      "time": "09:30",
      "title": "聖維特主教座堂",
      "detail": "聖維特教堂看至 10:20，步行到舊皇宮留 10 分。若遇禮拜或排隊，先縮短舊皇宮。",
      "meals": []
    },
    {
      "time": "10:30",
      "title": "舊皇宮與庭院",
      "detail": "舊皇宮留 30 分，11:00 走向黃金巷，移動留 10 分。",
      "meals": []
    },
    {
      "time": "11:10",
      "title": "黃金巷",
      "detail": "逛小屋、拍照 40 分，最晚 11:50 往西走，晚到縮短購物。",
      "meals": []
    },
    {
      "time": "11:50",
      "title": "往城堡西側赴 Kuchyň",
      "detail": "走回西側抓 15 分，再留 5 分找入口，可能晚到先聯絡餐廳。",
      "meals": []
    },
    {
      "time": "12:30",
      "title": "Kuchyň",
      "detail": "預約室內可接受的位置。晚到略過南花園。",
      "meals": [
        "P-R3"
      ]
    },
    {
      "time": "15:00",
      "title": "南花園短走｜選去",
      "detail": "從第三庭院依標示進入，西側離開。15:15 未到入口或有管制就跳過。",
      "meals": []
    },
    {
      "time": "16:30",
      "title": "小城廣場下坡",
      "detail": "石板路慢走，接 22 電車回住宿區。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "Tesco 外帶晚餐",
      "detail": "22 號電車至 I. P. Pavlova，買三明治、優格和水果回房，每人約 NT$210。關店就近買麵包外帶。I. P. Pavlova 站旁 Vocelova 11。週一、三參考 06:00–23:00。2027 當日時間待確認。",
      "meals": []
    },
    {
      "time": "20:00",
      "title": "回房休息目標",
      "detail": "晚到就順延，飯後不另排夜景。",
      "meals": []
    }
  ],
  "2027-05-06": [
    {
      "time": "09:30",
      "title": "出發去高堡",
      "detail": "從 I. P. Pavlova 搭 C 線往 Háje，一站到 Vyšehrad，車程估 4 分，出站步行約 14 分。早到就沿城牆散步，10:00 是參觀目標。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "高堡城牆與教堂",
      "detail": "沿高堡城牆看河景、教堂外觀，預留 75 分。晚到縮短，11:15 動身。",
      "meals": []
    },
    {
      "time": "11:15",
      "title": "離開高堡赴 Alma",
      "detail": "搭車約 17 分，預留等車和找店時間。",
      "meals": []
    },
    {
      "time": "12:30",
      "title": "Alma",
      "detail": "預訂午餐。14:25 未離席就略過博物館，直接搭車往老城廣場，保留 16:00 天文鐘報時。",
      "meals": [
        "P-R4"
      ]
    },
    {
      "time": "14:35",
      "title": "國家博物館外觀",
      "detail": "從 Alma 步行約 19 分，拍外觀 10 分，14:45 沿瓦茨拉夫廣場步行往老城。若 14:15 尚未離席，改直往老城。",
      "meals": []
    },
    {
      "time": "15:15",
      "title": "老城廣場",
      "detail": "廣場與天文鐘共 70 分。先拍泰恩教堂外觀，15:50 在鐘前找位置，16:00 看報時，散場後再拍廣場。若人多或交通改道，16:05 先離開往 Karlín。",
      "meals": []
    },
    {
      "time": "15:40",
      "title": "檢查 PID 票效期",
      "detail": "先查 PID 效期。若 5/3 16:40 啟用，今天 16:40 到期。提前買好接續票，手機票至少提前 60 秒啟用，顯示有效才進站。",
      "meals": []
    },
    {
      "time": "16:25",
      "title": "天文鐘直赴 Karlín",
      "detail": "不再繞路。往 Náměstí Republiky，查 PID 搭 B 線至 Křižíkova，再走到 Sugo。進站前確認車票生效，17:45 晚餐。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "Sugo Pasta Bar",
      "detail": "手工義大利麵選乾拌。19:50 未結帳就直接回飯店，取消十字軍廣場夜拍。",
      "meals": [
        "mich-p-sugo"
      ]
    },
    {
      "time": "21:10",
      "title": "十字軍廣場｜選去",
      "detail": "19:50 未結帳或累了就搭 B 轉 C 回房。",
      "meals": []
    }
  ],
  "2027-05-07": [
    {
      "time": "08:25",
      "title": "從 Hotel Legie 出門",
      "detail": "搭車約 29 分，留 15 分找站與走到巷口。",
      "meals": []
    },
    {
      "time": "09:15",
      "title": "新世界巷",
      "detail": "沿 Nový Svět 的彩色屋舍慢走 40 分，不繞鹿壕。09:55 離開。",
      "meals": []
    },
    {
      "time": "09:55",
      "title": "直赴 Smíchov 午餐",
      "detail": "往 PHO 100，搭車含等車估 30 分。",
      "meals": []
    },
    {
      "time": "11:10",
      "title": "PHO 100",
      "detail": "清湯河粉，內用 60 分，候餐與結帳另計。Nádražní 300/100，客滿改到 Anděl 商場。",
      "meals": [
        "mich-p-pho100"
      ]
    },
    {
      "time": "13:30",
      "title": "Palladium 地下二樓 Albert 採買",
      "detail": "PHO 100 後搭 B 線至 Náměstí Republiky。找店、採買及結帳抓 25 分，買 5/8 早餐、午餐及 5/9 早餐、林茲站內餐，選常溫品。先查當日營業，未開就近買麵包。",
      "meals": []
    },
    {
      "time": "14:45",
      "title": "火藥塔與市民會館",
      "detail": "商場步行約 5 分，先拍兩處外觀。採買晚就縮短下午休息。",
      "meals": []
    },
    {
      "time": "15:20",
      "title": "市民會館周邊休息",
      "detail": "確認 Faber 交鑰匙及 Depo 假日營業，飲料候位超過 10 分就跳過。",
      "meals": []
    },
    {
      "time": "16:35",
      "meals": [],
      "title": "步行赴晚餐",
      "detail": "往 Café Imperial 約 7 分，先確認入口，沿街休息。"
    },
    {
      "time": "17:30",
      "title": "Café Imperial",
      "detail": "市區版目標 17:30，待確認。行李先整理好，若只能訂更晚先查對街備案。",
      "meals": [
        "mich-p-imperial"
      ]
    },
    {
      "time": "20:25",
      "title": "返回飯店整理行李",
      "detail": "餐後直接搭車約 16 分，早離席就早回去。隔天 07:30 搬行李。",
      "meals": []
    }
  ],
  "2027-05-08": [
    {
      "time": "07:30",
      "title": "退房並搬行李",
      "detail": "07:45 離店。I. P. Pavlova 搭地鐵 C 往 Letňany，在 Hlavní nádraží 下。拖箱進出站與搭車留 25 分，等車另留 10 分，估 08:20 到，08:30 是候車目標。",
      "meals": []
    },
    {
      "time": "08:30",
      "title": "Praha hl.n. 候車",
      "detail": "確認大廳看板、月台與車廂。假日先訂座。",
      "meals": []
    },
    {
      "time": "09:20",
      "title": "IC 533 直達庫倫洛夫",
      "detail": "抵達前 30–60 分通知屋主。誤車查 ČD 下一組接駁，晚到刪登塔。",
      "meals": []
    },
    {
      "time": "11:49",
      "title": "Český Krumlov 火車站",
      "detail": "拖箱走 40–50 分至 Latrán 38 的 Pension Faber 正門。5/7 先用訂房訊息約 12:40 左右交箱及取鑰匙，抵站再通知屋主（+420 608 97 37 00）。未確認前不視為可寄放，勿把箱子留門口。",
      "meals": []
    },
    {
      "time": "13:30",
      "title": "自備午餐與休息",
      "detail": "用餐 20 分。屋主未到先吃常溫簡餐，保留城堡庭院。若屋主未到，備用 Port 1560（Pivovarská 27）自助寄物櫃，旅遊局列 24 小時開放，空位及尺寸待現場確認。也可問修道院院內 Caffé Klášter（Klášterní dvůr 67）能否寄放、費用及最後取件時間。5/8 假日營業待確認。若不能寄就帶箱等屋主。",
      "meals": []
    },
    {
      "time": "15:00",
      "title": "城堡庭院與彩繪塔",
      "detail": "開放依公告，先別買緊接巴士的導覽。",
      "meals": []
    },
    {
      "time": "16:00",
      "title": "斗篷橋與老城",
      "detail": "步行約 4 分至橋，晚餐前確認明日乘車點。如寄在 Port 1560 或咖啡館，先回原處於約定時間取回並送回 Faber，再續逛；寄在 Faber 就回原約定處領箱入住。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "Restaurace Depo",
      "detail": "5/8 假日先確認訂位。若無位就改備餐，不連排兩家。假日營業與座位待回覆，無位改就近外帶，不依賴大型超市。",
      "meals": [
        "C-R1"
      ]
    },
    {
      "time": "20:30",
      "title": "老城廣場與木橋",
      "detail": "吃完順路回房，累了就跳過木橋。20:30 為最晚目標。",
      "meals": []
    }
  ],
  "2027-05-09": [
    {
      "time": "07:30",
      "title": "起床、盥洗",
      "detail": "前晚先收好大件行李、存好車票與上車站定位。",
      "meals": []
    },
    {
      "time": "08:00",
      "title": "房內自備早餐",
      "detail": "用 5/7 預先買好的常溫食品，留 40 分吃早餐和整理。",
      "meals": []
    },
    {
      "time": "08:40",
      "title": "拉特朗街、木橋與河畔晨拍",
      "detail": "從 Pension Faber（Latrán 38）輕裝出發，沿 Latrán 走到 Lazebnický most 木橋，拍河岸與城堡塔。09:10 折返，09:25 前回房。雨天可省略。",
      "meals": []
    },
    {
      "time": "09:25",
      "title": "回房整理行李",
      "detail": "留 15 分檢查證件、充電器與行李，確認交鑰匙方式。",
      "meals": []
    },
    {
      "time": "09:40",
      "title": "搬箱退房",
      "detail": "下樓、交鑰匙共留 20 分，預計 10:00 前完成。退房期限依訂單，若需提早就縮短晨拍。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "帶箱休息或買外帶點心",
      "detail": "行李隨身，兩人輪流看箱，在 Latrán 38 附近休息。點心只買現成品，遇排隊、下雨或沒有座位就直接去車站。",
      "meals": []
    },
    {
      "time": "10:30",
      "title": "帶行李出發至 AN 客運總站",
      "detail": "最晚此時出發，石板路拖箱留 25 分。導航 Český Krumlov autobusové nádraží（AN），Nemocniční 586。先核對車票，Špičák 是另一站。",
      "meals": []
    },
    {
      "time": "10:55",
      "title": "抵達 AN、找上車月台",
      "detail": "留 10 分核對站牌、電子看板和車票上的路線及目的地 Linz，月台依現場公告。",
      "meals": []
    },
    {
      "time": "11:05",
      "title": "月台候車",
      "detail": "距發車 40 分，包含 25 分彈性時間及 15 分驗票、裝箱。留在站牌附近，備妥車票及護照，車到就排隊。",
      "meals": []
    },
    {
      "time": "11:45",
      "title": "FlixBus 往 Linz Wissensturm",
      "detail": "車底行李先核規格。下車站選 Linz central train station (Wissensturm)。",
      "meals": []
    },
    {
      "time": "13:00",
      "title": "林茲取箱，步行進 Linz Hbf",
      "detail": "取箱、步行進站留 20 分。兩人輪流看行李，先查發車看板。",
      "meals": []
    },
    {
      "time": "13:30",
      "title": "站內自備午餐",
      "detail": "吃 20 分鐘，若塞車順延。14:06 後才到林茲就查可改搭的後班。",
      "meals": []
    },
    {
      "time": "15:26",
      "title": "WESTbahn WB732",
      "detail": "至 Salzburg Hbf。另有 15:30 IC646，限提前確認另購，不當作臨時轉車。",
      "meals": []
    },
    {
      "time": "16:38",
      "title": "Salzburg Hbf 採買",
      "detail": "SPAR 留 20 分買 D16 備糧、哈修塔特日午餐和外帶晚餐（每人 €5–8，常溫麵包、即食鮪魚包、堅果，確認保存期限）、早餐和 D19–20 應急常溫餐。晚到一併買晚餐，無熱水用即食餐。",
      "meals": []
    },
    {
      "time": "17:20",
      "title": "Hotel Modus 自助入住",
      "detail": "拖箱步行 20 分，無電梯，先存密碼。入住核對熱水。",
      "meals": []
    },
    {
      "time": "17:50",
      "title": "米拉貝爾花園｜選去",
      "detail": "準時才經花園和橋前往啤酒館。",
      "meals": []
    },
    {
      "time": "18:45",
      "title": "Augustiner Bräu Mülln",
      "detail": "現金單攤，內用 60 分另計排隊點餐。排隊過久吃備餐。明早 06:30 出門。",
      "meals": [
        "S-R1"
      ]
    },
    {
      "time": "19:40",
      "title": "晚到備案｜房內用餐結束目標",
      "detail": "僅限改吃車站外帶時。已到啤酒館就照原定用餐，不重複吃。",
      "meals": []
    }
  ],
  "2027-05-10": [
    {
      "time": "06:30",
      "title": "帶護照正本離店",
      "detail": "從 Hotel Modus 步行約 10 分到 Salzburg Hbf。前往 Forum 1 兩棟大樓之間、麥當勞對面的 J 站，依當日公告核對站牌。找站與確認車票留 15 分，約 06:55 就位，距發車 15 分。前晚先備早餐、簡餐與回房晚餐。住宿卡只到邊境，向司機確認德國段與鹽礦中停票。",
      "meals": []
    },
    {
      "time": "07:10",
      "title": "J 月台搭 840 直達",
      "detail": "08:17 到 Königssee。錯過可查 08:10 → 09:17，但須重新評估排船時間。",
      "meals": []
    },
    {
      "time": "08:17",
      "title": "Königssee Parkplatz",
      "detail": "走 8 分到 Seelände。預購船票，至少提早 20 分抵達碼頭，留 10 分找入口驗票。若錯過 07:10 公車，改查 08:10，只走湖岸。",
      "meals": []
    },
    {
      "time": "09:00",
      "title": "國王湖首班船｜優先",
      "detail": "已驗票且有位才搭。約 09:35 抵紅蔥頭教堂，沿湖看教堂、山景，留 45 分。10:20 往回船碼頭，最晚 10:35 排隊。",
      "meals": []
    },
    {
      "time": "09:30",
      "title": "國王湖備船｜推估，只搭一班",
      "detail": "09:00 首班，約每半小時一班。09:30 尚未搭上就留岸邊，不追船。航程約 35 分，不去 Salet。",
      "meals": []
    },
    {
      "time": "10:05",
      "title": "備船抵紅蔥頭教堂｜估抵",
      "detail": "只有搭 09:30 備船才用此時間，湖岸拍照約 15 分，10:20 折返，不走遠。",
      "meals": []
    },
    {
      "time": "10:35",
      "title": "排隊搭回船",
      "detail": "最晚此時排隊。10:15 起約每半小時一班，能早搭就早搭。目標 11:45 前，備用回船估 12:15，均待確認。",
      "meals": []
    },
    {
      "time": "12:15",
      "title": "回船備用時間｜推估",
      "detail": "約 35 分到岸。若仍未登船，先聯絡鹽礦評估改場，保留午餐，不用跑。",
      "meals": []
    },
    {
      "time": "12:25",
      "title": "回岸自備午餐｜時間可前後移",
      "detail": "已回岸就先吃 20 分，再確認站牌。若搭 12:15 回船則午餐順延，未吃完就帶到鹽礦，不重複用餐。",
      "meals": []
    },
    {
      "time": "12:56",
      "title": "840 早班選項",
      "detail": "提前吃完且 12:41 已就位才搭，13:22 抵達。否則按原定 13:26。",
      "meals": []
    },
    {
      "time": "13:05",
      "title": "晚船回站目標",
      "detail": "13:11 前就位可搭 13:26。較晚先補點心，搭 13:56 到鹽礦再吃。",
      "meals": []
    },
    {
      "time": "13:26",
      "title": "840 主班往鹽礦",
      "detail": "13:52 到鹽礦。13:11 尚未就位，改 13:56，不追車。",
      "meals": []
    },
    {
      "time": "13:56",
      "title": "840 保底班｜往 Salzbergwerk",
      "detail": "14:22 抵達。14:56 備班約 15:22 到站。",
      "meals": []
    },
    {
      "time": "14:29",
      "title": "確認入口與回程站",
      "detail": "13:56 上車，14:22 抵達。未吃午餐先吃 20 分。若只能搭 14:56，先聯絡鹽礦改場。",
      "meals": []
    },
    {
      "time": "16:15",
      "title": "鹽礦報到期限",
      "detail": "提早到入口等候。",
      "meals": []
    },
    {
      "time": "16:30",
      "title": "鹽礦導覽｜場次待確認",
      "detail": "預留導覽更衣 90 分、離場 15 分、步行 2 分。",
      "meals": []
    },
    {
      "time": "18:22",
      "title": "840 早回選項",
      "detail": "18:07 前已在站牌才搭，19:04 抵達。否則吃隨身點心等下一班。",
      "meals": []
    },
    {
      "time": "19:22",
      "title": "840 回程｜最晚直達 Salzburg Hbf",
      "detail": "20:04 到站，直接步行回房，不再採買。早班和本班只搭一班。",
      "meals": []
    },
    {
      "time": "20:15",
      "title": "房內泡麵晚餐",
      "detail": "早回可提前。D15 已備糧，不再跑超市。",
      "meals": []
    },
    {
      "time": "22:00",
      "title": "最晚休息目標",
      "detail": "隔日餐食已備妥，直接早休。",
      "meals": []
    }
  ],
  "2027-05-11": [
    {
      "time": "06:20",
      "title": "離店",
      "detail": "帶現金、自備午餐及 D15 於 Salzburg Hbf 的 SPAR 預買的外帶晚餐，步行約 10 分到 Salzburg Hbf，找 F 站和候車留 15 分。06:45 就位。若錯過 07:15 改查 07:45 並重查火車。",
      "meals": []
    },
    {
      "time": "07:15",
      "title": "150 往 Bad Ischl",
      "detail": "08:45 到，確認月台再休息。備 07:45–09:15 或 150X 08:00–09:13，誤點重查銜接。",
      "meals": []
    },
    {
      "time": "10:04",
      "title": "REX70 3410 往 Hallstatt",
      "detail": "10:24 抵站，走到碼頭。10:45 未就位改 12:00。",
      "meals": []
    },
    {
      "time": "10:24",
      "title": "下車轉渡船",
      "detail": "準備歐元現金，不追 10:30。優先搭 11:00。",
      "meals": []
    },
    {
      "time": "11:00",
      "title": "優先渡船進村",
      "detail": "約 11:07 抵 Markt，先認回程碼頭，沿湖散步、拍照至午餐。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "備用渡船｜錯過早船才搭",
      "detail": "約 12:07 到 Markt。先吃自備餐，觀景點和廣場順延，保留沿湖散步。回程走南岸 Lahn 搭公車。",
      "meals": []
    },
    {
      "time": "12:15",
      "title": "湖畔自備午餐 20 分",
      "detail": "碼頭附近吃自備餐，不排餐廳。早船進村可先逛再吃。",
      "meals": []
    },
    {
      "time": "12:45",
      "title": "經典觀景點",
      "detail": "沿湖北行到 Gosaumühlstraße 觀景點，往返留 15 分，慢慢拍照後回到中央廣場。遇人潮就順延，不折返碼頭。",
      "meals": []
    },
    {
      "time": "13:40",
      "title": "中央廣場、木屋與休息",
      "detail": "Marktplatz 周邊慢逛，保留原有觀景時間。若搭中午船，按抵達時間順延。",
      "meals": []
    },
    {
      "time": "14:40",
      "title": "湖畔散步與自由時間",
      "detail": "沿 Seestraße 向南看湖景，坐下休息、吃點心。晚進村可用這段補足拍照和廣場時間。",
      "meals": []
    },
    {
      "time": "16:10",
      "title": "沿湖往 Hallstatt Lahn",
      "detail": "沿 Seestraße 往南走，經南岸湖濱到 Seelände。沿湖南行的前 10 分也能看湖景，再留 10 分找站。最晚 16:30 結束拍照，不回 Markt 搭船。",
      "meals": []
    },
    {
      "time": "16:30",
      "title": "Hallstatt Lahn（Seelände）候車",
      "detail": "找 544 往 Hallstatt Gosaumühle 續駛 541 Bad Ischl。預先核票，別等在 Hallstatt Bahnhof。若車站人多，先確認排隊位置。",
      "meals": []
    },
    {
      "time": "17:03",
      "title": "544 續駛 541 至 Bad Ischl",
      "detail": "ÖBB 列零次轉乘，表定 17:45 到 Bad Ischl Bahnhof（Busterminal）C 站。上車先確認直通，除非司機指示，途中不用換車。若客滿，查 18:03 的 544 轉 541，須另確認轉乘，勿當直達。",
      "meals": []
    },
    {
      "time": "17:45",
      "title": "Bad Ischl Bahnhof 轉車",
      "detail": "C 站下車，沿站內人行動線循 D、E 標示到 E 站，核對 150 往 Salzburg Hbf。地圖上 C、E 中心直線約 16 公尺，步行估 1–2 分，含下車、找站共留 5 分，非官方實測。依現場看板，不穿越車道。",
      "meals": []
    },
    {
      "time": "17:50",
      "title": "Bad Ischl 外帶晚餐",
      "detail": "在 E 站附近吃預先買好的外帶餐，每人 €5–8。預留 20 分，18:10 吃完，候車 14 分。晚到也不縮短用餐。",
      "meals": []
    },
    {
      "time": "18:24",
      "title": "主班｜150 往 Salzburg Hbf",
      "detail": "E 站出發，19:44 到站。備班 18:54–20:14、19:24–20:39，擇一搭乘。回房步行約 10 分。",
      "meals": []
    },
    {
      "time": "18:54",
      "title": "第一備班｜150 回薩爾茲堡",
      "detail": "18:44 前就位，20:14 抵達。已搭早班就略過。",
      "meals": []
    },
    {
      "time": "19:24",
      "title": "第二備班｜150 回薩爾茲堡",
      "detail": "20:39 抵達。若 19:14 尚未就位，不追車，查 19:54–21:09，約 21:19 回房。",
      "meals": []
    },
    {
      "time": "19:55",
      "title": "回 Hotel Modus｜依班次順延",
      "detail": "兩班備車約 20:24 或 20:49 回房。泡麵只在外帶餐不能吃且房內有熱水時備用，沒熱水用常溫餅乾及堅果。不再採買。",
      "meals": []
    },
    {
      "time": "22:05",
      "title": "最晚休息目標",
      "detail": "確認明日餐食和天氣，能早睡就早睡。",
      "meals": []
    }
  ],
  "2027-05-12": [
    {
      "time": "08:35",
      "title": "Hotel Modus 出發",
      "detail": "前晚備好午晚餐和水。走 10 分到 Salzburg Hbf，另留 15 分找 F 站，約 09:00 就位，距開車 15 分。",
      "meals": []
    },
    {
      "time": "09:15",
      "title": "搭 150 直達聖吉爾根",
      "detail": "Salzburg Hbf F → St. Gilgen Busbahnhof 10:04，備 09:45–10:34。上車前核對方向與當日異動。",
      "meals": []
    },
    {
      "time": "10:04",
      "title": "步行至十二角峰纜車站",
      "detail": "走 10 分，買票排隊估 10 分。濃霧、強風、停駛或太晚抵達就留在湖畔。",
      "meals": []
    },
    {
      "time": "10:28",
      "title": "十二角峰纜車上山｜營運待確認",
      "detail": "Zwölferhorn Seilbahn 來回估 €37，單程約 11 分。先查下山末班，別買成 Schafbergbahn。",
      "meals": []
    },
    {
      "time": "10:39",
      "title": "山頂觀景",
      "detail": "山站旁賞湖景 45 分，不走長程步道。早上候車較久就縮短觀景。",
      "meals": []
    },
    {
      "time": "11:24",
      "title": "自備簡餐",
      "detail": "自備午餐，若山上不適合用餐則到下站吃，不排餐廳。",
      "meals": []
    },
    {
      "time": "11:44",
      "title": "纜車下山",
      "detail": "候車約 10 分、搭車 11 分。若天候轉差、疲累或 13:50 還沒下山，改走直返路線。",
      "meals": []
    },
    {
      "time": "12:15",
      "title": "聖吉爾根湖畔｜決定是否搭船",
      "detail": "下站走約 10 分到湖畔。先確認天氣、船班與回程車，停航或疲累改走湖岸後搭 150。",
      "meals": []
    },
    {
      "time": "13:30",
      "title": "優先搭早船｜待確認",
      "detail": "僅在已確認、提早到場時搭，約 14:15 抵 Markt。2026 五月平日參考，2027 待確認。錯過早船就查 15:00 備船，無船就直返。",
      "meals": []
    },
    {
      "time": "15:00",
      "title": "備用晚船｜待確認",
      "detail": "只搭一班。估 15:45 抵 Markt，票價約 €11.80。未能上船就回聖吉爾根車站，查 15:34 或 16:04 的 150。",
      "meals": []
    },
    {
      "time": "16:05",
      "title": "結束湖畔散步",
      "detail": "搭早船才繞白馬飯店與教堂。晚船或延誤直接往 Markt 站。",
      "meals": []
    },
    {
      "time": "16:40",
      "title": "Markt 候車目標",
      "detail": "先認往 Strobl 的站牌。若有時間先補點心。",
      "meals": []
    },
    {
      "time": "17:15",
      "title": "546 往 Strobl",
      "detail": "備班 18:15–18:24 接 19:40。主班 17:24 到 Strobl，先找 B 站。錯過改查 17:32 → 17:41。",
      "meals": []
    },
    {
      "time": "17:30",
      "title": "Strobl 自備晚餐",
      "detail": "搭 17:15 且 18:05 前就位才吃整份。若改搭 17:32 或晚到，只吃隨身點心，回房補足。",
      "meals": []
    },
    {
      "time": "18:41",
      "title": "150 回 Salzburg Hbf",
      "detail": "B 站上車，估 19:44 到 Salzburg Hbf。錯過搭 19:11–20:14 或 19:40–20:39，回房時間順延。",
      "meals": []
    },
    {
      "time": "20:30",
      "title": "回住宿休息",
      "detail": "19:44 抵站後走約 10 分回房，未吃完的備餐在房內補足。20:30 是一般目標，19:11 備班改抓 21:00。",
      "meals": []
    }
  ],
  "2027-05-13": [
    {
      "time": "07:30",
      "title": "Hotel Modus 退房",
      "detail": "前晚整理行李、查寄物櫃與車票。07:45 離店，拖箱步行約 15 分至 Salzburg Hbf 的 Südtiroler Platz 正門。",
      "meals": []
    },
    {
      "time": "08:00",
      "title": "Salzburg Hbf 寄放行李",
      "detail": "進正門沿月台下方中央通道直走，近 Gleis 6／7 右側找 WC、候車室及失物招領處，往內找 Schließfächer／Tamburi，不上月台。預留 20 分，選櫃刷卡、填電郵。兩人都截圖保存 QR、取件碼及櫃號。超過 3 小時按兩個 XXL 估 €16，依含輪尺寸和現價選櫃。若無櫃，僅在已確認退房後可寄取時用飯店休息室寄物箱，提前回飯店取箱。否則留站、不拖箱走石板路。",
      "meals": []
    },
    {
      "time": "08:30",
      "title": "輕裝步行往米拉貝爾花園",
      "detail": "沿 Rainerstraße 往 Mirabellplatz，留 20 分。寄物晚就整段順延，保留花園和老城，優先縮短等餐。",
      "meals": []
    },
    {
      "time": "08:50",
      "title": "米拉貝爾花園",
      "detail": "花園中軸拍要塞，含往河畔步行共 25 分。",
      "meals": []
    },
    {
      "time": "09:15",
      "title": "馬卡特橋 Makartsteg",
      "detail": "過橋拍薩爾察赫河與老城天際線，再步行到購物街。",
      "meals": []
    },
    {
      "time": "09:35",
      "title": "格特萊德街 Getreidegasse",
      "detail": "留 25 分看鐵藝招牌和巷弄，走往 9 號黃屋。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "莫札特出生地外觀",
      "detail": "拍黃色立面，不排隊入館。10:10 步行往主教座堂。",
      "meals": []
    },
    {
      "time": "10:20",
      "title": "薩爾茲堡主教座堂廣場",
      "detail": "留 15 分看外觀，往南側 Kapitelplatz。",
      "meals": []
    },
    {
      "time": "10:35",
      "title": "Kapitelplatz 金球與要塞",
      "detail": "從廣場取景，不登要塞。",
      "meals": []
    },
    {
      "time": "10:50",
      "title": "主教宮廣場與莫札特廣場",
      "detail": "穿過 Residenzplatz 看莫札特雕像，11:05 離開，留 10 分回 Getreidegasse 11。",
      "meals": []
    },
    {
      "time": "11:15",
      "title": "NORDSEE 老城外帶",
      "detail": "11:25 未點餐就吃隨身備餐。若老城結束晚於 11:25，不再排隊。最晚 11:55 出發，沒吃完留在車站或上車再吃，保留 20 分用餐。",
      "meals": [
        "EX-V2"
      ]
    },
    {
      "time": "11:50",
      "title": "步行回 Salzburg Hbf",
      "detail": "經馬卡特橋、Mirabellplatz、Rainerstraße 走回正門，抓 30 分。11:55 為最晚離開時間。若寄在飯店，略過排隊，直接回飯店取箱再去車站。",
      "meals": []
    },
    {
      "time": "11:55",
      "title": "最晚離開老城｜已在路上就繼續走",
      "detail": "不等餐，帶備餐回站。若抵達月台已距發車不足 30 分鐘，留到上車再吃。",
      "meals": []
    },
    {
      "time": "12:20",
      "title": "原櫃取箱",
      "detail": "回 Gleis 6／7 旁候車室內原機台，掃 QR 或輸入 Abholcode。清點箱子、洗手間留 15 分。先取箱再採買。",
      "meals": []
    },
    {
      "time": "12:35",
      "title": "Salzburg Hbf 站內 SPAR 採買",
      "detail": "找 Südtiroler Platz 1 的 SPAR。兩人輪流看箱，選購及結帳留 25 分。買今晚泡麵配菜、明日兩餐及水，只選可常溫保存食品。若無熱水就吃即食餐。13:00 後才取回箱子或結帳隊伍過長就略過採買，用預備糧。13:35 停止選購，13:45 前離店，缺貨用隨身備糧。",
      "meals": []
    },
    {
      "time": "13:00",
      "title": "站內休息、確認車廂",
      "detail": "買好後在站內休息，有需要在此吃完外帶。看出發看板核對 RJX 13161，找月台與車廂留 12 分，目標 13:40 就位。若已晚就直接上月台，不追車。",
      "meals": []
    },
    {
      "time": "14:07",
      "title": "RJX 13161 直達 Wien Hbf",
      "detail": "午餐若移到車上，放妥行李後吃備餐 20 分。16:32 到維也納中央車站，出發月台當天核對。若已買舊班次先確認能否改票。錯過不追 14:11，核票改查 15:07 RJX 11867，17:32 抵達，晚餐可改在車上吃備餐。",
      "meals": []
    },
    {
      "time": "16:32",
      "title": "抵 Wien Hbf｜直接往飯店",
      "detail": "找出口留 13 分，從 Karl-Popper-Straße 出口拖箱走 20 分至 Bloch-Bauer-Promenade 5。已在薩爾茲堡買好餐食，不用繞回車站。",
      "meals": []
    },
    {
      "time": "17:05",
      "title": "B&B 入住",
      "detail": "先備妥訂單和證件。報到、放行李及確認熱水抓 15 分，有排隊就略過散步。",
      "meals": []
    },
    {
      "time": "17:20",
      "title": "Helmut-Zilk-Park｜選去",
      "detail": "17:30 前安頓好且有體力才去。步行來回留 30 分、散步 15 分，18:00 往回走，18:15 前回房。",
      "meals": []
    },
    {
      "time": "18:30",
      "title": "房內泡麵晚餐",
      "detail": "無熱水或入住太晚就用常溫即食餐，不再出門。",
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
      "detail": "大行李留房內，不退房。① 從 Bloch-Bauer-Promenade 5 沿步道走約 200 公尺到 Maria-Lassnig-Straße，朝 Karl-Popper-Straße 走，過 D 線軌道後由 Karl-Popper-Straße 入口進 Wien Hbf，預估 07:10。② 沿站內通道往大廳和 Südtiroler Platz，循 U1／Straßenbahn 18 標誌下到地下通道。③ 不用搭 U1，改循 18 路電車標誌到 Tiefgeschoß Straßenbahn，確認車頭往 Burggasse, Stadthalle，途經 Westbahnhof。站內估 10 分，約 07:20 就位，預留 8 分候車。",
      "meals": []
    },
    {
      "time": "07:28",
      "title": "18 路電車往 Wien Westbahnhof",
      "detail": "07:44 在 Wien Westbahnhof（Neubaugürtel Mitte/Westeingang）下車。循 ÖBB／Bahnsteige 指標找月台約 12 分，07:56 就位，距火車開車 22 分。備班 07:34–07:50、07:40–07:56，扣除找月台時間各剩 16、10 分。",
      "meals": []
    },
    {
      "time": "08:18",
      "title": "西站 CJX5 直達 Melk",
      "detail": "在 Wien Westbahnhof 上車，車程 63 分，免轉車。錯過先核票，下一班直達 09:18–10:21；改搭時只看修道院重點，仍以 11:30 離院為準。",
      "meals": []
    },
    {
      "time": "09:21",
      "title": "Melk Bahnhof 下車",
      "detail": "穿過老城，循 Stift Melk 指標上坡。步行約 10–15 分，含出站找路留 19 分。",
      "meals": []
    },
    {
      "time": "09:40",
      "title": "修道院入口與購票",
      "detail": "第一進庭院找 Kassa，預留 20 分買票、洗手間及確認入口。散客自行參觀，10:00 是規劃時間。",
      "meals": []
    },
    {
      "time": "10:00",
      "title": "梅爾克修道院入內｜90 分",
      "detail": "先看博物館、大理石廳、觀景露台與圖書館，最後看教堂。11:20 往出口，11:30 離開。不另排導覽或花園。",
      "meals": []
    },
    {
      "time": "11:30",
      "title": "穿過梅爾克老城，步行至 Hafenspitz",
      "detail": "沿老城步行區下坡，過綠色升降橋，循 Fährstraße 往多瑙河碼頭。步行留 30 分，不繞路購物。",
      "meals": []
    },
    {
      "time": "12:00",
      "title": "確認 DDSG 碼頭與船席",
      "detail": "導航 Kolomaniau 1，Melk/Hafenspitz。找 Donaustation 9A／9B，留 10 分核對當日船席與登船時間。",
      "meals": []
    },
    {
      "time": "12:10",
      "title": "岸上自備午餐｜20 分",
      "detail": "吃前晚在 Wien Hbf 買好的簡餐。12:30 吃完，至報到留 15 分。DDSG 船上禁止食用自帶餐飲。",
      "meals": []
    },
    {
      "time": "12:45",
      "title": "碼頭報到目標",
      "detail": "這是自訂到場時間，實際驗票及登船依船票和現場指示。全線停航則回 Melk Bahnhof 查往維也納的火車。",
      "meals": []
    },
    {
      "time": "13:50",
      "title": "DDSG 瓦豪河谷遊船",
      "detail": "Melk/Hafenspitz → Krems/Stein，船上看杜倫施坦藍塔，中途不換船。若錯過，先問售票處能否改搭 14:35–16:25，另核餘位、票差及改票規定，不能直接持原票上船。",
      "meals": []
    },
    {
      "time": "15:30",
      "meals": [],
      "title": "Krems/Stein 下船",
      "detail": "步行到 Krems Bahnhof 留 45 分，下船找月台另留 15 分。"
    },
    {
      "time": "16:30",
      "meals": [],
      "title": "Krems/Donau Bahnhof 到站目標",
      "detail": "搭主船可查 16:52、17:22，原定 17:52。若改搭 14:35 備船，約 17:25 到站，直接等 17:52。"
    },
    {
      "time": "17:52",
      "meals": [],
      "title": "REX4 2855 往 Wien Spittelau",
      "detail": "往 Wien Franz-Josefs-Bahnhof，在 Spittelau 提前下車。備 18:22–19:26。"
    },
    {
      "time": "17:55",
      "title": "回維也納列車自備晚餐",
      "detail": "依實際發車順延。提早搭上車就提早吃。到 Spittelau 前收好餐點，吃不完回房再補。",
      "meals": []
    },
    {
      "time": "18:53",
      "meals": [],
      "title": "Spittelau 轉 U4、U1",
      "detail": "U4 到 Karlsplatz 轉 U1，Südtiroler Platz／Hauptbahnhof 下車，步行回住宿。"
    },
    {
      "time": "20:45",
      "meals": [],
      "title": "最晚回房目標",
      "detail": "不排購物，整理退稅物品後早休。"
    }
  ],
  "2027-05-15": [
    {
      "time": "07:10",
      "title": "退房整理",
      "detail": "前晚先辦線上報到（如可用），備妥護照、機票、早餐、退稅品及單據。行李仍走人工託運。",
      "meals": []
    },
    {
      "time": "07:30",
      "title": "離店步行至 Wien Hbf",
      "detail": "出門前吃完早餐。拖箱步行 20 分，07:50 到站，找月台留 15 分，08:05 就位，距發車 18 分。若鐵路停駛查 Hbf Süd 的 VAB1，另購票。",
      "meals": []
    },
    {
      "time": "08:13",
      "title": "主班最晚就位",
      "detail": "看 Flughafen Wien 方向，至少提早 10 分到正確月台。未就位就改搭下一班。",
      "meals": []
    },
    {
      "time": "08:23",
      "title": "REX7 直達機場",
      "detail": "備班依序為 08:42–08:57 RJ 655、08:53–09:15 REX7。再晚查 09:13–09:27 IC 543，可能晚於目標。各班擇一，核對票種、月台與即時到站。",
      "meals": []
    },
    {
      "time": "08:45",
      "title": "機場站下車｜主班",
      "detail": "搭電梯、依 Departures 指標步行至 T3，留 15 分。兩班備車準點約 09:12、09:30 到 T3。",
      "meals": []
    },
    {
      "time": "09:00",
      "title": "第三航廈 T3｜託運品 DEV 選辦",
      "detail": "只在免排隊、可於 15 分內完成時辦理。託運前用 DEV WiFi 或自助機驗證，保留商品供查驗。可選退卡就不排現金。手提品須過安檢後驗證，此行不預留。",
      "meals": []
    },
    {
      "time": "09:20",
      "title": "結束退稅，直往人工櫃檯",
      "detail": "找櫃檯與備證件估 5 分，若仍在查驗，向人員說明班機時間並遵從指示。放棄驗證可能無法退款。抵達較晚不要等到整點才行動。",
      "meals": []
    },
    {
      "time": "09:30",
      "title": "長榮人工報到與託運",
      "detail": "12:30 起飛，依現行規則人工服務 09:30–11:30，櫃號看當日螢幕。備妥護照與機票，交運後直接安檢、出境。",
      "meals": []
    },
    {
      "time": "10:10",
      "title": "交運後立即安檢、出境",
      "detail": "交運後直接前往安檢，不必等到 10:10。未交運先找地勤，安檢壅塞可問付費 FastTrack，不含證照查驗。",
      "meals": []
    },
    {
      "time": "11:30",
      "title": "登機門最晚規劃目標",
      "detail": "此為自行設定的目標，依登機證和現場廣播提早就位。",
      "meals": []
    },
    {
      "time": "11:35",
      "title": "午餐｜登機優先",
      "detail": "只在已到登機門、登機前至少還有 30 分鐘且允許飲食時吃預備餐 20 分。勿離開排隊，時間不夠就等機上供餐。晚餐依機組安排。",
      "meals": []
    },
    {
      "time": "12:30",
      "title": "長榮 BR66 起飛",
      "detail": "隔日抵達，時間依機票。",
      "meals": []
    }
  ],
  "2027-05-16": [
    {
      "time": "06:30",
      "title": "BR66 抵達桃園",
      "detail": "下機、入境、領箱與通關到機捷估 90 分。",
      "meals": []
    },
    {
      "time": "07:30",
      "title": "提領行李、準備返家",
      "detail": "領齊行李後通關，依機場捷運指標下樓。",
      "meals": []
    },
    {
      "time": "09:15",
      "title": "A13 機捷返家",
      "detail": "依實際入境時間搭機捷返家。午餐與晚餐返家自理。",
      "meals": []
    }
  ]
};

// Both lake routes share the same mountain morning.
const directReturnAfternoon = [
    {
      "time": "12:30",
      "title": "聖吉爾根湖岸與老街",
      "detail": "沿碼頭湖濱散步到莫札特廣場，坐下看湖。天氣差就近室內休息，纜車停駛也不用等船。",
      "meals": []
    },
    {
      "time": "14:00",
      "title": "走回 St. Gilgen Busbahnhof",
      "detail": "預留 15 分步行和 10 分找往 Salzburg Hbf 的站牌。晚下山就不逛老街。",
      "meals": []
    },
    {
      "time": "15:04",
      "title": "150 直返薩爾茲堡",
      "detail": "15:56 到 Salzburg Hbf。錯過改 15:34 → 16:26 或 16:04 → 16:56，當天複查。無需搭 546。",
      "meals": []
    },
    {
      "time": "16:45",
      "title": "Hotel Modus 休息",
      "detail": "從總站步行約 10 分。先休息，確認返維也納列車與行李。",
      "meals": []
    },
    {
      "time": "18:00",
      "title": "住宿自備晚餐",
      "detail": "不用等晚班車，前晚先備妥。若想外帶，在回房路上先買。",
      "meals": []
    }
  ];

export const HOURLY_ALTERNATE = [
  {
    "time": "09:30",
    "title": "米拉貝爾花園",
    "detail": "雨大直接前往自然博物館。",
    "meals": []
  },
  {
    "time": "10:30",
    "title": "Haus der Natur",
    "detail": "依開放時間參觀。",
    "meals": []
  },
  {
    "time": "11:45",
    "title": "糧食街午餐",
    "detail": "附近內用，延誤先縮短或取消出生地。",
    "meals": []
  },
  {
    "time": "14:50",
    "title": "莫札特出生地",
    "detail": "先查票，之後看大教堂外觀。",
    "meals": []
  },
  {
    "time": "18:45",
    "title": "Bärenwirt",
    "detail": "只在雨備版安排，確認訂位後再去。",
    "meals": [
      "EX-S1"
    ]
  }
];

export const ALTERNATE_SALZBURG_BLOCKS = [
  {
    "text": "取消國王湖前先確認鹽礦、船票與餐廳的改退規則。",
    "sources": []
  }
];

export const HOURLY_KARLOVY_VARY = [
  {
    "time": "07:00",
    "title": "離店",
    "detail": "I. P. Pavlova 搭 C 線三站到 Florenc，約 14 分，先查施工。",
    "meals": []
  },
  {
    "time": "08:30",
    "title": "RegioJet 去程候選",
    "detail": "班次及下車站待確認。",
    "meals": []
  },
  {
    "time": "11:00",
    "title": "磨坊溫泉迴廊",
    "detail": "抵達時間依票面調整，晚抵達就縮短迴廊停留。",
    "meals": []
  },
  {
    "time": "11:45",
    "title": "溫泉區自備午餐",
    "detail": "出發前準備。延誤略過熱泉迴廊與咖啡。",
    "meals": []
  },
  {
    "time": "13:00",
    "title": "熱泉迴廊",
    "detail": "按現場開放範圍參觀。",
    "meals": []
  },
  {
    "time": "13:30",
    "title": "Café Pupp",
    "detail": "13:40 未入座就取消咖啡，14:40 前出發回票面車站。",
    "meals": []
  },
  {
    "time": "16:30",
    "title": "RegioJet 回程候選",
    "detail": "班次待確認，前晚準備晚餐。",
    "meals": []
  },
  {
    "time": "17:30",
    "title": "回程自備晚餐",
    "detail": "依車上飲食規定，若不便用餐則抵達後再吃。",
    "meals": []
  }
];

export const KARLOVY_VARY_BLOCKS = [
  {
    "text": "07:00 離店，08:30 去、16:30 回都須核票。取消市區晚餐訂位。",
    "sources": []
  }
];

const kv = {
  "title": "卡羅維瓦利溫泉小鎮",
  "summary": [
    "07:00",
    "Florenc ↔ Karlovy Vary",
    "07:00 離店，08:30 去、16:30 回都須核票。取消市區晚餐訂位。",
    "往返巴士待確認"
  ]
};
const rain = {
  "title": "薩爾茲堡雨天備案",
  "summary": [
    "09:30",
    "Hotel Modus → 老城",
    "取消國王湖前先確認鹽礦、船票與餐廳的改退規則。",
    "規劃時間"
  ]
};

export function resolveDay(position, state = {}) {
  const { id, day, weekday } = DAYS[position];
  const bodyIndex = state.swapped && [16, 17].includes(position) ? 33 - position : position;
  const body = DAYS[bodyIndex];
  const result = { ...body, id, day, weekday, bodyIndex, schedule: HOURLY[body.id], plan: bodyIndex };
  if (bodyIndex === 12 && state.karlovyVary) {
    Object.assign(result, kv, { city: '卡羅維瓦利', plan: 22, schedule: HOURLY_KARLOVY_VARY, blocks: KARLOVY_VARY_BLOCKS });
  }
  if (bodyIndex === 15 && state.alternate) {
    Object.assign(result, rain, { plan: 23, city: '薩爾茲堡', schedule: HOURLY_ALTERNATE, blocks: ALTERNATE_SALZBURG_BLOCKS });
  }
  if (bodyIndex === 17 && !(state.lakeCruise ?? true)) {
    result.plan = 24;
    result.blocks = [{ ...body.blocks[0], text: '直返備案不搭船。有效住宿交通票涵蓋 150，纜車另付。確認往 Salzburg Hbf 方向站牌。' }];
    result.title = '十二角峰纜車與聖吉爾根湖畔｜直返備案';
    result.schedule = [...result.schedule.filter(slot => slot.time <= '12:15'), ...directReturnAfternoon];
    result.summary = ['09:15', '聖吉爾根 → 十二角峰 → 湖畔老街 → 薩爾茲堡',
      '08:35 出門，09:15 搭 150，14:00 離開湖畔，15:04 直返，15:56 抵總站，備班 15:34。',
      '纜車營運待確認，直返已扣除船票預算'];
  }
  if (state.swapped && [16, 17].includes(position)) {
    result.summary = [...result.summary];
    result.summary[3] = '已換日・班次及訂位待確認';
  }
  result.schedule = withMealTiming(result.plan, result.schedule).map(slot => {
    const rule = cutoffs[result.plan]?.find(item => item.slot === slot.time);
    return rule ? {...slot, detail: slot.detail + ' 【' + rule.cutoff + ' 應變】' + rule.action} : slot;
  });
  result.meals = result.schedule.flatMap(slot => slot.meals);
  return result;
}
