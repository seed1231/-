import { seatAdvice, dinnerContact, concertLinks } from './viennaConcert.js';
import { squareWorks, mozartWorks, gardenBypass, stationBypass, walkHelp, salzburgSources } from './salzburgWalk.js';
import { shops } from './roomMeals.js';
import { parliament, bridgeReturn, imperialReturn, lakeReturn } from './transitPlans.js';
import { BR65, BR66, tpeDesk, vieDesk } from './flights.js';
import { cityFeeds, cityReferences } from './cityTimetables.js';
import { sources as s, boatFareEUR } from './serviceSources.js';
import { DAYS } from './tripData.js';

// Treat a calendar day as a date, regardless of the browser's time zone.
function before(iso, days = 1) {
  return new Date(Date.parse(iso + 'T00:00:00Z') - days * 86400000).toISOString().slice(0, 10);
}

const cityBackups = {
  BKK: {
    4: 'Keleti 拖箱先查站前 8E 或 7 往 Blaha Lujza tér。M2 只搭一站，沿途有樓梯。14:35 還沒辦妥或 4／6 轉 M4 不順，就跳過市場，先查去鏈橋的路線。16:35 離橋，晚到就省 Pichler。',
    5: 'M2 轉 M1 受阻就查替代線，縮短泡湯。10:05 看更衣與步行情況，10:35 離池，順暢最晚 10:40，長隊提早走，保留 12:00 Paprika。下午可少走公園。',
    6: 'M2 西段停駛先查 4／6 到 Széll Kálmán tér 轉 16／16A 上山。10:40 查改道，正常 11:00 離堡，異常先走。回程搭 16 過河，16A 不過河。16 改道可折回搭 M2，先確認西段正常。',
    7: '09:45 離開市集，會堂外拍後到 Astoria 的 Tesco 買明日車餐，10:50 到地鐵。M2 改道就提早步行往 Hungarikum。下午取消過河拍國會，留在佩斯。',
    8: '4／6 若改道，07:30 退房、07:45 離店，依 BudapestGO 重查路線到 Nyugati，勿去 Keleti。若錯過 09:30 EC 278，先核票再選 11:30 或 13:30。',
  },
  PID: {
    8: 'C 線往 Háje 到 I. P. Pavlova。停駛或電梯故障就用 PID 查無障礙替代線，省略 Tesco，先入住。',
    9: '小城廣場 22 改道就依 PID 找過河替代線，略過斯拉夫島，保留 17:00 晚餐。回程可步行或搭 C 線。',
    10: '22 不停 Pražský hrad 就查能否到 Pohořelec 再步行入城堡。遇改道先略過南花園。第一庭院中午交接衛兵，預期人多就改 10:50–11:20 逛黃金巷，保留 Kuchyň 午餐。',
    11: 'C 線或 17 改道就縮短高堡，10:50 離開，提早查到 Alma 的替代線。瓦茨拉夫廣場與 Muzeum 周邊工程預計到 2027 年 6 月。14:15 未離席或遇繞路，直接去老城，保留 16:00 天文鐘與 17:45 Sugo。',
    12: '22 改道就跳過新世界巷，先查往 Anděl 的路線，保留 11:10 PHO 100。回程查 B 轉 C。',
    13: '當日 07:00 再核 C 線及電梯。異常就用 PID 查無障礙路線並提早離店，正常 08:30 到 Praha hl.n.，搭 09:20 IC 533。',
    22: 'C 線到 Florenc 不通就先查 PID 替代線。來不及提早到客運站就保留市區行程，先查車票退改。',
  },
};

const cityFocus = {
  BKK: {
    4: 'Keleti 站拖箱搭 8E 或 7，查市集、鏈橋與晚間河岸交通。',
    5: '核對 M2 轉 M1 去溫泉，以及英雄廣場到 Opera 的 M1。',
    6: '勞動節先查 M2、16／16A 上山，回程 16 過河與夜船後的 M2。',
    8: '查 4／6 號電車往 Nyugati 西站，接 09:30 EC 278。',
  },
  PID: {
    8: '確認 16:23 抵達後地鐵 C 往 I. P. Pavlova 及電梯。',
    9: '查 22 號過河、9 號及晚餐後 C 線。',
    10: '核對 22 號往城堡及小城廣場回程。',
    11: '查高堡 C 線、17 號電車及晚餐 B 線。',
    12: '查 22 號轉 12／20 號到 Anděl，午餐後搭 B 線。',
    13: '假日核對 C 線與電梯，08:30 到中央車站，接 09:20 IC 533。',
    22: '查往返 Florenc 的 C 線、電梯和客運月台。',
  },
};

