import { EXTRA_MEALS } from './extraMeals.js';

export const MICHELIN_CITIES = ['全部', '維也納', '布達佩斯', '薩爾茲堡', '布拉格'];

export const MICHELIN_GUIDES = [
  {
    "title": "訂位與營業",
    "text": "日期為建議安排，假日、換日與備案須另確認，收到店家回覆才算訂妥。價格與評分僅供參考。"
  }
];

export const MICHELIN_RESTAURANTS = [
  {
    "id": "mich-v-meixner",
    "photo": "./images/michelin/meixners.jpg",
    "venuePhoto": "./images/venues/meixners.jpg",
    "city": "維也納",
    "country": "奧地利",
    "name": "Meixners Gastwirtschaft",
    "subtitle": "Meixners Gastwirtschaft",
    "award": "精選餐廳",
    "rating": "4.6★",
    "price": "約 €22–32／人（NT$770–1,120）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "Buchengasse 64，週一到六 11:30–22。20:00 可，最後點餐另問。17:50 前離開百貨，19:25 前從住宿出門。",
    "transitTip": "走 14 分至 Buchengasse 64，先確認最後點餐。",
    "dayHint": "5/13 20:00",
    "dayNumber": 18,
    "dishes": [
      {
        "name": "Zwiebelrostbraten（洋蔥烤牛排）",
        "note": "焦糖洋蔥酥香軟嫩、經典必點｜約 €26"
      },
      {
        "name": "Fledermaus（酥炸秘製嫩豬排）",
        "note": "奧地利老饕部位，外酥內嫩多汁｜約 €22"
      },
      {
        "name": "Malakofftorte（維也納手工蘭姆蛋糕）",
        "note": "招牌飯後甜點，香氣細緻不膩｜約 €7.5"
      }
    ],
    "tip": "Buchengasse 64，週一到六 11:30–22。20:00 可，最後點餐另問。17:50 前離開百貨，19:25 前從住宿出門。",
    "url": "https://meixners-gastwirtschaft.at/kontakt/",
    "mapQuery": "Meixners Gastwirtschaft Buchengasse 64 Vienna"
  },
  {
    "id": "mich-v-woracziczky",
    "photo": "./images/michelin/woracziczky.jpg",
    "venuePhoto": "./images/venues/woracziczky.jpg",
    "city": "維也納",
    "country": "奧地利",
    "name": "Gasthaus Woracziczky",
    "subtitle": "Gasthaus Woracziczky",
    "award": "精選餐廳",
    "rating": "4.6★",
    "price": "約 €22–32／人（NT$770–1,120）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "週一到五 11:30–14、18 點起，只收現金。12:45 可，坡頂最晚 11:20 動身。",
    "transitTip": "先訂位，只收現金。",
    "dayHint": "4/27 12:45",
    "dayNumber": 2,
    "dishes": [
      {
        "name": "Rindstatar mit Avocado（酪梨生牛肉塔塔）",
        "note": "鎮店招牌前菜，鮮甜清爽｜約 €16"
      },
      {
        "name": "Tafelspitz（維也納清燉嫩牛肉）",
        "note": "肉質細嫩配蘋果辣根醬，水準直逼名店｜約 €26"
      },
      {
        "name": "平日午間主廚特餐",
        "note": "每週更換的當季料理，CP 值極高｜約 €18–24"
      }
    ],
    "tip": "週一到五 11:30–14、18 點起，只收現金。12:45 可，坡頂最晚 11:20 動身。",
    "url": "https://www.woracziczky.at/",
    "mapQuery": "Gasthaus Woracziczky Spengergasse 52 Vienna"
  },
  {
    "id": "mich-v-mast",
    "photo": "./images/michelin/mast.jpg",
    "city": "維也納",
    "country": "奧地利",
    "name": "MAST Weinbistro",
    "subtitle": "MAST Weinbistro",
    "award": "精選餐廳",
    "rating": "4.7★",
    "price": "約 €28–38／人（NT$980–1,330）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "週三至五午餐 12–14、晚間 18–21:30，六日晚餐。不能當週一、二備案。",
    "transitTip": "備選餐廳，另查當日交通。",
    "dayHint": "備選・未排入主線",
    "dayNumber": null,
    "dishes": [
      {
        "name": "季節發酵蔬菜＆酸種麵包盤",
        "note": "綠星招牌小農直送風味｜約 €12"
      },
      {
        "name": "當季嫩烤鴨胸／時令魚排主餐",
        "note": "醬汁層次細膩，具星級水準｜約 €24–29"
      },
      {
        "name": "自然派奧地利單杯白酒／自製發酵氣泡飲",
        "note": "不喝酒也有專業無酒精佐餐飲｜約 €6–9"
      }
    ],
    "tip": "週三至五午餐 12–14、晚間 18–21:30，六日晚餐。不能當週一、二備案。",
    "url": "https://www.mast.wine/kontakt.html",
    "mapQuery": "MAST Weinbistro Porzellangasse 53 Vienna"
  },
  {
    "id": "mich-b-stand25",
    "photo": "./images/michelin/stand25.jpg",
    "venuePhoto": "./images/venues/stand25.jpg",
    "city": "布達佩斯",
    "country": "匈牙利",
    "name": "Stand25 Bisztró",
    "subtitle": "Stand25 Bisztró",
    "award": "精選餐廳",
    "rating": "4.7★",
    "price": "約 9,500–13,500 HUF／人（NT$880–1,250）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "週一到六午餐 12–16，最晚入座 14:30、點餐 14:45。5/1 假日是否開待確認，不要只靠平日表。",
    "transitTip": "從城堡走 21 分。假日營業待確認，未取得回覆先備簡餐。",
    "dayHint": "5/1 12:00",
    "dayNumber": 6,
    "dishes": [
      {
        "name": "Gulyásleves（主廚版匈牙利燉牛肉湯）",
        "note": "二星團隊黃金比例，湯頭濃郁深邃｜約 4,900 HUF"
      },
      {
        "name": "Brassói（嫩煎豬菲力配脆薯）",
        "note": "布達佩斯名菜天花板，蒜香迷人｜約 8,500 HUF"
      },
      {
        "name": "Somlói Galuska（匈牙利經典三層海綿甜點）",
        "note": "必點收尾甜點，核桃與巧克力香超絕｜約 3,900 HUF"
      }
    ],
    "tip": "週一到六午餐 12–16，最晚入座 14:30、點餐 14:45。5/1 假日是否開待確認，不要只靠平日表。",
    "url": "https://stand25.hu/?lang=en",
    "mapQuery": "Stand25 Bisztro Attila ut 10 Budapest"
  },
  {
    "id": "mich-b-n28",
    "photo": "./images/michelin/n28.jpg",
    "city": "布達佩斯",
    "country": "匈牙利",
    "name": "N28 Wine & Kitchen",
    "subtitle": "N28 Wine & Kitchen",
    "award": "精選餐廳",
    "rating": "4.7★",
    "price": "約 9,000–13,000 HUF／人（NT$830–1,200）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "指南列週二至六 12–23，週日、一休。5/2 不適合。",
    "transitTip": "備選餐廳，另查當日交通。",
    "dayHint": "備選・未排入主線",
    "dayNumber": null,
    "dishes": [
      {
        "name": "平日每日午間菜單（Daily Lunch）",
        "note": "依當日新鮮食材設計，CP 值爆表｜約 6,500–9,500 HUF"
      },
      {
        "name": "爐烤曼加利察捲毛豬／嫩煎鴨胸",
        "note": "匈牙利國寶豬油花香甜不膩｜約 8,500–10,500 HUF"
      },
      {
        "name": "托卡伊貴腐酒單杯／手工果汁特調",
        "note": "館藏百款匈牙利小農酒，單杯價位親民｜約 2,200 HUF"
      }
    ],
    "tip": "指南列週二至六 12–23，週日、一休。5/2 不適合。",
    "url": "https://guide.michelin.com/gb/en/central-hungary/budapest/restaurant/n28-wine-and-kitchen?millesime=prioritizedtocompletedata",
    "mapQuery": "N28 Wine & Kitchen Nagymezo utca 28 Budapest"
  },
  {
    "id": "mich-b-marumba",
    "photo": "./images/michelin/marumba.jpg",
    "venuePhoto": "./images/venues/marumba.jpg",
    "city": "布達佩斯",
    "country": "匈牙利",
    "name": "Marumba",
    "subtitle": "Marumba",
    "award": "精選餐廳",
    "rating": "4.6★",
    "price": "約 8,500–11,500 HUF／人（NT$790–1,060）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "Holló utca 1 素食店，平日 17 點、週末中午起，廚房到 22。",
    "transitTip": "備選餐廳，另查當日交通。",
    "dayHint": "備選・未排入主線",
    "dayNumber": null,
    "dishes": [
      {
        "name": "煙燻紅椒鷹嘴豆泥＆現烤手工麵包",
        "note": "香氣濃郁微辣開胃，共享必點｜約 3,200 HUF"
      },
      {
        "name": "香料炙烤蔬菜＆匈牙利風味慢燉料理",
        "note": "調味層次豐富，吃膩大塊肉排時超解膩｜約 5,500–7,500 HUF"
      },
      {
        "name": "自家發酵花草康普茶／無酒精調飲",
        "note": "手作果香清爽，不喝酒也能享受微醺氛圍｜約 1,900 HUF"
      }
    ],
    "tip": "Holló utca 1 素食店，平日 17 點、週末中午起，廚房到 22。",
    "url": "https://marumba.hu/en/contact/",
    "mapQuery": "Marumba Holló utca 1 Budapest"
  },
  {
    "id": "mich-s-brandstaetter",
    "photo": "./images/michelin/brandstaetter.jpg",
    "city": "薩爾茲堡",
    "country": "奧地利",
    "name": "Gasthof Brandstätter",
    "subtitle": "Gasthof Brandstätter",
    "award": "精選餐廳",
    "rating": "4.6★",
    "price": "約 €26–36／人（NT$910–1,260）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "官網餐廳週一到五，午餐 11:30–14。5/9 週日別用，住宿早餐時段另計。",
    "transitTip": "備選餐廳，另查當日交通。",
    "dayHint": "備選・未排入主線",
    "dayNumber": null,
    "dishes": [
      {
        "name": "Salzburger Tafelspitz（薩爾茲堡清燉牛肉）",
        "note": "湯清肉嫩，經典奧地利家傳手藝｜約 €26"
      },
      {
        "name": "香煎阿爾卑斯湖區鱒魚排",
        "note": "在地鮮魚配香草奶油馬鈴薯｜約 €27"
      },
      {
        "name": "Kaiserschmarrn（現煎皇家鬆餅）",
        "note": "焦糖微脆配梅子果醬，兩人共享剛好｜約 €14"
      }
    ],
    "tip": "官網餐廳週一到五，午餐 11:30–14。5/9 週日別用，住宿早餐時段另計。",
    "url": "https://www.hotel-brandstaetter.com/de/restaurant/oeffnungszeiten-reservierung",
    "mapQuery": "Hotel Gasthof Brandstatter Munchner Bundesstrasse 69 Salzburg"
  },
  {
    "id": "mich-p-vycep",
    "photo": "./images/michelin/vycep.jpg",
    "venuePhoto": "./images/venues/vycep.jpg",
    "city": "布拉格",
    "country": "捷克",
    "name": "Výčep（Korunní）",
    "subtitle": "Výčep",
    "award": "精選餐廳",
    "rating": "4.7★",
    "price": "約 550–780 CZK／人（NT$780–1,100）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "平日 11–23，14:45–17 廚房暫停，平日晚餐點餐到 21:45。",
    "transitTip": "備選餐廳，另查當日交通。",
    "dayHint": "備選・未排入主線",
    "dayNumber": null,
    "dishes": [
      {
        "name": "羊奶起司煙燻脆培根 Langoš",
        "note": "米其林評審點名必吃，鹹香酥脆｜約 215 CZK"
      },
      {
        "name": "慢燉野豬肉馬鈴薯丸配紫甘藍",
        "note": "自製熟成醬汁濃郁不死鹹｜約 395 CZK"
      },
      {
        "name": "Větrník（捷克焦糖香草泡芙）",
        "note": "外殼酥脆內餡輕盈，必點收尾｜約 165 CZK"
      }
    ],
    "tip": "平日 11–23，14:45–17 廚房暫停，平日晚餐點餐到 21:45。",
    "url": "https://www.vycepkorunni.cz/kontakt/",
    "mapQuery": "Vycep Korunni 1304/92 Prague"
  },
  {
    "id": "mich-p-umateje",
    "photo": "./images/michelin/umateje.jpg",
    "city": "布拉格",
    "country": "捷克",
    "name": "U Matěje",
    "subtitle": "U Matěje",
    "award": "精選餐廳",
    "rating": "4.7★",
    "price": "約 580–820 CZK／人（NT$820–1,150）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "每天 11:30–23。地點不在老城，另排交通。",
    "transitTip": "備選餐廳，另查當日交通。",
    "dayHint": "備選・未排入主線",
    "dayNumber": null,
    "dishes": [
      {
        "name": "傳奇維也納炸小牛排配馬鈴薯沙拉",
        "note": "主廚招牌名菜，金黃薄脆不油膩｜約 495 CZK"
      },
      {
        "name": "油封脆皮鴨腿配白酒高麗菜＆手工麵疙瘩",
        "note": "外皮酥脆骨肉分離，份量超大方｜約 435 CZK"
      },
      {
        "name": "香草奶油菌菇嫩煎小牛肉",
        "note": "捷克傳統奶油醬的頂級詮釋｜約 375 CZK"
      }
    ],
    "tip": "每天 11:30–23。地點不在老城，另排交通。",
    "url": "https://www.umateje1.cz/kontakt",
    "mapQuery": "U Mateje U Mateje 1/11 Prague"
  },
  {
    "id": "mich-p-nakopci",
    "photo": "./images/michelin/nakopci.jpg",
    "city": "布拉格",
    "country": "捷克",
    "name": "Na Kopci",
    "subtitle": "Na Kopci",
    "award": "精選餐廳",
    "rating": "4.7★",
    "price": "單點約 550–780 CZK（NT$780–1,100）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "平日 11:30–14:30、17:30–23，週末連續營業。不要排 15 點平日午餐。",
    "transitTip": "備選餐廳，另查當日交通。",
    "dayHint": "備選・未排入主線",
    "dayNumber": null,
    "dishes": [
      {
        "name": "Na Kopci 招牌手切生牛肉塔塔配現炸脆薯",
        "note": "法式調味細膩度滿分｜約 320 CZK"
      },
      {
        "name": "法式爐烤兔腿／當季香煎鮮魚主餐",
        "note": "捷克食材融合法餐醬汁手法｜約 320–390 CZK"
      },
      {
        "name": "升級選項：Menu Kopec 4 道式主廚套餐",
        "note": "想慶祝可直接點整套 4 道菜｜約 1,200 CZK（NT$1,680）"
      }
    ],
    "tip": "平日 11:30–14:30、17:30–23，週末連續營業。不要排 15 點平日午餐。",
    "url": "https://www.nakopci.com/",
    "mapQuery": "Restaurace Na Kopci K Zaverce 2774/20 Prague"
  },
  {
    "id": "mich-p-imperial",
    "photo": "./images/michelin/imperial.jpg",
    "venuePhoto": "./images/venues/imperial_prague.jpg",
    "city": "布拉格",
    "country": "捷克",
    "name": "Café Imperial（布拉格帝國咖啡廳）",
    "subtitle": "Café Imperial",
    "award": "精選餐廳",
    "rating": "4.6★",
    "price": "約 600–850 CZK／人（NT$850–1,190）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "每天 07–23。市區版 18:00 可，卡羅維瓦利版取消或改晚。餐後步行回房 31 分。",
    "transitTip": "火藥塔步行約 7 分，僅市區版訂位。",
    "dayHint": "5/7 18:00",
    "dayNumber": 12,
    "dishes": [
      {
        "name": "Braised Veal Cheeks（紅酒慢燉小牛頰配馬鈴薯泥）",
        "note": "全店必吃王牌主餐，入口即化｜約 545 CZK"
      },
      {
        "name": "Kulajda（南波希米亞蒔蘿菌菇水波蛋濃湯）",
        "note": "捷克傳統名湯天花板｜約 185 CZK"
      },
      {
        "name": "Beef Wellington / Imperial Cake（威靈頓牛排／帝國蛋糕）",
        "note": "想慶祝可直接升級招牌威靈頓牛排｜約 699 CZK"
      }
    ],
    "tip": "每天 07–23。市區版 18:00 可，卡羅維瓦利版取消或改晚。餐後步行回房 31 分。",
    "url": "https://cafeimperial.cz/kontakt/",
    "mapQuery": "Cafe Imperial Na Porici 15 Prague"
  },
  {
    "id": "mich-p-pho100",
    "photo": "./images/food/pho100_dish.jpg",
    "venuePhoto": "./images/venues/pho100_prague.jpg",
    "city": "布拉格",
    "country": "捷克",
    "name": "PHO 100（河內現磨越式河粉）",
    "subtitle": "PHO 100",
    "award": "精選餐廳",
    "rating": "4.6★",
    "price": "約 245–340 CZK／人（NT$345–480）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "Nádražní 300/100，平日 11–21，最後點餐 20:30。12:30 可，從鹿壕繞到 Smíchov 再去火藥塔多花交通時間。",
    "transitTip": "Nádražní 300/100，若不想繞路改老城用餐。",
    "dayHint": "5/7 12:30",
    "dayNumber": 12,
    "dishes": [
      {
        "name": "Phở Bò（隔夜慢熬牛骨高湯＋現磨鮮米河粉）",
        "note": "河內製麵機現作滑嫩米河粉配嫩牛肉與醃蒜片｜約 245 CZK"
      },
      {
        "name": "Phở Gà（舒肥嫩雞清甜河粉）",
        "note": "清爽鮮美、連吃多天歐餐後超解膩｜約 235 CZK"
      },
      {
        "name": "Bánh Quẩy（現炸酥脆越式油條）",
        "note": "在地老饕必加點，沾牛骨熱湯吃絕配｜約 45 CZK"
      }
    ],
    "tip": "Nádražní 300/100，平日 11–21，最後點餐 20:30。12:30 可，從鹿壕繞到 Smíchov 再去火藥塔多花交通時間。",
    "url": "https://www.pho100.cz/contact-us",
    "mapQuery": "PHO 100 Nadrazni 300/100 Prague"
  },
  {
    "id": "mich-b-94konyha",
    "photo": "./images/food/bp_94konyha_dish.jpg",
    "venuePhoto": "./images/venues/bp_94konyha.jpg",
    "city": "布達佩斯",
    "country": "匈牙利",
    "name": "94' Konyha & Bar（Király 街亞洲麵飯）",
    "subtitle": "94' Konyha & Bar",
    "award": "精選餐廳",
    "rating": "4.6★",
    "price": "約 4,200–5,800 HUF／人（NT$390–535）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "指南列 Király 39 週二至日 12–23，週一休。18:30 可，餐後去自由橋步行 31 分。",
    "transitTip": "Király 39，晚餐後直接回房。",
    "dayHint": "5/2 18:30",
    "dayNumber": 7,
    "dishes": [
      {
        "name": "94' Gohan（招牌 XO 醬嫩牛肉炒飯）",
        "note": "米其林評審點名必吃！香氣爆棚超撫慰台灣胃｜約 4,400 HUF"
      },
      {
        "name": "Phở Bò（西貢秘方清甜牛肉河粉）",
        "note": "香料濃郁熱湯配滑嫩河粉，連吃多日燉肉後超解膩｜約 3,900 HUF"
      },
      {
        "name": "Crispy Rock Shrimp / 鮮蝦春捲",
        "note": "雙人分享前菜，清爽酥脆超開胃｜約 3,200 HUF"
      }
    ],
    "tip": "指南列 Király 39 週二至日 12–23，週一休。18:30 可，餐後去自由橋步行 31 分。",
    "url": "https://guide.michelin.com/en/central-hungary/budapest/restaurant/94-konyha-bar",
    "mapQuery": "94' Konyha & Bar Kiraly utca 39 Budapest"
  },
  {
    "id": "mich-p-sugo",
    "photo": "./images/food/sugo_pasta_dish.jpg",
    "venuePhoto": "./images/venues/sugo_pasta_bar.jpg",
    "city": "布拉格",
    "country": "捷克",
    "name": "Sugo Pasta Bar（Karlín 手工義大利麵吧）",
    "subtitle": "Sugo Pasta Bar",
    "award": "精選餐廳",
    "rating": "4.7★",
    "price": "約 340–480 CZK／人（NT$475–670）",
    "bookingEase": "訂位與營業日請先向店家確認",
    "hoursNote": "Karlín 店平日 11–15、17–22:30，18:00 可。若晚餐後一定要拍橋，19:15 前結帳。",
    "transitTip": "往 Karlín 搭車約 26 分，19:15 前離開。",
    "dayHint": "5/6 18:00",
    "dayNumber": 11,
    "dishes": [
      {
        "name": "Rigatoni al Ragù（慢燉牛腱肉醬手工水管麵）",
        "note": "每日現擀麵體彈牙掛醬，招牌必點｜約 325 CZK"
      },
      {
        "name": "Casarecce con Guanciale（義式風乾豬頰羊奶起司麵）",
        "note": "鹹香濃郁、正統羅馬手法｜約 315 CZK"
      },
      {
        "name": "Tiramisugo（主廚招牌手作提拉米蘇）",
        "note": "口感綿密輕盈，雙人合點一份收尾滿分｜約 155 CZK"
      }
    ],
    "tip": "Karlín 店平日 11–15、17–22:30，18:00 可。若晚餐後一定要拍橋，19:15 前結帳。",
    "url": "https://www.sugopastabar.cz/",
    "mapQuery": "Sugo Pasta Bar Sokolovska 715/107 Prague"
  }
];

export const MICHELIN_BY_ID = Object.fromEntries(
  MICHELIN_RESTAURANTS.map((item) => [item.id, item])
);

export function resolveMealByCode(code, mealsDict, mealCities, fallbackCity = '') {
  if (mealsDict[code]) {
    return {
      code,
      city: mealCities[code[0]] || fallbackCity,
      ...mealsDict[code],
    };
  }
  if (EXTRA_MEALS[code]) {
    return {
      code,
      ...EXTRA_MEALS[code],
      city: EXTRA_MEALS[code].city || fallbackCity,
    };
  }
  const mich = MICHELIN_BY_ID[code];
  if (mich) {
    return {
      code,
      city: mich.city || fallbackCity,
      name: `${mich.name}（${mich.award}）`,
      dishPhoto: mich.photo,
      venuePhoto: mich.venuePhoto || null,
      url: mich.url,
      when: `${mich.rating} · ${mich.price}`,
      info: `【${mich.award} · ${mich.bookingEase}】${mich.tip}`,
      dishes: mich.dishes,
      orderTip: mich.transitTip,
      mapQuery: mich.mapQuery,
    };
  }
  return null;
}
