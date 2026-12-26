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
    4: 'M2 到 Blaha Lujza tér 寄箱。14:35 還沒辦妥或 4／6 轉 M4 不順，就跳過市場，先查去鏈橋的路線。',
    5: 'M2 轉 M1 受阻就查替代線，縮短泡湯，10:40 開始更衣，保留 12:00 Paprika。下午可少走公園。',
    6: 'M2 西段停駛先查 4／6 到 Széll Kálmán tér 轉 16／16A 上山。回程搭 16 過河，16A 不過河。16 改道可折回搭 M2，先確認西段正常。',
    7: 'Astoria 的 M2 改道就查替代線或步行往 Hungarikum，提早離開會堂。下午取消過河拍國會，留在佩斯。',
    8: '4／6 改道就依 BudapestGO 提早出門到 Nyugati，勿去 Keleti。若錯過 09:30 EC 278，先核票再選 11:30 或 13:30。',
  },
  PID: {
    8: 'C 線往 Háje 到 I. P. Pavlova。停駛或電梯故障就用 PID 查無障礙替代線，省略 Tesco，先入住。',
    9: '小城廣場 22 改道就依 PID 找過河替代線，縮短河畔休息，保留 17:00 晚餐。回程可步行或搭 C 線。',
    10: '22 不停 Pražský hrad 就查能否到 Pohořelec 再步行入城堡。遇改道先略過南花園，保留 Kuchyň 午餐。',
    11: 'C 線或 17 改道就縮短高堡，提早查到 Alma 的替代線。午餐後時間不足跳過博物館外觀，保留天文鐘與 Sugo。',
    12: '22 改道就跳過新世界巷，先查往 Anděl 的路線，保留 11:10 PHO 100。回程查 B 轉 C。',
    13: '當日 07:00 再核 C 線及電梯。異常就用 PID 查無障礙路線並提早離店，目標 08:10 到 Praha hl.n.，搭 09:20 IC 533。',
    22: 'C 線到 Florenc 不通就先查 PID 替代線。來不及提早到客運站就保留市區行程，先查車票退改。',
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
  dates.push([before(day.id), '前晚逐段核對上下車站、方向與改道，出門前再看即時資訊。']);
  return {
    key: city.toLowerCase(), title: feed.name, dates,
    routes: [...new Set(samples.filter(row => row.city === city).map(row => row.route))],
    status: '逐班待確認。' + feed.note + ' 一月同星期樣本只供估時。',
    backup: cityBackups[city][day.plan],
    links: bkk ? [['BudapestGO 查路線', feed.planner], ['BKK 更新規則', feed.source]]
      : [['PID 查路線', feed.planner], ['改道公告', s.pidChanges], ['電梯動態', s.lifts], ['PID 更新規則', feed.source]],
  };
}

function flight(out) {
  const f = out ? BR65 : BR66;
  return {
    key: f.number.toLowerCase(),
    title: '長榮 ' + f.number + (out ? ' 去程' : ' 回程'),
    status: f.line + '（當地時間）。已核對長榮指定日班表。' + (out ? tpeDesk : vieDesk),
    dates: [
      ['2026-12-27', '核對已購機票與表定時刻。' + (out ? '確認報到與託運方式。' : '行前向長榮確認人工交運需求。')],
      [out ? '2027-04-24' : '2027-05-14', '查改班通知，出門前再看長榮動態。維也納看板顯示未來 26 小時。' + (out
        ? '4/25 在桃園起飛看板選 23:35 所在時段，維也納抵達查 4/26。'
        : '5/14 維也納時間 10:30 起查隔日起飛，5/16 看桃園抵達與行李轉盤。')],
    ],
    backup: out ? '若改班，按新時間倒推到機場時間。維也納領箱後趕不上 10:02 就搭 10:16 REX7 或下一班直達 Wien Hbf。'
      : '若提前起飛，重新倒推人工服務時段。原班 07:30 離店，08:23 直達機場，備 08:42／08:53。09:05 後才到 T3 或須排隊就略過退稅。10:10 未交運立即找地勤。',
    links: [
      ['長榮班表', s.eva], ['航班動態', s.status],
      out ? ['桃園人工託運', s.evaTpe] : ['維也納人工服務', s.evaVie],
      out ? ['桃園起飛', s.tpeDepart] : ['維也納起飛', s.departures],
      out ? ['維也納抵達', s.arrivals] : ['桃園抵達', s.tpeArrive],
      ['長榮 iPhone', s.evaIos], ['長榮 Android', s.evaAndroid],
    ],
  };
}