function cityReview(day, city, samples) {
  const feed = cityFeeds[city];
  const bkk = city === 'BKK';
  const dates = [];
  if (bkk && day.plan === 4) {
    dates.push(['2027-03-25', '先試查 4/29–5/3。按這次約五週的資料範圍推估，查不到就隔幾天再看。'],
      ['2027-04-22', '重查 4/29–5/3 全段，特別看 5/1 假日城堡公車、5/2 週日及 5/3 西站。']);
  }
  if (!bkk) dates.push([before(day.id, 13), day.plan === 13
    ? '核對 5/8 假日地鐵 C、電梯及接駁，並補查 5/3–7 缺少的班次。'
    : '依 14 天資料範圍試查當日地鐵、電車及改道，未列出就隔日再查。']);
  const localSamples = samples.filter(row => row.city === city);
  const reference = { 7: parliament, 11: bridgeReturn, 12: imperialReturn }[day.plan];
  const focus = cityFocus[city][day.plan] ?? '';
  dates.push([before(day.id), [focus, reference, '查改道，當天再看即時資訊。'].filter(Boolean).join('')]);
  const links = bkk ? [['BudapestGO 查路線', feed.planner], ['BKK 更新規則', feed.source]]
    : [['PID 查路線', feed.planner], ['改道公告', s.pidChanges], ['電梯動態', s.lifts], ['PID 更新規則', feed.source]];
  if (day.plan === 4) links.push(['無障礙交通', s.bkkAccess]);
  if (day.plan === 7) links.push(['車票比價', s.bkkPrices], ['Tesco Astoria', s.tescoAstoria]);
  if (day.plan === 11) links.push(['廣場工程進度', s.pragueWorks]);
  return {
    key: city.toLowerCase(), title: feed.name, dates,
    publication: bkk ? '估 3 月下旬起陸續可查，每隔幾天更新，未定公布日。'
      : '每日更新約 14 天，估 ' + before(day.id, 13).slice(5).replace('-', '/') + ' 起可查。',
    samples: localSamples,
    routes: [...new Set(localSamples.map(row => row.route))],
    status: '逐班待確認。' + feed.note + ' 一月同星期樣本只供估時。'
      + (day.plan === 4 ? '拖箱搭 8E 或 7，先在 BudapestGO 看低地板標示，到站核對車門標誌。' : '')
      + (day.plan === 7 ? '用 BudapestGO 或售票機核價。Tesco Astoria 在 Rákóczi út 1–3，週日通常 08:00–22:00，5/2 營業待核。' : ''),
    backup: cityBackups[city][day.plan],
    links,
  };
}

function flight(out) {
  const f = out ? BR65 : BR66;
  return {
    key: f.number.toLowerCase(),
    title: '長榮 ' + f.number + (out ? ' 去程' : ' 回程'),
    publication: '已進入 360 天查詢期，指定日待核票。維也納看板提前 26 小時顯示。',
    status: f.line + '（當地時間）。請按電子機票核對，官網受限時用長榮 App。桃園櫃檯、登機門及轉盤看當日航廈看板。以下服務時段按原表定時間推算。' + (out ? tpeDesk : vieDesk),
    dates: [
      ['2026-12-27', f.line + '。核對電子機票。' + (out ? '確認報到與託運方式。' : '行前向長榮確認人工交運需求。')],
      [out ? '2027-04-24' : '2027-05-14', '查改班通知，出門前再看長榮動態。維也納看板顯示未來 26 小時。' + (out
        ? '4/25 維也納時間 05:05 起查 4/26 抵達看板。'
        : '5/14 維也納時間 10:30 起查隔日起飛，5/16 看桃園抵達與行李轉盤。')],
      [out ? '2027-04-25' : '2027-05-15', out
        ? '出門前核對桃園 T2、23:35 原表定起飛及人工交運櫃檯，入境後再查 09:46 REX7。'
        : '核對原表定 12:30 起飛與 T3 人工託運櫃檯，07:30 出門搭 08:23 REX7。'],
    ],
    backup: out ? '若改班，按新時間倒推到機場時間。維也納領箱後搭 09:46 REX7，備 10:02 RJ752，趕不上 10:02 就搭 10:16 REX7 或下一班直達 Wien Hbf。'
      : '若提前起飛，重新倒推人工服務時段。原班 07:30 離店，08:23 直達機場，備 08:42／08:53。未取得登機證、09:05 後才到 T3 或須排隊就略過退稅。10:10 未交運立即找地勤。',
    links: [
      ['長榮班表', s.eva], ['航班動態', s.status],
      out ? ['桃園人工託運', s.evaTpe] : ['維也納人工服務', s.evaVie],
      out ? ['桃園起飛', s.tpeDepart] : ['維也納起飛', s.departures],
      out ? ['維也納抵達', s.arrivals] : ['桃園抵達', s.tpeArrive],
      ['維也納機場航空公司與航廈', s.vieAirlines], ['長榮 iPhone', s.evaIos], ['長榮 Android', s.evaAndroid],
    ],
  };
}

