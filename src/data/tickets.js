import { concertLinks } from './viennaConcert.js';
import { salzburgSources, walkLinks } from './salzburgWalk.js';
import { sources } from './serviceSources.js';
import { roomMeals, hotWater, shops } from './roomMeals.js';
import { restaurantPlans } from './restaurantPlans.js';
// Plan numbers 22 and 23 are the Prague excursion and Salzburg rain alternatives.
const rail = ['訂票', 'ÖBB 火車・選 Book ticket', 'https://www.oebb.at/en/'];
const timetable = ['查班次', 'ÖBB 路線與月台', sources.rail];
const mav = ['訂票', 'MÁV 國際列車', 'https://jegy.mav.hu/'];
const regio = ['查班次', 'RegioJet・5/7 去回待確認，請查雙程', sources.regio];
const pid = ['查班次', '布拉格 PID', 'https://pid.cz/en/'];
const local = ['查班次', 'Salzburg Verkehr', 'https://salzburg-verkehr.at/'];
const bus150 = ['查班次', '150 平日表', sources.bus150];
const city = ['票務', '維也納 7 日票', 'https://www.wienerlinien.at/de/7-tage-wien'];

const albert = ['查營業', 'Palladium 地下二樓 Albert', 'https://www.palladiumpraha.cz/en/supermarket-albert/'];
const lockers = ['查寄物', 'Wien Hbf 地下層數位櫃', 'https://hauptbahnhofcity.oebb.at/de/services/schliessfaecher'];