function airportMrt(out) {
  return {
    key: out ? 'mrt-out' : 'mrt-home',
    title: out ? '機捷往桃園 T2' : '機捷從桃園 T2 返家',
    status: '目前時刻表至 2027/1/31，後續公布日未定。桃捷建議出發前 3 天查。住家接駁依實際起訖站另查。',
    dates: [out ? ['2027-04-22', '選出發站到 A13，倒推到航廈時間。若從 A1 搭直達車，車程留 40 分。']
      : ['2027-05-13', '查 A13 往住家方向。08:00 是通關後的搭車目標，領箱後再選車。']],
    backup: out ? '按原航班，已線上報到且交通穩定時 19:45 到 T2，否則 19:15 到。機捷中斷，台北出發可提前至台北轉運站搭 1819，另留塞車時間。'
      : '北上往台北搭直達或普通車，往高鐵桃園先確認停 A18。機捷中斷到 T2 客運區查 1819 往台北或 5089 往高鐵桃園。',
    links: [['桃捷時刻查詢', s.tymetro], out ? ['A1 台北車站', s.a1] : ['A13 第二航廈', s.a13],
      ['1819 客運', s.bus1819], ...(out ? [] : [['5089 站位圖', s.bus5089]])],
  };
}

const excursion = {
  key: 'kv', title: '卡羅維瓦利客運｜選去',
  status: 'RegioJet 目前查到 3/6，5/7 雙程與開賣日待確認。3/7 是捷克公路客運調表日，未必當天開賣。3/5 週五樣本為 08:30 去、16:00 回，備 17:00。',
  dates: [['2027-02-05', '考慮去再查，保留布拉格可直接勾選略過。先試查 Florenc ↔ Karlovy Vary Terminál。'],
    ['2027-03-07', '調表後重查 5/7 來回站點及餘位。'], ['2027-04-07', '決定是否換行程，雙程都有票才改餐廳。'],
    ['2027-05-06', '選去才核對票面、車站和地鐵 C，備妥隔天兩餐及 5/8–9 常溫餐。']],
  backup: '無合適雙程票就留布拉格，保留 PHO 100、火藥塔和 Café Imperial。已到溫泉鎮就先查回程餘位，辦妥改票再換班。',
  links: [['RegioJet 查雙程', s.regio], ['Florenc 時刻表', s.regioSchedule], ['捷克調表日 PDF', s.busChange]],
};

const koenigssee = {
  key: 'king', title: '國王湖往返船',
  status: '4/24–5/14 季前表已列 09:00 首船、10:15 首回。後續約每半小時視客量發船，09:30 備船與 11:45、12:15 回程均為估時。回船排隊，未見固定逐班公布日或 5/10 開賣日。網路配額約 15–20%，售罄仍可能有現場票，轉乘時間短勿排長隊。',
  dates: [['2027-01-05', '試查 5/10 往返票，選 09:00 出發。未開放就每月再查，出發前一個月改每週查。'], ['2027-04-24', '季前表生效，複查去程票與改班限制，未買到先準備留岸。'],
    ['2027-05-09', '確認天氣與船票，隔天 08:40 前驗票，回程在碼頭看隊伍。']],
  backup: '09:10 未到碼頭或 09:30 未上船就留岸。搭首船 10:35 排回船，備船最遲 10:50 排。回岸搭 13:26 或 13:56 的 840，保留 16:30 鹽礦。',
  links: [['訂往返票', s.kingShop], ['季前船表 PDF', s.king], ['票價', s.kingFares], ['網售配額', s.kingOnline], ['回程規則', s.kingFaq], ['840 公車 PDF', s.bus840]],
};