function airportMrt(out) {
  return {
    key: out ? 'mrt-out' : 'mrt-home',
    title: out ? '機捷往桃園 T2' : '機捷從桃園 T2 返家',
    publication: '班表只到 1/31，後續未定，桃捷建議行前 3 天查。',
    status: '目前時刻表至 2027/1/31，後續公布日未定。桃捷建議出發前 3 天查。住家接駁依實際起訖站另查。',
    dates: [out ? ['2027-04-22', '選出發站到 A13，倒推到航廈時間。若從 A1 搭直達車，車程留 40 分。']
      : ['2027-05-13', '查 A13 往住家方向。08:00–08:30 是通關後的抵站估時，領箱後再選車。'],
      out ? ['2027-04-25', '出門前查住家至 A13 的接駁與即時狀況，按報到方式確認抵達時間。']
        : ['2027-05-16', '領箱後確認 A13 月台、行車方向及返家接駁。']],
    backup: out ? '按原航班，已線上報到且交通穩定時 19:45 到 T2，否則 19:15 到。機捷中斷，台北出發可提前至台北轉運站搭 1819，另留塞車時間。'
      : '北上往台北搭直達或普通車，往高鐵桃園先確認停 A18。機捷中斷到 T2 客運區查 1819 往台北或 5089 往高鐵桃園。',
    links: [['桃捷時刻查詢', s.tymetro], out ? ['A1 台北車站', s.a1] : ['A13 第二航廈', s.a13],
      ['1819 客運', s.bus1819], ...(out ? [] : [['5089 站位圖', s.bus5089], ['動物產品檢疫', s.food], ['水果檢疫', s.fruit]])],
  };
}

const excursion = {
  key: 'kv', title: '卡羅維瓦利客運｜選去',
  publication: '5/7 來回開賣日未定，3/7 起可再查調表結果。另於 4/24 起查接駁地鐵。',
  status: 'RegioJet 目前查到 3/6，5/7 雙程與開賣日待確認。3/7 是捷克公路客運調表日，未必當天開賣。3/5 週五樣本為 08:30 去、16:00 回，備 17:00。',
  dates: [['2027-02-05', '考慮去再查，保留布拉格可直接勾選略過。先試查 Florenc ↔ Karlovy Vary Terminál。'],
    ['2027-03-07', '調表後重查 5/7 來回站點及餘位。'], ['2027-04-07', '決定是否換行程，雙程都有票才改餐廳。'],
    ['2027-04-24', '若考慮溫泉鎮，試查 5/7 往返 Florenc 的 C 線及電梯。'],
    ['2027-05-06', '選去才核對票面、車站和地鐵 C，備妥隔天兩餐及 5/8–9 常溫餐。']],
  backup: '無合適雙程票就留布拉格，保留 PHO 100、火藥塔和 Café Imperial。已到溫泉鎮就先查回程餘位，辦妥改票再換班。',
  links: [['RegioJet 查雙程', s.regio], ['Florenc 時刻表', s.regioSchedule], ['捷克調表日 PDF', s.busChange], ['查地鐵 C', cityFeeds.PID.planner], ['查電梯', s.lifts]],
};

