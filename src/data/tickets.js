import { roomMeals, hotWater, shops } from './roomMeals.js';
import { restaurantPlans } from './restaurantPlans.js';
// Plan numbers 22 and 23 are the Prague excursion and Salzburg rain alternatives.
const rail = ['訂票', 'ÖBB 火車・選 Book ticket', 'https://www.oebb.at/en/'];
const timetable = ['查班次', 'ÖBB 路線與月台', 'https://fahrplan.oebb.at/'];
const mav = ['訂票', 'MÁV 國際列車', 'https://jegy.mav.hu/'];
const regio = ['訂票', 'RegioJet 巴士', 'https://regiojet.com/'];
const pid = ['查班次', '布拉格 PID', 'https://pid.cz/en/'];
const local = ['查班次', 'Salzburg Verkehr', 'https://salzburg-verkehr.at/'];
const bus150 = ['查班次', '150 平日表', 'https://salzburg-verkehr.at/wp-content/uploads/2026/11/Buchseite-93-150-M-j27-10-1.pdf'];
const city = ['票務', '維也納 7 日票', 'https://www.wienerlinien.at/de/7-tage-wien'];

const lockers = ['查寄物', 'Wien Hbf 地下層數位櫃', 'https://hauptbahnhofcity.oebb.at/de/services/schliessfaecher'];