const flights = [
  ['查航廈', '維也納機場航空公司與航廈', sources.vieAirlines],
  ['查班次', '長榮 BR65／BR66 指定日班表', sources.eva],
  ['查動態', '長榮到離動態', sources.status],
];
const evaApps = [
  ['App', '長榮航空・iPhone', sources.evaIos],
  ['App', '長榮航空・Android', sources.evaAndroid],
];
const budapestTickets = product => [
  ['購票 App', 'BudapestGO・iPhone・' + product, 'https://apps.apple.com/tw/app/budapestgo/id916193835'],
  ['購票 App', 'BudapestGO・Android・' + product, 'https://play.google.com/store/apps/details?id=hu.webvalto.bkkfutar'],
];
const airportMrt = ['查班次', '機捷 A13 第二航廈', sources.a13];
const bkk = ['查班次', 'BudapestGO 路線與改道', 'https://go.bkk.hu/'];
export const TICKETS = {
  0: [...flights, ['查規定', '長榮桃園 T2 人工服務與託運', sources.evaTpe],
    ['查動態', '桃園 4/25 起飛・選深夜時段看櫃檯與登機門', sources.tpeDepart], ...evaApps,
    ['查班次', '機捷去程・4/22 查 4/25', sources.tymetro], ['查班次', 'A1 台北車站・依出發地選站', sources.a1], airportMrt,
    ['備案', '台北轉運站 1819', sources.bus1819], ['查規定', 'ETIAS 適用日期', 'https://travel-europe.europa.eu/etias']],
  1: [['查動態', '維也納 4/26 抵達・BR65', sources.arrivals], ...flights, rail, timetable, lockers, city,
    ['查班次', '4/26 機場往中央站・09:46 REX7', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Flughafen+Wien&Z=Wien+Hbf&date=26.04.2027&time=09:30&start=1'],
    ['備案', '4/26 後班 REX7・10:16', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Flughafen+Wien&Z=Wien+Hbf&date=26.04.2027&time=10:15&start=1'],
    ['查班次', '4/26 U1 往 Stephansplatz・11:12 赴午餐', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Hbf&Z=Wien+Stephansplatz+%28U%29&date=26.04.2027&time=11:10&start=1'],
    ['查班次', '4/26 Herrengasse 回中央站・16:35', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Herrengasse+%28U%29&Z=Wien+Hbf&date=26.04.2027&time=16:33&start=1'],
    ['參觀','聖史蒂芬大教堂開放時間',sources.cathedral]],
  2: [['訂票', '美泉宮短版 State Apartments・10:00 待確認', 'https://www.imperialtickets.com/en/schoenbrunn-palace/state-apartments-ticket/62?_locale=en'],
    ['查票種', '美泉宮短版・約 40 分', 'https://www.schoenbrunn.at/en/all-tickets/state-apartments'],
    ['查菜單', 'Café Gloriette 坡頂輕食', 'https://www.gloriette-cafe.at/kulinarik/'],
    ['查營業', '咖啡廳・限 Sisi Buffet 可訂位', 'https://www.gloriette-cafe.at/'],
    ['施工', '美泉宮典禮廳修復與通行', 'https://www.schoenbrunn.at/en/about-schoenbrunn/science-research/hall-of-ceremonies'],
    ['查班次','4/27 08:49 U1 轉 U4 往美泉宮','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Hbf&Z=Wien+Sch%F6nbrunn+%28U%29&date=27.04.2027&time=08:49&start=1'],
    ['查班次','4/27 U4・14:35 美泉宮 → Längenfeldgasse','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Sch%F6nbrunn+%28U%29&Z=Wien+L%E4ngenfeldgasse+%28U%29&date=27.04.2027&time=14:35&start=1'],
    ['查班次','4/27 U6・14:49 Längenfeldgasse → 西站','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+L%E4ngenfeldgasse+%28U%29&Z=Wien+Westbahnhof&date=27.04.2027&time=14:49&start=1'],
    ['查班次','4/27 Neubaugasse U3 往晚餐','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Neubaugasse+%28U%29&Z=Wien+Stephansplatz&date=27.04.2027&time=16:35&start=1'],
    ...concertLinks.map(([title, url], i) => [i ? '查詢' : '選位', title, url]),
    ['查規定', '金色大廳入場及禁止攜帶物品', sources.concertRules],
    ['查班次', '4/27 音樂會後 Karlsplatz U1', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Karlsplatz&Z=Wien+Hbf&date=27.04.2027&time=22:20&start=1'],
    ['查班次', 'WienMobil・U4 當日路線', 'https://www.wienmobil.at/']],
  3: [
    ['查班次','4/28 U1 轉 U4 往納許市場','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Hbf&Z=Wien+Kettenbr%FCckengasse+%28U%29&date=28.04.2027&time=07:55&start=1'],
    ['查班次','4/28 Oper 搭 D 路往美景宮','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Oper&Z=Wien+Schloss+Belvedere&date=28.04.2027&time=09:15&start=1'],
    ['查營業','4/28 納許市場','https://www.wien.gv.at/freizeit/naschmarkt'],
    ['查營業','4/28 STEFFL・Jellycat 備案','https://www.steffl-vienna.at/de/brands/jellycat'],
    ['查營業', '4/29 車餐補買・中央車站 EG134', shops.pronto.url],
    ['查班次','4/28 Karlsplatz 往市政廳','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Karlsplatz&Z=Wien+Rathaus+%28U%29&date=28.04.2027&time=19:15&start=1'],
    ['查班次','4/28 Rathaus 返程','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Rathaus+%28U%29&Z=Wien+Hbf&date=28.04.2027&time=20:35&start=1'],
    ['看機位', 'Albertina 入口露台與歌劇院', 'https://www.wien.info/en/see-do/discover-vienna/instagrammable-vienna-907070'],
    ['查開放', '國家圖書館臨時公告', 'https://www.onb.ac.at/en/museums/state-hall'],
    ['訂票', '國家圖書館 Prunksaal・14:00 到場', 'https://ticket.onb.ac.at/eintritt_prunksaal'],
  ],
  4: [
    ['查車型', 'BKK 低地板公車', sources.bkkAccess],
    ['查班次','4/29 RJX1269・09:40 直達','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Hbf&Z=Budapest-Keleti&date=29.04.2027&time=09:35&start=1'],
    ['備案','4/29 直達備班・11:40 或 12:42','https://fahrplan.oebb.at/bin/query.exe/en?S=Wien+Hbf&Z=Budapest-Keleti&date=29.04.2027&time=11:35&start=1'],
    ['查開放','中央市場','https://piaconline.hu/en/central-market-hall/'],
    ['查班次','BKK 開放班表・4/29–5/3 請查 BudapestGO','https://opendata.bkk.hu/data-sources'],
    ['查寄物','The Honest・24 小時接待櫃檯','https://www.chicandbasic.com/en/hotel-the-honest-budapest/services/'],rail, timetable, mav, ['查班次','BudapestGO・Keleti 搭 8E 或 7', bkk[2]], ...budapestTickets('72 小時票')],
  5: [bkk, ['查開放','浴場時段與維修','https://www.szechenyibath.hu/opening-hours'], ['景點', '音樂之家外觀', 'https://zenehaza.hu/en'],
    ['查規定', '塞切尼溫泉票券與常見問題', 'https://www.szechenyibath.hu/faq'],
    ['查票價', '塞切尼溫泉 2027', 'https://www.szechenyibath.hu/prices-2027'],
    ['查入口', 'Bath 一般票與 Spa 快速通道', 'https://www.szechenyibath.hu/szechenyi-bath-entrances'],
    ['訂票', '塞切尼溫泉', 'https://jegyek.szechenyifurdo.hu/'],
  ],
  6: [['查班次', 'BudapestGO・16 號過河，5/1 假日班次待確認', bkk[2]], ['查碼頭','Legenda 7 號碼頭',sources.legendaPier], ['備案','夜船改班須至碼頭詢位','https://legenda.hu/en/faq'],
    ['菜單', 'Cabrio・季節示例', 'https://cabriobudapest.hu/menu/'],
    ['備案', 'Marumba・查位', 'https://marumba.hu/en/contact/'], ['選購', 'Legenda・Danube Legend 20:00', sources.legenda]],
  7: [bkk, ['查票價', 'BKK 市區票價', sources.bkkPrices], ['訂位','Hungarikum 線上預約','https://hungarikumbisztro.hu/'], ['查營業','Szimpla 週日市集待確認','https://szimpla.hu/'],
    ['查開放','聖史蒂芬聖殿與彌撒','https://bazilikabudapest.hu/en/nyitvatartas/'],
    ['票務', '聖史蒂芬聖殿中殿', 'https://bazilikabudapest.hu/en/jegyarak/'],
    ['查營業', '10:25 Tesco Astoria・Rákóczi út 1–3', sources.tescoAstoria],
    ['備案', '晚餐後補買・Tesco Rákóczi út 20', 'https://tesco.hu/aruhazak/budapest/r%C3%A1k%C3%B3czi-%C3%BAt-20.'],
    ['備案', 'Kisharang・只接受現場候位', 'https://kisharang.hu/kapcsolat/'],
    ...budapestTickets('24 小時票或單次票'),
  ],
  8: [
    mav, ['訂票', 'ČD 捷克鐵路', 'https://www.cd.cz/en/'],
    ['查班次', '5/3 EC 278・09:30', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Budapest-Nyugati&Z=Praha+hl.n.&date=03.05.2027&time=09:00&start=1'],
    ['查班次', 'BudapestGO・電車 4/6 至西站', 'https://go.bkk.hu/'], pid,
    ['票務', 'PID・72h、24h 及補票', 'https://pid.cz/en/tickets-and-fare/'],
    ['查規定', 'PID・行李票', 'https://pid.cz/en/luggage-and-dogs/'],
  ],
  9: [pid, ['查開放', '華倫斯坦花園', 'https://prague.eu/en/objevujte/wallenstein-garden-valdstejnska-zahrada'], ['訂位', 'U Glaubiců・12:00', 'https://uglaubicu.com/en/contact/']],
  10: [pid, ['查管制','聖維特教堂・5 月禮拜待公布','https://www.katedralasvatehovita.cz/bohosluzby/?datum=202705'], ['查開放', '布拉格城堡・開放及臨時管制', 'https://prague.eu/en/objevujte/prague-castle-prazsky-hrad/'], ['查開放', '布拉格城堡花園・含南花園', 'https://prague.eu/en/objevujte/prague-castle-gardens-zahrady-prazskeho-hradu/'], ['票價', '布拉格城堡套票・官網價目表 PDF', 'https://www.hrad.cz/file/edee/cs/prazsky-hrad-pro-navstevniky/vstupenky/prazsky-hrad_cenik-vstupu_a3_en.pdf']],
  11: [pid,
    ['查施工','DPP・瓦茨拉夫廣場及 Muzeum 工程',sources.pragueWorks],
    ['備案地圖','避開工程・Alma 步行至老城廣場','https://www.google.com/maps/dir/?api=1&origin=Alma+Restaurant+V+Jirch%C3%A1%C5%99%C3%ADch+Praha&destination=Starom%C4%9Bstsk%C3%A9+n%C3%A1m%C4%9Bst%C3%AD+Praha&travelmode=walking'],
    ['查規定', 'PID・手機票啟用', 'https://pid.cz/en/tickets-and-fare/how-to-buy-ticket/'], ['查開放', '高堡', 'https://prague.eu/en/objevujte/vysehrad/'], ['查報時', '天文鐘・16:00', 'https://prague.eu/en/objevujte/old-town-hall-with-astronomical-clock-staromestska-radnice-s-orlojem/']],
  12: [pid, ['查景點','黑聖母之屋・只看外觀','https://www.upm.cz/en/visiting/getting-here/'], ['查寄物','Faber・先確認寄箱及取匙',sources.faber], ['備案訂位','Next Door by Imperial','https://next-door.cz/en/reservation/'], ['查景點', '火藥塔・只看外觀', 'https://prague.eu/en/objevujte/powder-gate-tower-prasna-brana/'], albert],
  13: [
    ['查寄物','Faber 自助鑰匙盒・提前寄箱另約',sources.faber],
    ['查寄物','Faber 聯絡方式','https://www.pensionfaber.cz/en/contact/'],
    ['查寄物','旅遊局寄物點與營業資訊',sources.port],
    ['備案地圖','CK 火車站步行至 Port 1560 寄物・定位到園區','https://www.google.com/maps/dir/?api=1&origin=Cesky+Krumlov+railway+station&destination=Port+1560+Pivovarska+27+Cesky+Krumlov&travelmode=walking'],
    ['備案地圖','寄好箱・Port 1560 步行到城堡博物館','https://www.google.com/maps/dir/?api=1&origin=Port+1560+Pivovarska+27+Cesky+Krumlov&destination=Castle+Museum+Cesky+Krumlov&travelmode=walking'],
    ['備案地圖','取回大箱・Port 1560 步行回 Pension Faber','https://www.google.com/maps/dir/?api=1&origin=Port+1560+Pivovarska+27+Cesky+Krumlov&destination=Pension+Faber+Latran+38+Cesky+Krumlov&travelmode=walking'],
    ['訂票','ČD・Praha hl.n. → Český Krumlov・IC 533 09:20','https://www.cd.cz/en/'], timetable, pid,
    ['查班次', '5/8 IC 533・09:20 直達', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Praha+hl.n.&Z=Cesky+Krumlov&date=08.05.2027&time=09:00&start=1'],
    ['票務', '城堡博物館與彩繪塔・14:15 自遊', 'https://www.zamek-ceskykrumlov.cz/en/visitors-information/tours/1077-castle-museum'],
    ['查開放', '城堡 5 月開放時間', 'https://zamek-ceskykrumlov.cz/en/plan-your-visit/opening-hours'],
    ['訂位', 'Depo・17:45 假日待確認', 'https://www.depokrumlov.cz/kontakty'],
  ],
  14: [['訂票', 'FlixBus・CK AN 11:45 → Linz Wissensturm・選兩人', 'https://shop.flixbus.com/search?departureCity=40e1af21-8646-11e6-9066-549f350fcb0c&arrivalCity=40dbff67-8646-11e6-9066-549f350fcb0c&route=%C4%8Cesk%C3%BD+Krumlov-Linz&rideDate=09.05.2027&adult=2&_locale=en_US'], ['訂票','WESTbahn・Linz Hbf 15:26 → Salzburg Hbf・WB732','https://westbahn.at/en/'], rail, timetable,
    ['查營業', 'Linz Hbf・SPAR 週日採買', sources.linzShop],
    ['查班次', '5/9 WB732・15:26', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Linz+Hbf&Z=Salzburg+Hbf&date=09.05.2027&time=15:20&start=1'],
    ['備案', '5/9 停駛備案・CK 火車站至 Linz', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Cesky+Krumlov&Z=Linz+Hbf&date=09.05.2027&time=11:30&start=1'],
    ['查規定','FlixBus 車底箱 20 kg、隨身包 7 kg',sources.flixBags],
    ['備案地圖','客運停駛・AN 步行到 CK 火車站','https://www.google.com/maps/dir/?api=1&origin=Autobusove+nadrazi+Nemocnicni+586+Cesky+Krumlov&destination=Cesky+Krumlov+railway+station&travelmode=walking'],
    ['備案','5/9 停駛接續・Linz 17:56 WB922','https://fahrplan.oebb.at/bin/query.exe/en?S=Linz+Hbf&Z=Salzburg+Hbf&date=09.05.2027&time=17:00&start=1'],
    ['備案','5/9 晚到林茲・19:26 WB11968','https://fahrplan.oebb.at/bin/query.exe/en?S=Linz+Hbf&Z=Salzburg+Hbf&date=09.05.2027&time=18:45&start=1'],
    ['查規定','WESTbahn 票種及票價規定','https://westbahn.at/en/questions-answers/faq/my-journey/152'],
    ['查營業','SPAR・Salzburg Hbf 1 號店週日',sources.salzburgShop],
    ['查設備', 'Hotel Modus・HRS 房型及熱水壺', 'https://www.hrs.com/en/hotel/1062798'],
    ['查營業', 'Augustiner Bräu Mülln', 'https://www.augustinerbier.at/opening-hours.html'],
  ],
  15: [
    ['訂票', '鹽礦・16:30 已開賣未訂，先選 2 位成人', 'https://www.salzbergwerk.de/en/ticketshop/'],
    ['訂票', '國王湖・5/10 去程時段待查，回程排隊', sources.kingShop],
    ['票務', '國王湖往返 St. Bartholomä・現行 €23.40', sources.kingFares],
    ['查班次', '國王湖 2027 船表・看季前欄', sources.king],
    ['查班次', '840 去回程・07:10 去、13:26 往鹽礦、19:22 回', sources.bus840],
    ['查規定', '國王湖・第 5 頁建議提前 20 分到棧橋', 'https://www.seenschifffahrt.de/fileadmin/user_upload/Allgemeine_Kundeninfos/AGB_Onlineverkauf.pdf#page=5'],
    ['備案','國王湖無船備案・Malerwinkl 展望點，原路折返',sources.malerwinkl],
    ['景點', '鹽礦探索步道・僅準時且路況好時選走', sources.saltTrail],
    ['查規定', '鹽礦・第 18 條個人網購票不能退換', sources.saltRules],
    ['備案', '錯過 19:22 直達・19:52 反向轉火車', 'https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Berchtesgaden+Salzbergwerk+%28B305%29&Z=Salzburg+Hbf&date=10.05.2027&time=19:30'],
    ['備案', 'Freilassing 轉 S3・21:36', 'https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Freilassing+%28Oberbayern%29+Bahnhof&Z=Salzburg+Hbf&date=10.05.2027&time=21:20'],
  ],
  16: [rail, timetable, bus150,
    ['景點', 'Bad Ischl 柱廊外觀・09:10 折返', sources.trinkhalle],
    ['查施工','Seestraße 工程・依標示走行人通道','https://maps.doris.at/themen/verkehr/evisbaustellenmeldung.aspx?id=dc83a153-bec7-49c0-b30c-fffea3c1c29d'],
    ['查班次', '150 往 Bad Ischl・07:15', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Salzburg+Hbf&Z=Bad+Ischl+Bahnhof&date=11.05.2027&time=07:10&start=1'],
    ['備案', '150・07:45 或 150X・08:00', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Salzburg+Hbf&Z=Bad+Ischl+Bahnhof&date=11.05.2027&time=07:40&start=1'],
    ['查班次', 'REX70 3410 往 Hallstatt・10:04', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Bad+Ischl+Bahnhof&Z=Hallstatt+Bahnhof&date=11.05.2027&time=09:55&start=1'],
    ['備案', 'IC 1118・10:28 或 R70・11:10', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Bad+Ischl+Bahnhof&Z=Hallstatt+Bahnhof&date=11.05.2027&time=10:20&start=1'],
    ['備案', '停航備案・541 直達 Lahn', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Bad+Ischl+Bahnhof&Z=Hallstatt+Lahn&date=11.05.2027&time=09:30&start=1'],
    ['備案', '錯過 17:03・18:03 須轉車', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Hallstatt+Lahn&Z=Bad+Ischl+Bahnhof&date=11.05.2027&time=18:00&start=1'],
    ['備案', '錯過 18:20 的 541・查 19:20', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Hallstatt+Gosaumuehle&Z=Bad+Ischl+Bahnhof&date=11.05.2027&time=18:15&start=1'],
    ['備案', '晚回備案・150 轉乘 20:24 起', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Bad+Ischl+Bahnhof&Z=Salzburg+Hbf&date=11.05.2027&time=19:45&start=1'],
    ['查班次','Bad Ischl 轉 150・18:24','https://fahrplan.oebb.at/bin/query.exe/en?S=Bad+Ischl+Bahnhof&Z=Salzburg+Hbf&date=11.05.2027&time=18:20&start=1'],
    ['備案','Bad Ischl 轉 150・18:54','https://fahrplan.oebb.at/bin/query.exe/en?S=Bad+Ischl+Bahnhof&Z=Salzburg+Hbf&date=11.05.2027&time=18:50&start=1'],
    ['備案','Bad Ischl 轉 150・備班 19:24／應急 19:54','https://fahrplan.oebb.at/bin/query.exe/en?S=Bad+Ischl+Bahnhof&Z=Salzburg+Hbf&date=11.05.2027&time=19:20&start=1'],
    ['查班次', '車站 → 村・11:00 渡船', sources.hallstatt],
    ['查班次','17:03 Lahn → Bad Ischl・544 續駛 541','https://fahrplan.oebb.at/bin/query.exe/en?S=Hallstatt+Lahn&Z=Bad+Ischl+Bahnhof&date=11.05.2027&time=17:00&start=1'],
  ],
  24: [['訂票', '十二角峰來回・五月待確認', sources.horn], bus150,
    ['查班次', '150 往 St. Gilgen・09:15', sources.gilgen150],
    ['查班次', '150 直返・15:04', 'https://fahrplan.oebb.at/bin/query.exe/en?S=St.+Gilgen+Busbahnhof&Z=Salzburg+Hbf&date=12.05.2027&time=14:55&start=1'], local],
  17: [['訂票', '十二角峰來回・選 Ticket-Shop（營運待確認）', sources.horn],
    ['查班次', '聖沃夫岡湖 2027 年刊・第 20–21 頁船表、第 26 頁票價', sources.ship],
    ['訂票', '聖沃夫岡湖單程・選 Tickets buchen', sources.shipShop], bus150,
    ['查班次', '150 往 St. Gilgen・09:15', sources.gilgen150],
    ['備案', '150 直返・15:04／15:34／16:04', 'https://fahrplan.oebb.at/bin/query.exe/en?S=St.+Gilgen+Busbahnhof&Z=Salzburg+Hbf&date=12.05.2027&time=14:55&start=1'],
    ['查班次', '546 往 Strobl・17:15', 'https://fahrplan.oebb.at/bin/query.exe/en?S=St.+Wolfgang+im+Salzkammergut+Markt&Z=Strobl+Busbahnhof&date=12.05.2027&time=17:00&start=1'],
    ['查班次', '150 回程・18:11', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Strobl+Busbahnhof&Z=Salzburg+Hbf&date=12.05.2027&time=18:05&start=1'],
    ['備案', '150 備班・18:41／19:11／19:40', 'https://fahrplan.oebb.at/bin/query.exe/en?S=Strobl+Busbahnhof&Z=Salzburg+Hbf&date=12.05.2027&time=18:25&start=1'],
    ['景點', '早船選去・聖沃夫岡朝聖教堂', sources.wolfChurch],
    ['查班次', '546 回程・平日表', 'https://www.ooevv.at/fileadmin/OOEVV/Downloads/Fahrplaene/546.pdf'],
    ['查規定', '住宿交通票涵蓋 150 與 546', 'https://salzburg-verkehr.at/en/mccom_faq/is-the-trip-to-st-wolfgang-im-salzkammergut-included-in-the-guest-mobility-ticket/'], local],
  18: [
    ...salzburgSources.map(([name, url]) => ['查動線', name, url]),
    ...walkLinks.map(({name, url}, i) => [i ? '備案' : '步行', name, url]),
    ['查營業', 'SPAR・Salzburg Hbf 1 號店', sources.salzburgShop],
    ['查營業','缺餐才補買・Wien Hbf 地面層 EG134',shops.pronto.url], ['查開放','米拉貝爾花園及橘園','https://www.salzburg.info/en/sights/top10/mirabell-palace-gardens'],['寄物','Salzburg Hbf・Tamburi 預約',sources.lockers],['寄物','寄物櫃實景及位置','https://www.seat61.com/stations/salzburg.htm'],rail, ['時刻','5/13 Salzburg Hbf → Wien Hbf','https://fahrplan.oebb.at/bin/query.exe/en?S=Salzburg+Hbf&Z=Wien+Hbf&date=13.05.2027&time=14:00&start=1'], ['景點','Helmut-Zilk-Park','https://www.wien.gv.at/freizeit/helmut-zilk-park']],
  19: [
    ['查班次','5/14 電車 18・先到先搭，07:28 優先往西站','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Hbf&Z=Wien%20Westbahnhof&date=14.05.2027&time=07:24'],
    ['備案','5/14 電車 18・07:34／07:40 備班','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Hbf&Z=Wien%20Westbahnhof&date=14.05.2027&time=07:33'],
    ['訂票', 'DDSG・Melk 至 Krems/Stein・13:50', sources.ddsg],
    ['票務', '梅爾克修道院散客', sources.abbey],
    ['查班次','5/14 西站直達 Melk・08:18','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Westbahnhof&Z=Melk&date=14.05.2027&time=08:10'],
    ['備案','5/14 西站直達 Melk・09:18 備班','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Westbahnhof&Z=Melk&date=14.05.2027&time=09:12'],
    ['備案','5/14 停航・Melk 回西站','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Melk&Z=Wien%20Westbahnhof&date=14.05.2027&time=13:35'],
    ['景點','準時到 Krems 選去・Steiner Tor 城門',sources.kremsGate],
    ['查班次','5/14 Krems 至 Spittelau・17:52','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Krems%2FDonau%20Bahnhof&Z=Wien%20Spittelau&date=14.05.2027&time=17:45'],
    ['備案','5/14 Krems 提早回城・16:52／17:22','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Krems%2FDonau%20Bahnhof&Z=Wien%20Spittelau&date=14.05.2027&time=16:40'],
    ['備案','5/14 Spittelau・早回 D 電車 18:10','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Spittelau&Z=Wien%20Hbf&date=14.05.2027&time=18:02'],
    ['備案','5/14 Spittelau・早回 D 電車 18:40','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Spittelau&Z=Wien%20Hbf&date=14.05.2027&time=18:35'],
    ['查班次','5/14 Spittelau → Hbf Ost・D 電車 19:11','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Spittelau&Z=Wien%20Hbf&date=14.05.2027&time=19:00'],
    ['備案','5/14 備案 Spittelau → Karlsplatz・U4','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Spittelau&Z=Wien%20Karlsplatz%20%28U%29&date=14.05.2027&time=19:00'],
    ['備案','5/14 備案 Karlsplatz → Wien Hbf・U1','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Karlsplatz%20%28U%29&Z=Wien%20Hbf&date=14.05.2027&time=19:16'],
    ['訂票','ÖBB・選 Book ticket now 分開查 Melk 去程、Krems 回程','https://www.oebb.at/en/tickets-kundenkarten/weg-zum-ticket'], timetable, ['查班次', 'WienMobil・18 路與 D 電車', 'https://www.wienmobil.at/'],
  ],
  20: [...flights, ['查規定', '長榮維也納 T3 人工服務與自助託運', sources.evaVie],
    ['查動態', '維也納 5/15 起飛・BR66', sources.departures], ['查規定', '維也納機場報到指引', sources.vieCheckin],
    ...evaApps, rail, timetable,
    ['查班次', '5/15 直達機場・08:23', 'https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Hbf&Z=Flughafen%20Wien&date=15.05.2027&time=08:16'],
    ['備案', '5/15 直達機場・08:42', 'https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Hbf&Z=Flughafen%20Wien&date=15.05.2027&time=08:38'],
    ['備案', '5/15 備班・08:53 起', 'https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Hbf&Z=Flughafen%20Wien&date=15.05.2027&time=08:49'], ['備案', 'T3 付費快速安檢', 'https://viennaairport.com/en/fasttrack'],
    ['查班次', '機場巴士 VAB1', 'https://viennaairport.com/en/passengers/arrival__parking/bus_connections'],
    ['查規定','DEV 自助機・護照與登機證 PDF', sources.dev],
    ['查規定', '機場退稅 DEV', 'https://viennaairport.com/en/passengers/airport/vat_refund']],
  21: [['查規定','回台檢疫・動物產品',sources.food], ['查規定','回台檢疫・蔬果',sources.fruit], ['查動態', '桃園 5/16 抵達・BR66 行李轉盤', sources.tpeArrive], ...flights, ['查班次', '機捷返家・5/13 查 5/16', sources.tymetro], airportMrt, ['備案', '1819 回台北', sources.bus1819], ['備案','5089 往高鐵桃園站・站址 PDF', sources.bus5089]],
  22: [regio, ['查調表', '捷克調表日 PDF', sources.busChange], ['查寄物','Faber・先確認寄箱及取匙',sources.faber], ['查班次','RegioJet 當期路線與效期', sources.regioSchedule], pid, ['查開放', '熱泉迴廊', 'https://www.karlovyvary.cz/en/vridelni-kolonada'], ['查營業', 'Café Pupp', 'https://www.pupp.cz/cafe-pupp']],
  23: [['市圖', '薩爾茲堡步行市圖 PDF', sources.salzburgMap], ['訂位', '雨備 Bärenwirt・Müllner Hauptstraße 8', 'https://felleis-knittelfelder.at/baerenwirt/'], ['票務', '自然博物館', 'https://www.hausdernatur.at/en/hours-and-prices.html'],
    ['票務', '莫札特出生地', 'https://mozarteum.at/en/mozart-museums/mozarts-birthplace']],
};

for (const meal of Object.values(restaurantPlans)) {
  TICKETS[meal.plan].push([meal.booking ? '訂位' : '現場候位', meal.name + ' · ' + meal.time, meal.booking ?? meal.info]);
}

for (const [plan, { shop, stay }] of Object.entries({ ...roomMeals, 16: { shop: 'sbShop', stay: 'S1' }, 10: { shop: 'tesco' }, 14: { shop: 'sbShop' } })) {
  TICKETS[plan].push(['查營業', shops[shop].linkTitle ?? shops[shop].name, shops[shop].url]);
  if (stay === 'V2') TICKETS[plan].push(['查聯絡', 'B&B Wien-Hbf 地圖・熱水需另洽飯店', hotWater[stay].url]);
  else if (stay) TICKETS[plan].push(['查設備', stay === 'S1' ? 'Hotel Modus・Booking 可能要求驗證' : '住宿熱水與房型', hotWater[stay].url]);
}

/** The two lake trips can exchange dates without changing their routes. */
function datedTickets(day) {
  const links = TICKETS[day.plan] ?? [];
  if (day.earlyShopping) return [...links, albert];
  if (![16, 17, 24].includes(day.plan)) return links;
  const date = day.id.split('-').reverse().join('.');
  return links.map(([kind, label, url]) => [
    kind,
    label.replace(/5\/1[12](?!\d)/g, day.day),
    url.replace(/date=1[12]\.05\.2027/g, 'date=' + date),
  ]);
}

// Keep fallback links searchable and dated, but separate from the booking list.
export function ticketGroups(day) {
  const primary = [], notes = [];
  for (const link of datedTickets(day)) {
    (link[0].startsWith('備案') ? notes : primary).push(link);
  }
  return { primary, notes };
}

export function ticketsForDay(day) {
  const { primary, notes } = ticketGroups(day);
  return [...primary, ...notes];
}