const koenigssee = {
  key: 'king', title: '國王湖往返船',
  publication: '09:00 首船已公布，開賣日未定。後續回船約每半小時，依現場調度。',
  status: '4/24–5/14 季前表已列 09:00 首船、10:15 首回。後續約每半小時視客量發船，' + lakeReturn + '未見固定逐班公布日或 5/10 開賣日。網路配額約 15–20%，售罄仍可能有現場票，轉乘時間短勿排長隊。',
  dates: [['2027-01-05', '試查 5/10 往返票，選 09:00 出發。未開放就每月再查，出發前一個月改每週查。'], ['2027-04-10', '距出發一個月，尚未購票就每週查 09:00 去程與回程規則。'], ['2027-04-24', '季前表生效，複查去程票與改班限制，未買到先準備留岸。'],
    ['2027-05-09', '找好 J 站，明早 06:30 帶護照出門。確認船票、天氣及鹽礦，隔天 08:40 前到棧橋，19:22 搭 840 直返。'],
    ['2027-05-10', '看天氣及碼頭公告，08:40 就位。10:35 排回船，11:45 是登船目標。回岸吃午餐後搭 13:26 的 840。']],
  backup: '08:40 後先問船員能否搭原班，09:30 備船與 12:15 回船均為估時。09:10 後才到碼頭或 09:30 未上船就留岸，天晴路通才走到 Malerwinkl，10:40 原路折返。搭首船 10:35 排回船，備船最遲 10:50 排。回岸搭 13:26 或 13:56 的 840，保留 16:30 鹽礦。16:15 前到坑口，個人網購票不可退換。18:07 未就位就等 19:22，錯過直達需反向經 Berchtesgaden Hbf、Freilassing 轉車。',
  links: [['訂往返票', s.kingShop], ['季前船表 PDF', s.king], ['票價', s.kingFares], ['網售配額', s.kingOnline], ['回程規則', s.kingFaq], ['840 公車 PDF', s.bus840], ['鹽礦報到', s.saltArrival], ['鹽礦退換規定', s.saltRules], ['湖岸步道', s.malerwinkl], ['探索步道', s.saltTrail]],
};

function lake(day) {
  const cruise = day.plan === 17;
  const dates = [['2027-05-10', '晚上比較兩天預報及營運公告，決定是否與哈修塔特換日。出門當早再查風況。']];
  if (day.id === '2027-05-12') dates.push([before(day.id), '前晚再核對，出門當早查風況及臨時停駛。']);
  const bus = '在 St. Gilgen 搭 150 直返薩爾茲堡，15:04、15:34 或 16:04。';
  const gilgen = {
    key: 'gilgen', title: '150 公車到聖吉爾根',
    publication: '09:15 已列班，兩份官方時刻的到站時間差 4 分，未公告修訂日。',
    status: 'Salzburg Hbf F → St. Gilgen Busbahnhof。' + day.day + ' ÖBB 顯示 10:04，地方平日表 10:08。按 10:08 規劃，換日查新日期。',
    dates: [...dates.map(([date]) => [date, '核對搭車日期、F 站與 09:15 發車。按 10:08 到站，留 20 分步行及排隊。']),
      [day.id, '出門前核對 09:15 發車、F 站與當日到站預報。']],
    backup: '09:45 備班以 10:38 到站規劃，' + day.day + ' ÖBB 顯示 10:34。先縮短自由觀景，保留午餐。' + bus,
    links: [['ÖBB ' + day.day + ' 查 150', s.gilgen150.replace('12.05.2027', day.id.split('-').reverse().join('.'))], ['地方平日班表', s.bus150]],
  };
  const horn = {
    key: 'horn', title: '十二角峰纜車',
    publication: '營運表至 3/31，估 3 月底至 4 月更新。五月開放與檢修日待確認。',
    status: '五月營運及公布日待確認。官網營運時間只到 3/31，4/1 起的季票效期不能證明當日開放。150 平日表按 09:15–10:08，備 09:45–10:38。10:28 為上山目標，現場依序搭乘。當早再查，必要時洽 +43 6227 2350。',
    dates: [['2027-04-01', '冬季表結束後試查五月首末班及維修日。'], ['2027-04-25', '再查營運日期、來回票價及檢修公告。'], ...dates,
      [day.id, '出門前查山頂風況、檢修及 150 到站時間。10:28 上山與 11:44 排隊下山都是目標時間。']],
    backup: '停駛、風大或濃霧就不上山，改逛湖岸。' + (cruise ? '船仍開可保留遊船，否則' : '') + bus,
    links: [['纜車營運與票價', s.horn], ['150 公車 PDF', s.bus150]],
  };
  if (!cruise) return [horn, gilgen];
  return [horn, gilgen, {
    key: 'ship', title: '聖沃夫岡湖遊船',
    publication: '2027 季表已公布，13:30 開船。當晨確認風況及船位。',
    status: '2027 年刊已公布，5/11、5/12 適用。第 20–21 頁 St. Gilgen → St. Wolfgang Markt 13:30–14:15，備 15:00–15:45。第 26 頁成人單程 €' + boatFareEUR.toFixed(2) + '。當早仍須查停航。',
    dates: [...dates.map(([date]) => [date, '確認風況與船位，備兩餐。回程在 Strobl 的 B 站用餐，18:01 前就位搭 18:11。']),
      [day.id, '出門前查停航公告，13:15 到碼頭，13:30 從 St. Gilgen 開船，14:15 在 St. Wolfgang Markt 下船。']],
    backup: 'Strobl 在 18:01、18:31、19:01 前就位，分別搭 18:11、18:41、19:11，另備 19:40。13:15 未就位先查 15:00。停航、疲累或 13:50 尚未下山就不搭船。' + bus,
    links: [['2027 年刊 PDF', s.ship], ['船公司公告與購票', s.shipShop], ['150 公車 PDF', s.bus150], ['查 546 及 150', s.rail]],
  }];
}