const flights = ['查班次', '長榮 BR65／BR66 班表', 'https://booking.evaair.com/flyeva/eva/b2c/flight-schedules.aspx?lang=de-at'];
const airportMrt = ['查班次', '機捷 A13 第二航廈', 'https://www.tymetro.com.tw/tymetro-new/tw/_pages/travel-guide/dep-A13'];
const bkk = ['查班次', 'BudapestGO 路線與改道', 'https://go.bkk.hu/'];
export const TICKETS = {
  0: [airportMrt, flights, ['查規定', '長榮桃園站報到與自助託運', 'https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/worldwide-airports/?countryCode=TPE'], ['查規定', 'ETIAS 適用日期', 'https://travel-europe.europa.eu/etias']],
  1: [rail, timetable, lockers, city, ['參觀','聖史蒂芬大教堂開放時間','https://stephansdom-wien.at/']],
  2: [['訂票', '美泉宮短版 State Apartments・10:00 待確認', 'https://www.imperialtickets.com/en/schoenbrunn-palace/state-apartments-ticket/62?_locale=en'],
    ['查票種', '美泉宮短版・約 40 分', 'https://www.schoenbrunn.at/en/all-tickets/state-apartments'],
    ['查菜單', 'Café Gloriette 坡頂輕食', 'https://www.gloriette-cafe.at/kulinarik/'],
    ['聯絡', '咖啡廳營業時間與訂位詢問', 'https://www.gloriette-cafe.at/kontakt/'],
    ['查班次', 'WienMobil・U4 當日路線', 'https://www.wienmobil.at/']],
  3: [
    ['訂票', '4/28 金色大廳 20:15', 'https://musikverein.at/en/konzert/wiener-mozart-orchester-000670e0'],
    ['訂票', '國家圖書館 Prunksaal・14:20 目標', 'https://ticket.onb.ac.at/eintritt_prunksaal'],
  ],
  4: [['查寄物','The Honest・24 小時接待櫃檯','https://www.chicandbasic.com/en/hotel-the-honest-budapest/services/'],rail, timetable, mav, bkk, ['票務', 'BKK 72 小時票・驗證時改用 BudapestGO', 'https://bkk.hu/en/tickets-and-passes/prices/72-hour-budapest-travelcard']],
  5: [bkk, ['景點', '音樂之家外觀', 'https://zenehaza.hu/en'],
    ['訂票', '塞切尼溫泉', 'https://jegyek.szechenyifurdo.hu/'],
  ],
  6: [bkk, ['查班次', '16 號公車・勞動節待確認', 'https://bkk.hu/en/timetables/16/'],
    ['菜單', 'Cabrio・季節示例', 'https://cabriobudapest.hu/menu/'],
    ['備案', 'Marumba・查位', 'https://marumba.hu/en/contact/'], ['選購', 'Legenda・Danube Legend 20:00', 'https://legenda.hu/en/ticket-purchase']],
  7: [bkk, ['訂位','Hungarikum 線上預約','https://hungarikumbisztro.hu/'], ['查營業','Szimpla 週日市集待確認','https://szimpla.hu/'],
    ['票務', '聖史蒂芬聖殿中殿', 'https://bazilikabudapest.hu/en/jegyarak/'],
    ['票務', 'BKK 單次票・驗證時改用 BudapestGO', 'https://bkk.hu/en/tickets-and-passes/prices/single-ticket'],
  ],
  8: [mav, ['訂票', 'ČD 捷克鐵路', 'https://www.cd.cz/en/'], pid],
  9: [pid],
  10: [pid, ['票務', '布拉格城堡套票', 'https://www.hrad.cz/en/prague-castle-for-visitors/tickets']],
  11: [pid],
  12: [pid, ['查營業', 'Palladium 地下二樓 Albert', 'https://www.palladiumpraha.cz/en/supermarket-albert/']],
  13: [['查寄物','Faber 聯絡屋主','https://www.pensionfaber.cz/en/contact/'],
    ['查寄物','旅遊局寄物點與營業資訊','https://www.ckrumlov.info/en/frequently-asked-questions-faq/'],
    ['地圖','Port 1560 自助櫃入口定位至園區','https://www.google.com/maps/search/?api=1&query=Port+1560+Pivovarska+27+Cesky+Krumlov'],['訂票','ČD・Praha hl.n. → Český Krumlov・IC 533 09:20','https://www.cd.cz/en/'], timetable, pid, ['選購', '庫倫洛夫城堡導覽', 'https://www.zamek-ceskykrumlov.cz/en/on-line-tickets']],
  14: [['訂票', 'FlixBus・CK AN 11:45 → Linz Wissensturm・選兩人', 'https://shop.flixbus.com/search?departureCity=40e1af21-8646-11e6-9066-549f350fcb0c&arrivalCity=40dbff67-8646-11e6-9066-549f350fcb0c&route=%C4%8Cesk%C3%BD+Krumlov-Linz&rideDate=09.05.2027'], ['訂票','WESTbahn・Linz Hbf 15:26 → Salzburg Hbf・WB732','https://westbahn.at/en/'], rail, timetable],
  15: [
    ['訂票', '鹽礦・16:30 場待確認', 'https://www.salzbergwerk.de/en/ticketshop/'],
    ['票務', '國王湖往返 St. Bartholomä', 'https://www.seenschifffahrt.de/de/koenigssee/tickets-preise'],
    ['查班次', '國王湖 2027 船表・看季前欄', 'https://www.seenschifffahrt.de/fileadmin/user_upload/Fahrplaene/KS/KS_Fahrplan_Sommer.pdf'],
    ['查班次', '840 去回程・12:56／13:26／13:56 保底', 'https://www.berchtesgaden.de/fileadmin/Berchtesgaden/PDFs/Busfahrpl%C3%A4ne/840.pdf'],
  ],
  16: [rail, timetable, bus150,
    ['查班次','Bad Ischl 轉 150・18:24／18:54','https://fahrplan.oebb.at/bin/query.exe/en?S=Bad+Ischl+Bahnhof&Z=Salzburg+Hbf&date=11.05.2027&time=18:20&start=1'],
    ['查班次','Bad Ischl 轉 150・備班 19:24／應急 19:54','https://fahrplan.oebb.at/bin/query.exe/en?S=Bad+Ischl+Bahnhof&Z=Salzburg+Hbf&date=11.05.2027&time=19:20&start=1'],
    ['查班次', '車站 → 村・11:00 優先／12:00 備船', 'https://hallstattschifffahrt.at/uploads/downloads/Fahrplan-Bahnhof-2027.pdf'],
    ['查班次','17:03 Lahn → Bad Ischl・544 續駛 541','https://fahrplan.oebb.at/bin/query.exe/en?S=Hallstatt+Lahn&Z=Bad+Ischl+Bahnhof&date=11.05.2027&time=17:00&start=1'],
  ],
  24: [['訂票', '十二角峰來回・五月待確認', 'https://www.zwoelferhorn.at/betriebszeiten-tarife/'], bus150, local],
  17: [['訂票', '十二角峰來回・選 Ticket-Shop（營運待確認）', 'https://www.zwoelferhorn.at/betriebszeiten-tarife/'],
    ['訂票', '聖沃夫岡湖遊船・選 Tickets buchen（五月船班待確認）', 'https://www.5schaetze.at/de/wolfgangseeschifffahrt/preise-und-fahrplan.html'], bus150,
    ['查班次', '546 回程・平日表', 'https://www.ooevv.at/fileadmin/OOEVV/Downloads/Fahrplaene/546.pdf'],
    ['查規定', '住宿交通票涵蓋 150 與 546', 'https://salzburg-verkehr.at/en/mccom_faq/is-the-trip-to-st-wolfgang-im-salzkammergut-included-in-the-guest-mobility-ticket/'], local],
  18: [['寄物','Salzburg Hbf・Tamburi 預約','https://storage.tamburi.com/en'],['寄物','寄物櫃實景及位置','https://www.seat61.com/stations/salzburg.htm'],rail, ['時刻','5/13 Salzburg Hbf → Wien Hbf','https://fahrplan.oebb.at/bin/query.exe/en?S=Salzburg+Hbf&Z=Wien+Hbf&date=13.05.2027&time=14:00&start=1'], ['景點','Helmut-Zilk-Park','https://www.wien.gv.at/freizeit/helmut-zilk-park']],
  19: [
    ['查班次','5/14 電車 18・07:28 往西站','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Hbf&Z=Wien%20Westbahnhof&date=14.05.2027&time=07:24'],
    ['查班次','5/14 電車 18・07:34／07:40 備班','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Hbf&Z=Wien%20Westbahnhof&date=14.05.2027&time=07:33'],
    ['訂票', 'DDSG・Melk 至 Krems/Stein・13:50', 'https://ddsg-blue-danube.at/de/produkte/wachauschifffahrten/'],
    ['票務', '梅爾克修道院散客', 'https://www.stiftmelk.at/besuchen-erleben/individualgaeste/'],
    ['查班次','5/14 西站直達 Melk・08:18','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Westbahnhof&Z=Melk&date=14.05.2027&time=08:10'],
    ['查班次','5/14 西站直達 Melk・09:18 備班','https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Westbahnhof&Z=Melk&date=14.05.2027&time=09:12'],
    ['訂票','ÖBB・Wien Westbahnhof 08:18 → Melk／Krems 17:52 回程','https://shop.oebbtickets.at/en/ticket'], timetable, ['查班次', 'WienMobil・18 路與 Spittelau 轉 U4、U1', 'https://www.wienmobil.at/'],
  ],
  20: [flights, rail, timetable,
    ['查班次', '5/15 直達機場・08:23 與 08:42', 'https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Hbf&Z=Flughafen%20Wien&date=15.05.2027&time=08:16'],
    ['查班次', '5/15 備班・08:53 起', 'https://fahrplan.oebb.at/bin/query.exe/en?start=1&S=Wien%20Hbf&Z=Flughafen%20Wien&date=15.05.2027&time=08:49'], ['備案', 'T3 付費快速安檢', 'https://viennaairport.com/en/fasttrack'],
    ['查規定', '長榮維也納 T3 人工櫃檯時段', 'https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/worldwide-airports/?countryCode=VIE'],
    ['查規定', '維也納機場航廈與報到櫃檯', 'https://viennaairport.com/en/passengers/airport/airlines'], ['查班次', '機場巴士 VAB1', 'https://viennaairport.com/en/passengers/arrival__parking/bus_connections'],
    ['查規定', '機場退稅 DEV', 'https://viennaairport.com/en/passengers/airport/vat_refund']],
  21: [airportMrt],
  22: [regio, pid],
  23: [['票務', '自然博物館', 'https://www.hausdernatur.at/en/hours-and-prices.html'],
    ['票務', '莫札特出生地', 'https://mozarteum.at/en/mozart-museums/mozarts-birthplace']],
};

for (const meal of Object.values(restaurantPlans)) {
  TICKETS[meal.plan].push([meal.booking ? '訂位' : '現場候位', meal.name + ' · ' + meal.time, meal.booking ?? meal.info]);
}

for (const [plan, { shop, stay }] of Object.entries({ ...roomMeals, 16: { shop: 'sbShop', stay: 'S1' }, 10: { shop: 'tesco' }, 14: { shop: 'sbShop' } })) {
  TICKETS[plan].push(['查營業', shops[shop].name, shops[shop].url]);
  if (stay) TICKETS[plan].push(['查設備', '住宿熱水與房型', hotWater[stay].url]);
}