function lake(day) {
  const cruise = day.plan === 17;
  const dates = [['2027-05-10', '晚上比較兩天預報及營運公告，決定是否與哈修塔特換日。出門當早再查風況。']];
  if (day.id === '2027-05-12') dates.push([before(day.id), '前晚再核對，出門當早查風況及臨時停駛。']);
  const bus = '在 St. Gilgen 搭 150 直返薩爾茲堡，15:04、15:34 或 16:04。';
  const horn = {
    key: 'horn', title: '十二角峰纜車',
    status: '五月營運及公布日待確認。官網營運時間只到 3/31，4/1 起的季票效期不能證明當日開放。10:28 為上山目標。當早再查，必要時洽 +43 6227 2350。',
    dates: [['2027-04-01', '冬季表結束後試查五月首末班及維修日。'], ['2027-04-25', '再查營運日期、來回票價及檢修公告。'], ...dates],
    backup: '停駛、風大或濃霧就不上山，改逛湖岸。' + (cruise ? '船仍開可保留遊船，否則' : '') + bus,
    links: [['纜車營運與票價', s.horn], ['150 公車 PDF', s.bus150]],
  };
  if (!cruise) return [horn];
  return [horn, {
    key: 'ship', title: '聖沃夫岡湖遊船',
    status: '2027 年刊已公布，5/11、5/12 適用。第 20–21 頁 St. Gilgen → St. Wolfgang Markt 13:30–14:15，備 15:00–15:45。第 26 頁成人單程 €' + boatFareEUR.toFixed(2) + '。當早仍須查停航。',
    dates,
    backup: '13:15 未就位先查 15:00。停航、疲累或 13:50 尚未下山就不搭船。' + bus,
    links: [['2027 年刊 PDF', s.ship], ['船公司公告與購票', s.shipShop], ['150 公車 PDF', s.bus150]],
  }];
}

export function reviewsForDay(day) {
  const samples = cityReferences(day);
  const reviews = [...new Set(samples.map(r => r.city))].map(city => cityReview(day, city, samples));
  switch (day.plan) {
    case 0: reviews.push(flight(true), airportMrt(true)); break;
    case 1: reviews.push(flight(true)); break;
    case 6:
      reviews.push({
        key: 'legenda', title: 'Legenda 多瑙河夜航',
        status: '5/1 選日售票頁曾列 20:00 Danube Legend。購票時確認日期與餘位，勿以往年公開年表推算。',
        dates: [[before(day.id), '核對票面、報到時間與 Jane Haining rakpart 7 號碼頭。']],
        backup: '錯過主船到碼頭確認 20:20、20:40 或 21:00 能否改搭。無位就留在佩斯看河岸夜景，查 M2 回住宿。',
        links: [['選日查船', s.legenda], ['碼頭位置', s.legendaPier], ['BudapestGO', cityFeeds.BKK.planner]],
      });
      break;
    case 12: case 22: reviews.push(excursion); break;
    case 15: reviews.push(koenigssee); break;
    case 16:
      reviews.push({
        key: 'hallstatt', title: '哈修塔特火車與渡船',
        status: '2027 船表已列 Bahnhof → Markt，優先 11:00、備 12:00。前晚只需核對異動、票券與天氣。',
        dates: [[before(day.id), '查 10:04 REX70 3410 與渡船，備歐元現金。換日後依新日期查 ÖBB。']],
        backup: '停航就在 Bad Ischl 改搭 541 直達 Lahn，09:50 或 10:14。僅錯過火車可核票改搭 10:28 IC 1118 接 12:00 船。',
        links: [['車站渡船 PDF', s.hallstatt], ['ÖBB 查火車及 541', s.rail], ['150 公車 PDF', s.bus150]],
      });
      break;
    case 17: case 24: reviews.push(...lake(day)); break;
    case 20: reviews.push(flight(false)); break;
    case 21: reviews.push(flight(false), airportMrt(false)); break;
  }
  return reviews;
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
        const row = { ...review, date, action, id, travel: day.id, dayLabel: 'D' + (i + 1) + ' · ' + day.day };
        if (review.key === 'bkk' && date < before(day.id)) {
          row.dayLabel = 'D5–9 · 4/29–5/3';
          row.routes = days.slice(4, 9).flatMap(d => cityReferences(d)
            .filter(r => r.city === 'BKK').map(r => d.day + '　' + r.route));
          row.backup = '若只查得到部分日期，隔幾天再查。遇改道就按下方各搭車前晚的備案，先保留 5/1 夜航和 5/3 跨國列車。';
        }
        rows.push(row);
      }
    }
  });
  return rows.sort((a,b) => a.date.localeCompare(b.date));
}