export function reviewsForDay(day) {
  const samples = cityReferences(day);
  const reviews = [...new Set(samples.map(r => r.city))].map(city => cityReview(day, city, samples));
  switch (day.plan) {
    case 0: reviews.push(flight(true), airportMrt(true)); break;
    case 1:
      reviews.push(flight(true), {
        key: 'cathedral', title: '維也納中央站寄物與教堂',
        dates: [['2027-04-24', '量大箱含輪尺寸，確認寄物櫃、教堂開放和機場直達車。']],
        status: '10:36 目標寄妥，地下層循 Gleis 1/2 找櫃。11:40 Trzesniewski 午餐，12:35 教堂外拍，13:15 購票，13:25–14:25 入中殿，每人 €8。14:25–15:45 精品街，15:45–16:20 霍夫堡，16:55 回站分工取箱與採買，17:40 安頓，可順延至 17:50。',
        backup: '晚到就縮短外拍，13:05 前到入口，13:15 購票。遇禮拜或長隊改看外觀。',
        links: [['機場車資', s.airportFare], ['預約寄物', s.lockers], ['寄物費率', s.lockerFees], ['中殿開放與票價', s.cathedral]],
      });
      break;
    case 2:
      reviews.push({
        key: 'concert', title: '金色大廳 Camerata Classica 與晚餐',
        dates: [[before(day.id), '確認電子票、入口與晚餐訂位。4/29 常溫車餐先在中央站買好留房內。']],
        publication: '4/27 20:00 已公布，請即查連座，前晚核票。',
        status: dinnerContact + '18:55 離店，19:20 報到，禁止攜入外食飲料。' + seatAdvice,
        backup: '17:20 無位就改外帶，場外吃完。19:35 還在排隊請找服務人員。散場後搭 U1，22:32 沒搭到就等 22:40。',
        links: [...concertLinks, ['寄衣與飲食規定', s.concertRules], ['回程 U1', s.rail]],
      });
      break;
    case 3:
      reviews.push({
        key: 'rathaus', title: '納許市場、美景宮與市政廳廣場',
        dates: [[before(day.id), '核對 07:55 U1 轉 U4、09:18 D 路、STEFFL 庫存和晚間 U2。']],
        publication: '4/28 晚間 U2、U1 已列班，前晚查改道。',
        status: '07:35 出門，08:15 納許市場。14:00 到圖書館，15:25 出館才建議去 STEFFL。17:00 外帶，18:10 卡爾教堂，19:21 U2 到 Rathaus，19:45 市政廳廣場，20:36 回程。',
        backup: '去程備 19:26，回程備 20:41 或 20:46。若缺 4/29 車餐，回中央站 EG134 補買。',
        links: [['查 U2 與 U1', s.rail], ['中央站 EG134', shops.pronto.url]],
      });
      break;
    case 6:
      reviews.push({
        key: 'legenda', title: 'Legenda 多瑙河夜航',
        publication: '5/1 售票頁已列 20:00，核對餘位和報到時間。',
        status: '5/1 選日售票頁曾列 20:00 Danube Legend。購票時確認日期與餘位，勿以往年公開年表推算。',
        dates: [[before(day.id), '確認勞動節餐位與夜船報到時間，備兩份餐。午餐後若回房，16:15 出發搭 M2。17:05 從 Deák 出發，18:05–18:25 在 Jane Haining rakpart 7 號碼頭附近岸邊用餐。']],
        backup: '錯過主船到碼頭確認 20:20、20:40 或 21:00 能否改搭。無位就留在佩斯看河岸夜景，查 M2 回住宿。',
        links: [['選日查船', s.legenda], ['碼頭位置', s.legendaPier], ['BudapestGO', cityFeeds.BKK.planner]],
      });
      break;
    case 12: case 22:
      // Keep the optional transfers available without mixing them into the city route.
      reviews.push(day.plan === 22 ? excursion : { ...excursion, samples: cityReferences({ plan: 22 }) });
      break;
    case 13:
      reviews.push({
        key: 'faber', title: '庫倫洛夫寄物與取鑰匙',
        dates: [['2027-04-24', '先問 Pension Faber 可否提前寄放兩件大箱，確認費用和取件方式。'],
          [before(day.id), '分別確認 12:40–13:00 能否寄物、鑰匙盒密碼與最早入房時間。']],
        status: 'Latrán 38 無常駐櫃檯，取鑰匙與寄物分開確認。09:20 IC 533 直達，錯過先核票再查 10:45 轉車方案。',
        backup: 'Port 1560（Pivovarská 27）24 小時自助櫃，尺寸和空位待現場確認。不能寄箱就帶著行李聯絡民宿。14:30 未入館就只走庭院、斗篷橋。15:50 動身取箱。',
        links: [['自助取匙', s.faber], ['旅遊局寄物資訊', s.port], ['火車查詢', s.rail]],
      });
      break;
    case 14:
      reviews.push({
        key: 'linz', title: '林茲分票轉乘與週日採買',
        dates: [[before(day.id), '確認 AN 站、行李額度、Wissensturm 下車及 WB732 票種。存好 Hotel Modus 入住碼，查站內 SPAR。']],
        publication: '客運、火車均已列班，分開核票與月台。',
        status: '11:45 客運接 15:26 火車，餘位與月台待確認。若客運停駛，改鐵路 16:24 到林茲就查 17:56 WB922，別追 16:26。',
        backup: '林茲準點可於 13:50–14:15 在 Bahnhofplatz 3–6 的 SPAR 先買今晚備餐與接下來三天的常溫餐，未買齊在薩爾茲堡 Südtiroler Platz 1 的 SPAR 補買。17:15 還在採買或 18:00 未安頓就用備餐，取消啤酒館。',
        links: [['FlixBus', 'https://www.flixbus.com/'], ['WESTbahn', 'https://westbahn.at/en/'], ['客運行李', s.flixBags], ['查轉乘', s.rail], ['林茲 SPAR', s.linzShop], ['薩爾茲堡 SPAR', s.salzburgShop], ['ÖBB 薩爾茲堡站商店', shops.sbShop.url]],
      });
      break;
    case 15: reviews.push(koenigssee); break;
    case 16:
      reviews.push({
        key: 'hallstatt', title: '哈修塔特火車與渡船',
        publication: '2027 渡船已列 11:00，前晚複查營運及施工。',
        status: '2027 船表已列 Bahnhof → Markt，優先 11:00、備 12:00。Seestraße 近 Polreich 至 Kriegerdenkmal 路段預計施工到 2027/6/25，14:40 起沿湖南行，16:10 最晚起走，16:45 前到 Lahn 等 17:03。',
        dates: [[before(day.id), '查 10:04 REX70 3410、渡船及施工通道。確認 F 站、歐元現金與兩份備餐，換日後按新日期查 ÖBB。']],
        backup: '停航就在 Bad Ischl 改搭 541 直達 Lahn，09:50 或 10:14。僅錯過火車可核票改搭 10:28 IC 1118 接 12:00 船。',
        links: [['車站渡船 PDF', s.hallstatt], ['湖岸施工公告', s.hallstattWorks], ['ÖBB 查火車及 541', s.rail], ['150 公車 PDF', s.bus150]],
      });
      break;
    case 17: case 24: reviews.push(...lake(day)); break;
    case 18:
      reviews.push({
        key: 'salzburg', title: '薩爾茲堡老城與中央站寄物',
        publication: '兩處工程已公告分期，5/13 實際行人通道待確認。',
        dates: [[before(day.id), '下載市圖，查花園南側與 Mozartsteg 通道。確認 08:00 寄物、14:07 列車，備好午餐。']],
        status: squareWorks + mozartWorks + '花園到橋留 15 分。車站寄箱且自備餐 11:35 回程，否則 11:15 走，12:15 開始吃，12:50 前取回行李，搭 14:07 直達車。',
        backup: gardenBypass + stationBypass + walkHelp + '若需回飯店取箱或買餐就 11:15 出發。13:00 才取到大箱就取消站內採買，在 Wien Hbf 補買並略過公園。',
        links: [...salzburgSources, ['預約寄物', s.lockers], ['站內 SPAR', s.salzburgShop], ['ÖBB 車站商店', shops.sbShop.url], ['查 RJX', s.rail]],
      });
      break;
    case 19:
      reviews.push({
        key: 'wachau', title: '梅爾克修道院與瓦豪河谷',
        dates: [[before(day.id), '07:00 離店，18 路先到先搭，07:28 優先。核對 08:18 西站直達、修道院開放區、DDSG 船席、報到期限、回程票種及 Spittelau 轉 D 電車往 Absberggasse。備兩餐。']],
        publication: 'DDSG 2027 旺季表已列 13:50，報到依票面。',
        status: '10:00 入內，11:30 離院，12:10 岸上午餐。12:45 為自訂報到目標，票面優先。13:50 搭至 Krems/Stein。15:40 已離船且搭 17:52 才考慮繞城門。',
        backup: '18 路備班 07:34、07:40。錯過早車先核票，改搭 09:18–10:21，11:00–12:00 看院內重點，延誤仍於 12:00 前離院，抵碼頭先報到。12:45 未核票完或用餐也延誤且已過 12:35 就改買船餐。備船 14:35 須先核票，16:25 靠岸直走車站。停航就查 Melk 回維也納西站。',
        links: [['DDSG 船班', s.ddsg], ['修道院', s.abbey], ['城門位置', s.kremsGate], ['鐵路轉乘', s.rail]],
      });
      break;
    case 20: reviews.push(flight(false)); break;
    case 21: reviews.push(flight(false), airportMrt(false)); break;
  }
  return reviews;
}

