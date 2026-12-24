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

export const TICKETS = {
  0: [['查規定', '長榮桃園站報到與自助託運', 'https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/worldwide-airports/?countryCode=TPE'], ['查規定', 'ETIAS 適用日期', 'https://travel-europe.europa.eu/etias']],
  1: [rail, timetable, lockers, city],
  2: [['訂票', '美泉宮短版 State Apartments・10:00 待確認', 'https://www.imperialtickets.com/en/schoenbrunn-palace/state-apartments-ticket/62?_locale=en'],
    ['查票種', '美泉宮短版・約 40 分', 'https://www.schoenbrunn.at/en/all-tickets/state-apartments'],
    ['查菜單', 'Café Gloriette 坡頂輕食', 'https://www.gloriette-cafe.at/kulinarik/'],
    ['聯絡', '咖啡廳營業時間與訂位詢問', 'https://www.gloriette-cafe.at/kontakt/'],
    ['查班次', 'WienMobil・U4 當日路線', 'https://www.wienmobil.at/']],
  3: [
    ['訂票', '4/28 金色大廳 20:15', 'https://musikverein.at/en/konzert/wiener-mozart-orchester-000670e0'],
    ['備選', '圖書館入館（主線只看外觀）', 'https://ticket.onb.ac.at/eintritt_prunksaal'],
  ],
  4: [rail, mav, ['票務', 'BKK 72 小時票', 'https://bkk.hu/en/tickets-and-passes/prices/72-hour-budapest-travelcard/']],
  5: [
    ['訂票', '塞切尼溫泉', 'https://jegyek.szechenyifurdo.hu/'],
    ['票務', 'OperaTour 導覽・先選語言', 'https://tour.opera.hu/en/about-us/guided-tours/operatour-8211-guided-tours-at-the-restored-opera-house/'],
    ['訂票', 'OperaTour 英文 16:30 待確認', 'https://jegy.opera.hu/venue/magyar-allami-operahaz?lang=en'],
  ],
  6: [['選購', 'Legenda 夜船・20:00 待確認', 'https://legenda.hu/en']],
  7: [
    ['票務', '煙草街會堂 Dohány', 'https://jewishtourhungary.com/en'],
    ['票務', '聖史蒂芬聖殿中殿', 'https://bazilikabudapest.hu/en/jegyarak/'],
    ['票務', 'BKK 單次票', 'https://bkk.hu/en/tickets-and-passes/prices/single-ticket'],
  ],
  8: [mav, ['訂票', 'ČD 捷克鐵路', 'https://www.cd.cz/en/'], pid],
  9: [['查營運', '佩特任山纜車', 'https://pid.cz/en/funicular/']],
  10: [['票務', '布拉格城堡套票', 'https://www.hrad.cz/en/prague-castle-for-visitors/tickets']],
  11: [pid],
  12: [pid],
  13: [regio, pid, ['選購', '庫倫洛夫城堡導覽', 'https://www.zamek-ceskykrumlov.cz/en/on-line-tickets']],
  14: [['訂票', 'FlixBus・CK 至 Linz', 'https://www.flixbus.com/bus-routes/bus-cesky-krumlov-linz'], rail, timetable],
  15: [
    ['訂票', '鹽礦・15:00 場待確認', 'https://www.salzbergwerk.de/en/ticketshop/'],
    ['票務', '國王湖往返 St. Bartholomä', 'https://www.seenschifffahrt.de/de/koenigssee/tickets-preise'],
    ['查班次', '國王湖 2027 船表・看季前欄', 'https://www.seenschifffahrt.de/fileadmin/user_upload/Fahrplaene/KS/KS_Fahrplan_Sommer.pdf'],
    ['查班次', '840 去回程', 'https://www.berchtesgaden.de/fileadmin/Berchtesgaden/PDFs/Busfahrpl%C3%A4ne/840.pdf'],
  ],
  16: [rail, timetable, bus150,
    ['查班次', '車站 → 村', 'https://hallstattschifffahrt.at/uploads/downloads/Fahrplan-Bahnhof-2027.pdf'],
    ['查班次', '村 → 車站', 'https://hallstattschifffahrt.at/uploads/downloads/Fahrplan-Markt-2027.pdf'],
  ],
  17: [['訂票', '十二角峰來回・選 Ticket-Shop（營運待確認）', 'https://www.zwoelferhorn.at/betriebszeiten-tarife/'],
    ['訂票', '聖沃夫岡湖遊船・選 Tickets buchen（五月船班待確認）', 'https://www.5schaetze.at/de/wolfgangseeschifffahrt/preise-und-fahrplan.html'], bus150,
    ['查班次', '546 回程・平日表', 'https://www.ooevv.at/fileadmin/OOEVV/Downloads/Fahrplaene/546.pdf'],
    ['查規定', '住宿交通票涵蓋 150 與 546', 'https://salzburg-verkehr.at/en/mccom_faq/is-the-trip-to-st-wolfgang-im-salzkammergut-included-in-the-guest-mobility-ticket/'], local],
  18: [rail, timetable, lockers, ['訂票', '藝術史博物館 KHM', 'https://shop.khm.at/en/tickets/kunsthistorisches-museum-200000000001005-T001-02'], ['票務', 'KHM 官網備用入口', 'https://www.khm.at/en/']],
  19: [
    ['訂票', 'DDSG・Melk 至 Dürnstein', 'https://ddsg-blue-danube.at/de/produkte/wachauschifffahrten/'],
    ['票務', '梅爾克修道院散客', 'https://www.stiftmelk.at/besuchen-erleben/individualgaeste/'],
    rail, timetable, ['查班次', 'VOR 715・指定日待確認', 'https://www.vor.at/'],
  ],
  20: [rail, timetable,
    ['查規定', '長榮維也納站自助託運資格與時段', 'https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/worldwide-airports/?countryCode=VIE'],
    ['查規定', '維也納機場航廈與報到櫃檯', 'https://viennaairport.com/en/passengers/airport/airlines'], ['查班次', '機場巴士 VAB1', 'https://viennaairport.com/en/passengers/arrival__parking/bus_connections'],
    ['查規定', '機場退稅 DEV', 'https://viennaairport.com/en/passengers/airport/vat_refund']],
  22: [regio, pid],
  23: [['票務', '自然博物館', 'https://www.hausdernatur.at/en/hours-and-prices.html'],
    ['票務', '莫札特出生地', 'https://mozarteum.at/en/mozart-museums/mozarts-birthplace']],
};
