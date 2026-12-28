import { gardenBypass, stationBypass } from './salzburgWalk.js';
import { westbahnhof, parliament, bridgeReturn, imperialReturn, lakeReturn } from './transitPlans.js';
import { BR65, BR66 } from './flights.js';
// 每日交通與行程提醒，跟隨實際採用的方案。
export const routeNotes = [
  `依出發地搭機捷到 A13。交通穩定且已線上報到，19:45 到 T2，否則 19:15。BR65 指定日待確認，表定 ${BR65.depart} 起飛`,
  "維也納 T3 入境後搭 09:46 REX7 至 Wien Hbf，備 10:02 RJ752 或搭 VAB1，寄物後 U1 到 Stephansplatz，11:40 Trzesniewski 午餐，12:20 沿 Graben 步行，12:35 教堂外拍，13:15 購票，13:25–14:25 逛中殿，14:25–15:45 Graben 與 Kohlmarkt，15:45 霍夫堡，16:20 走往 Herrengasse 搭 U3 轉 U1，16:55 中央站分工取箱及採買，17:20 步行回房，17:40 安頓，18:00 晚餐",
  "08:30 離店，Wien Hbf 搭 08:49 U1 往 Leopoldau，08:53 在 Karlsplatz 下車，轉 08:58 U4 往 Hütteldorf，09:08 到 Schönbrunn。備班 08:55–09:11、08:58–09:14。09:24 正門，小型隨身包免寄物。坡頂來回步行，" + westbahnhof + "15:05–16:20 沿 Mariahilfer Straße 走逛 75 分，16:37 Neubaugasse 搭 U3 到 Stephansplatz。17:00 晚餐，18:55 步行 25 分到金色大廳，20:00 Camerata Classica，22:32 Karlsplatz 搭 U1 回站",
  "07:35 出發，U1 轉 U4 至 Kettenbrückengasse，08:15 納許市場，09:18 Oper 搭 D 路至美景宮。午餐後 14:00 國家圖書館，主線 15:40 歌劇院、16:15 Albertina 露台。若繞 STEFFL，16:00 離店，16:10 歌劇院、16:35 露台，17:00 樓下吃晚餐，18:10 卡爾教堂，19:21 Karlsplatz 搭 U2 到 Rathaus，19:45 市政廳廣場，20:36 U2 轉 U1 回總站，缺 4/29 車餐就補買",
  "Wien Hbf 至 Budapest Keleti，大箱優先從 F01314 搭 8E 或 7 到 Blaha Lujza tér M（F01166），M2 一站備案，先到飯店寄物，往市場從 Blaha 搭 4 或 6 至 Rákóczi tér 轉 M4 到 Fővám tér，15:40 離開市場，再搭 2 號電車去鏈橋，16:35 離開鏈橋，累了從 Deák 搭 M2 回 Blaha，17:25 SPAR 採買，17:55 領箱入住，選去河岸散步可搭 M2 往返 Deák",
  "Blaha Lujza tér 搭 M2 到 Deák 轉 M1 至 Széchenyi fürdő，10:35 離池，順暢最晚 10:40，出浴後直走午餐，下午公園步行，15:50 離開英雄廣場，到 Hősök tere 搭 M1 至 Opera，晚餐後步行回房",
  "M2 到 Széll Kálmán tér，查 16/16A 上城堡區，直達正常 11:00 離堡，否則 10:40 走，Dísz tér 搭 16 過河至 Deák，步行到 Cabrio，餐後回房休息，16:15 出門搭 M2 回 Deák，晚離席就留在市中心，17:05 走往 Jane Haining rakpart 7 號碼頭，18:05–18:25 在岸邊吃自備晚餐，依票面核對，下船後走到 Deák 搭 M2",
  "市集及會堂外觀步行，10:15 離開會堂，10:25 Tesco 採買 5/3 車餐，10:50 到 Astoria，約 11:00 搭 M2 至 Kossuth Lajos tér，午餐後步行，14:25 聖殿、15:30 鞋子、15:55 國會，" + parliament + "16:45–17:05 拍照再回佩斯，晚餐後步行回房，車餐不足才繞到 Tesco Rákóczi út 20",
  "08:05 離店，改道才提早到 07:45，Blaha Lujza tér M 搭 4/6 電車至 Nyugati，EC 278 到 Praha hl.n.，地鐵 C 往 Háje 到 I. P. Pavlova，Tesco 選買",
  "07:00 離店，可晚 15 分。老城端自行拍照，坎帕島、華倫斯坦花園，11:40 往午餐，搭 22 到 Národní divadlo，15:00 斯拉夫島選去，15:40 回劇院旁拍河景至 15:55，16:05 看劇院，16:25 往晚餐，步行或 Muzeum 搭 C 回住宿",
  "07:50 出門搭 22 前往 Pražský hrad，黃金巷 11:10–11:40，雨天或中午交接人多就提早到 10:50–11:20。午餐後經第三庭院入南花園，西側出，雨天可改聖喬治教堂，Malostranské náměstí 搭 22 回住宿區 Tesco",
  "地鐵 C 到 Vyšehrad，11:15 下坡至 Výtoň（改道或濕滑 10:50） 搭 17 到 Národní divadlo。14:15 未離席或瓦茨拉夫廣場工程繞路就直往老城，否則博物館只拍外觀，14:45 離開。16:00 天文鐘後往 Náměstí Republiky 搭 B 至 Křižíkova，20:20 十字軍廣場晚霞選去。" + bridgeReturn + "累了就從餐廳搭 B 轉 C",
  "22 電車至 Pohořelec，Brusnice 搭 22 在 Malostranská 轉 12 或 20 往 Anděl，搭 B 到 Náměstí Republiky，13:30 火藥塔及市民會館，14:40 黑聖母之屋選去，15:50 Palladium B2 買兩日常溫餐。17:00 步行赴晚餐。" + imperialReturn,
  "07:55 離店，地鐵 C 至 Praha hl.n.，09:20 IC 533 到 CK 火車站，拖箱步行至 Pension Faber，未約寄箱先到 Port 1560。13:50 往城堡，14:15 館塔，15:10 庭院，15:30 斗篷橋，15:50 取箱入住，17:25 往 Depo，19:35 老城廣場選去。誤車先查 10:45 經 České Budějovice，14:06 到則略過館塔",
  "08:40 輕裝往木橋再回房，09:40 退房，10:25 拖箱步行至 AN，11:45 FlixBus 至 Linz Wissensturm，步行進站，午餐準時吃完可在 13:50–14:15 先買備餐，15:26 WB732 至 Salzburg。缺今晚備餐及 D16–D18 常溫餐到 1 號 SPAR 補齊，17:15 仍未離站就吃備餐。步行到 Modus，18:00 已入住才經 Müllner Steg 赴啤酒館。若改鐵路 16:24 抵林茲，先吃晚餐，查 17:56 WB922",
  "06:30 離店，07:10 在 Salzburg Hbf J 站搭 840 直達 Königssee，09:00 首船。" + lakeReturn + "備船最遲 10:50。09:10 未就位就改湖岸，天晴路通才往 Malerwinkl，10:40 前原路折返。回岸先吃午餐，13:11 前吃完就位搭 13:26 的 840，否則搭 13:56 往鹽礦，14:30 可走探索步道，15:30 回入口，16:15 前到坑口，16:30 已開賣未訂，19:22 回 Salzburg，直接回房",
  "認得 F 站就 06:30 離店，不熟則 06:20，07:15 搭 150 到 Bad Ischl，準點可看柱廊，09:25 回站，10:04 搭 REX70 3410 至 Hallstatt Bahnhof，11:00 優先渡船進 Markt，12:00 備班，14:40 沿湖往南，最晚 16:10 起走經工區，16:45 到 Lahn，17:03 搭 544 續駛 541（18:03 備班要換車，僅 8 分），C 站走到 E 站，17:50 Bad Ischl 外帶晚餐，150 主班 18:24，備 18:54／19:24",
  "08:35 離店，09:15 搭 150 到 St. Gilgen，按 10:08 抵達，備 09:45→10:38，纜車營運待確認。13:30 搭船到 Markt 看白馬飯店與朝聖教堂，備 15:00 直走站牌，17:15 或 17:32 搭 546 到 Strobl 從 D 站走到 B 站。17:34–17:54 晚餐，17:32 備車則 17:51–18:11 吃。18:11 轉 150，備 18:41／19:11／19:40，各班提前 10 分吃完就位。",
  "Salzburg Hbf 寄物，08:40–09:15 花園，經 Marko-Feingold-Steg（馬卡特橋）及老城，自備餐且車站寄箱 11:35 經 Mozartsteg 過河回站，12:15 開始站內午餐，12:50 前取好箱，站內 SPAR 採買，14:07 搭 RJX 13161 回 Wien Hbf，缺餐在 Wien Hbf 補買就略過公園，步行入住，回房吃泡麵。飯店寄箱或買餐 11:15 走。" + gardenBypass + stationBypass,
  "07:00 離店，Wien Hbf 搭 18 路先到先搭（07:28 優先，備 07:34、07:40）到 Wien Westbahnhof，08:18 搭 CJX5 直達 Melk（備 09:18–10:21，12:00 前離院），步行至修道院及 Hafenspitz，13:50 搭船到 Krems/Stein，步行至 Krems Bahnhof（15:40 已離船且搭 17:52 可順看城門），原班 17:52（票種允許可搭 16:52 或 17:22），Spittelau 出站轉 D 電車往 Absberggasse，19:11–19:45 至 Hauptbahnhof Ost，步行回房",
  `步行至 Wien Hbf，08:23 REX7 直達機場，備 08:42／08:53。T3 出境大廳 09:30 找地勤，BR66 指定日待確認，表定 ${BR66.depart} 起飛`,
  `BR66 指定日待確認，表定 ${BR66.arrive} 抵達桃園 T2，通關後約 08:00–08:30 到 A13，依回家方向選車`,
  "地鐵 C 往 Letňany 至 Florenc，看站內看板找月台。RegioJet 3/5 樣本 08:30→10:45 到 Terminál。14:25 從 Pupp 步行回站，16:00→18:15，備 17:00→19:15。5/7 雙向待確認。回 Florenc 搭 C 往 Háje 至 I. P. Pavlova。",
  "09:05 離店，10:30 自然博物館，12:15 午餐，14:50 莫札特出生地，18:00 教堂廣場步行赴 Bärenwirt。",
  "08:35 離店，09:15 搭 150 到 St. Gilgen，按 10:08 抵達，備 09:45→10:38，十二角峰營運已確認時可改 09:05 離店搭 09:45。湖畔散步後 15:04 搭 150 直返，備 15:34、16:04",
];