// Rank only within the same review date. Keep the original IDs for saved checks.
function priorityFor(review, day, date) {
  if (review.key === 'kv') return day.plan === 22 ? 1 : 3;
  if (review.key === 'king') return date >= '2027-05-09' ? 1 : 2;
  if (review.key === 'bkk') return date === '2027-04-22' || [6, 8].includes(day.plan) ? 1 : 2;
  if (review.key === 'pid') return date === before(day.id, 13) || [13, 22].includes(day.plan) ? 1 : 2;
  return ['concert','br65','br66','mrt-out','legenda','gilgen','horn','ship','hallstatt'].includes(review.key) ? 1 : 2;
}

export function calendarItems(getCurrentDay) {
  const rows = [];
  const days = DAYS.map((_, i) => getCurrentDay(i));
  days.forEach((day, i) => {
    for (const review of reviewsForDay(day)) {
      // Overnight flights also appear on arrival days. Check each only once.
      if ((day.plan === 1 && review.key === 'br65') || (day.plan === 21 && review.key === 'br66')) continue;
      for (const [date, action] of review.dates) {
        const variant = review.key === 'pid' || review.key === 'kv' ? '-' + day.plan : '';
        const id = ['service', review.key, day.id, date].join('-') + variant;
        const row = {
          ...review, priority: priorityFor(review, day, date), date, action, id,
          travel: day.id, dayLabel: 'D' + (i + 1) + ' · ' + day.day,
        };
        if (review.key === 'bkk' && date < before(day.id)) {
          row.dayLabel = 'D5–9 · 4/29–5/3';
          row.samples = days.slice(4, 9).flatMap(d => cityReferences(d).filter(r => r.city === 'BKK'));
          row.routes = [...new Set(row.samples.map(r => r.route))];
          row.backup = '若只查得到部分日期，隔幾天再查。遇改道就按下方各搭車前晚的備案，先保留 5/1 夜航和 5/3 跨國列車。';
        }
        rows.push(row);
      }
    }
  });
  return rows.sort((a,b) => a.date.localeCompare(b.date) || a.priority - b.priority || a.travel.localeCompare(b.travel));
}
