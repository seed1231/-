import { cutoffs } from './cutoffs.js';
import { DELAY_MINUTES, timeMargins } from './timeMargins.js';

const events = { M: '餐飲', T: '移動轉乘', Q: '排隊', A: '抵達誤點' };
const scenarios = { all: 'MTQA', meal: 'M', transit: 'TA', queue: 'Q' };

export function clock(start, elapsed) {
  const [hour, minute] = start.split(':').map(Number);
  const end = hour * 60 + minute + elapsed;
  return [Math.floor(end / 60), end % 60].map(n => String(n).padStart(2, '0')).join(':');
}

// Use full visits until a stated fallback applies. A missed fixed
// service breaks the chain. Later rows assume the traveller has rejoined.
export function simulateDay(plan, scenario = 'all', minutes = DELAY_MINUTES) {
  const windows = timeMargins(plan);
  const rows = simulateWindows(windows, scenario, minutes);
  if (plan === 1) {
    const [,,morning, visit] = windows;
    // Use early arrival before cutting photos. Keep lunch at 11:40 or later.
    const travelDelay = rows[2].carry + (scenarios[scenario].includes('T') ? minutes : 0);
    const absorbed = Math.min(travelDelay, morning.parts.提早到店);
    const lost = rows[2].extra + rows[2].carry - absorbed;
    const available = morning.parts.外拍 + morning.spare - lost;
    const photos = Math.max(0, Math.min(morning.parts.外拍, available - 10));
    windows[2] = retime(morning, morning.from, morning.to, morning.label,
      {...morning.parts, 提早到店:morning.parts.提早到店 - absorbed, 外拍:photos});
    const carry = Math.max(0, -available);
    const queue = scenarios[scenario].includes('Q') ? minutes : 0;
    const earlyExit = scenarios[scenario].includes('T') && minutes > 0;
    windows[3] = retime(visit, visit.from, visit.to, visit.label,
      {...visit.parts, 進店:Math.max(0, visit.parts.進店 - queue - carry), 霍夫堡庭院:earlyExit ? 25 : visit.parts.霍夫堡庭院});
    return simulateWindows(windows, scenario, minutes);
  }
  if (plan === 2) {
    const trip = windows[1];
    // Reserve ten minutes at dinner. If the checkout queue grows, skip the purchase.
    const available = trip.parts.購物街 + trip.spare - rows[1].extra - rows[1].carry - 10;
    const shopping = Math.max(0, Math.min(75, available));
    windows[1] = retime(trip, trip.from, trip.to, trip.label, {...trip.parts, 購物街:shopping});
    return simulateWindows(windows, scenario, minutes);
  }
  // D6: only leave the pool early when the 10:05 check shows a queue or a walking detour.
  if (plan === 5 && rows[0].extra > 0) {
    const exit = rows[0].delays.length > 1 ? '10:05' : '10:20';
    windows[0] = retime(windows[0], exit, '12:00', '浴場直走 Paprika');
    return simulateWindows(windows, scenario, minutes);
  }
  // D16: reaching the pier is different from having a usable ticket.
  // After the 09:10 cut-off the fallback stays on shore, with lunch before bus 840.
  if (plan === 15 && rows[1].finish > '09:10') {
    windows[1] = {...windows[1], label:'抵湖改走湖岸（不登船）', events:'AQ',
      fallback:'已過 09:10，09:30 起走湖岸，不等推估船。'};
    const shore = {...windows[2], events:'TTM!', protection:'路況好才去 Malerwinkl，10:40 前折返，原路回船屋。',
      fallback:'已在岸上，不再排船。用餐後 13:11 未就位就改搭 13:56。'};
    const walk = {步行去程:30, 觀景:20, 原路折返:30, 湖畔休息:30, 自備午餐:20, 回站:15};
    const label = '湖岸散步、自備午餐及回站搭 840';
    windows[2] = retime(shore, '09:30', '13:26', label, walk);
    const bus = simulateWindows(windows, scenario, minutes)[2].finish > '13:11' ? '13:56' : '13:26';
    windows[2] = retime(shore, '09:30', bus, label, walk);
    windows[3] = retime({...windows[3], events:'AT!'}, bus, '16:15', windows[3].label,
      {搭車:26, 步行找入口:7});
    return simulateWindows(windows, scenario, minutes);
  }
  if (plan === 15) {
    // Count the packed lunch once, on shore if there is time before the bus.
    const [,,lake,mine] = windows;
    const lunch = retime({...lake, events:'AQAM!'}, lake.from, lake.to,
      '遊船往返、回岸用餐及搭 840', {...lake.parts, 自備午餐:mine.parts.自備午餐});
    const ready = simulateWindows([lunch], scenario, minutes)[0].finish;
    if (ready > '13:41') return rows;
    const departure = ready <= '13:11' ? '13:26' : '13:56';
    windows[2] = retime(lunch, lake.from, departure, lunch.label);
    windows[3] = retime({...mine, events:'AT!'}, departure, mine.to, mine.label,
      {搭車:mine.parts.搭車, 步行找入口:mine.parts.步行找入口});
    return simulateWindows(windows, scenario, minutes);
  }
  if (plan === 16) {
    // Reclaim spare time in the village while keeping the walk to Lahn intact.
    const village = windows[3];
    const visitMinutes = village.usual.parts.村內遊覽含南岸步道 - rows[3].extra;
    if (visitMinutes > village.parts.村內遊覽含南岸步道) {
      windows[3] = retime(village, village.from, village.to, village.label,
        {...village.parts, 村內遊覽含南岸步道:visitMinutes});
    }
    // Keep the meal intact and allow ten minutes at E before boarding.
    const ready = rows[4].finish;
    if (ready <= '18:44') {
      const departure = ready <= '18:14' ? '18:24' : '18:54';
      windows[4] = retime(windows[4], '17:03', departure, windows[4].label);
      windows[5] = retime(windows[5], departure, '22:05', '150 回住宿', {公車:80, 步行:10});
      windows[5].fallback = '主班 18:24，備 18:54、19:24。下車步行約 10 分回飯店。';
    }
    if (rows[0].finish <= '07:05') return simulateWindows(windows, scenario, minutes);
    // Recalculate both onward links from the actual replacement departures.
    const [bus, train, ferry] = windows;
    windows[0] = retime(bus, bus.from, '07:45', '總站搭 150（改搭 07:45）');
    const laterTrain = retime(train, '07:45', '10:04', train.label);
    const [transfer] = simulateWindows([laterTrain], scenario, minutes);
    if (transfer.finish > '09:54') {
      windows[1] = retime(train, '07:45', '10:28', 'Bad Ischl 轉火車（改搭 IC 1118）');
      windows[2] = retime(ferry, '10:28', '12:00', '下火車轉船', {...ferry.parts, 火車:26});
    } else {
      windows[1] = laterTrain;
    }
    return simulateWindows(windows, scenario, minutes);
  }
  if (plan === 17 && rows[3].finish > '18:31') {
    const last = rows[3].finish > '19:01';
    const departure = last ? '19:40' : '19:11';
    windows[3] = retime(windows[3], '17:15', departure, 'Strobl 轉 150');
    windows[4] = retime(windows[4], departure, last ? '21:30' : '21:00',
      departure + ' 回住宿休息', {公車: last ? 59 : 63, 步行:10});
    return simulateWindows(windows, scenario, minutes);
  }
  return rows;
}

function retime(row, from, to, label, parts = row.parts) {
  const duration = Object.values(parts).reduce((total, value) => total + value, 0);
  const spare = clockMinutes(to) - clockMinutes(from) - duration;
  return {...row, from, to, label, parts, duration, spare, delayed: spare - DELAY_MINUTES};
}

export function simulateWindows(rows, scenario = 'all', minutes = DELAY_MINUTES) {
  let carry = 0;
  let conditional = false;
  return rows.map(row => {
    const matching = [...row.events].filter(k => scenarios[scenario].includes(k));
    const delays = row.aggregateDelay && matching.length ? ['整段合計'] : matching.map(k => events[k]);
    const extra = minutes * delays.length;
    if (row.usual && carry + extra <= row.usual.limit) {
      const {label, parts} = row.usual;
      const duration = Object.values(parts).reduce((sum, n) => sum + n, 0);
      const spare = row.spare + row.duration - duration;
      row = {...row, label, parts, duration, spare, delayed: spare - DELAY_MINUTES};
    }
    const late = Math.max(0, carry + extra - row.spare);
    const fixed = row.events.endsWith('!');
    const missed = fixed && late > 0;
    const finish = clock(row.from, row.duration + carry + extra);
    const result = { ...row, delays, extra, carry, late, fixed, missed, conditional, finish };
    carry = missed ? 0 : late;
    conditional ||= missed;
    return result;
  });
}

// One practical decision per plan, displayed before the detailed simulation.
export const decisions = [
  '交通可靠且已線上報到，19:45 到 T2，否則 19:15。報到與安檢都塞車就取消購物，直接找登機門，依登機證時間為準。',
  '11:40 Trzesniewski 午餐，12:20 步行，12:35 教堂外拍。晚到就縮短外拍，13:05 前到入口，13:15 購票。13:55 精品街，14:45 霍夫堡。最晚 15:20 動身取箱，遇延誤爭取 15:10 動身。',
  '08:30 離店，只帶小型隨身包。08:49 主班，備 08:55、08:58。10:00 入宮待確認。雨天不上坡，咖啡廳候位滿 20 分改吃預備餐。西站起逛 75 分，延誤留 60 分。16:45 前結束挑選，16:55 到 Neubaugasse 入口。',
  "07:35 出發，09:00 前離開納許市場。15:30 未入場改看圖書館外觀。15:35 後出館不繞 STEFFL。17:40 未點到餐就吃備餐，18:00 還沒吃完略過卡爾教堂，19:00 到音樂廳入口。",
  '車上吃午餐。大箱先搭 8E 或 7，14:35 未寄好行李就跳過市場。逛 50 分，最晚 15:40 離市場，16:35 離橋，晚到略過煙囪捲，17:25 採買，17:55 領箱，18:45 準備泡麵。',
  "10:05 檢查人潮與步行路線，順暢就 10:40 更衣，一處擠改 10:20、兩處皆慢 10:05。11:20 未離場就聯絡 Paprika。下午只看外觀，累了略過音樂之家和歌劇院。",
  "06:40 離店。10:55 到站等 16 號公車，12:30 Cabrio，無位先查 Marumba。15:15 未離席就留在市中心，回房者 16:15 再出發搭 M2。17:05 從 Deák 出發，先找 7 號碼頭，18:05–18:25 在岸邊吃自備晚餐，依票面提早報到。",
  "09:45 離市集，10:15 離開會堂，10:45 前離開 Tesco，未買齊晚餐後補，10:50 到 Astoria。14:25 到聖殿，14:30 仍在排隊或 16:20 未離開國會就取消過河，從國會直接赴晚餐。",
  "08:05 離店。若預報改道，07:30 退房、07:45 離店。誤車先核票，改搭 11:30 或 13:30 班就在車上吃晚餐，晚到略過採買。",
  '07:00 離店，可晚 15 分。11:40 離開花園，午餐後搭 22 號到國家劇院，15:00 可走斯拉夫島，15:40 回劇院，16:25 動身赴晚餐。',
  "教堂排隊先縮短舊皇宮，黃金巷平時 11:10–11:40，雨天或預計交接人多改 10:50–11:20。晚到取消南花園。",
  '下坡濕滑或 17 號電車改道就 10:50 離高堡。14:15 未離席或遇工程繞路就直赴老城。15:40 先查交通票，16:25 天文鐘直赴晚餐。19:50 還沒結帳就取消十字軍廣場夜拍。',
  "09:55 前往午餐，火藥塔與市民會館至少留 25 分。晚到取消黑聖母之屋及飲料，15:20 先買備餐，17:00 步行赴晚餐。",
  '07:20 退房，07:35 搬箱到中央車站搭 09:20 IC 533。寄箱未確認就查 Port 1560。15:50 從橋出發取箱。錯過主班先查 10:45，轉車留 33 分，14:06 到，略過館塔。',
  '10:05 帶箱往 AN，11:45 搭 FlixBus。WB732 15:26，林茲至少留 80 分。若改鐵路 16:24 抵林茲，先吃晚餐，改查 17:56 WB922。13:50 林茲能先買備餐就買，14:15 離店，抵薩爾茲堡再補缺，17:15 未離站或 18:00 未安頓就吃外帶。',
  '06:30 離店，07:10 搭 840。09:00 首班優先，09:30 未上船就留岸邊。12:41 吃完就位可搭 12:56。13:11 前就位搭 13:26，否則 13:56 搭車，晚到略過探索步道，16:15 報到。回程保留 19:22，候車先吃備糧，直接回房泡麵。',
  '認得 F 站就 06:30 離店，不熟則 06:20。07:05 未就位改 07:45，略過柱廊。10:04 火車接 11:00 船，10:45 未就位用 12:00 備船。14:40 往南，最晚 16:10 直往 Lahn，16:45 就位，搭 17:03 的 544，17:50 Bad Ischl 外帶晚餐，150 主班 18:24，備 18:54／19:24。',
  '08:35 離店，09:15 搭 150。搭船前確認天氣、體力和船班。13:50 未下山改直返。17:15 或 17:32 搭 546，在 Strobl 找 B 站。17:34–17:54 吃備餐，17:32 備車改 17:51–18:11 吃。18:41 轉 150，早回可搭 18:11，晚到改 19:11、19:40，各班提前 10 分吃完就位。',
  "11:15 起回站，最晚 11:35 離開老城。12:00–12:15 開始午餐，12:50 前取好箱，13:15 買完，13:27 到月台搭 14:07 直達維也納。缺餐在 Wien Hbf 補買，取消公園。",
  "07:00 離店，18 路先到先搭，07:28 優先（備 07:34、07:40），08:18 西站直達 Melk，備 09:18。主班 11:30 離院，備班 12:00 離院，先核船席，13:50 搭到 Krems/Stein。累了略過城門，直走 Krems 車站。",
  "07:30 離店，08:23 REX7，09:00 到 T3。未取得登機證、09:05 後或排隊就略過退稅，09:30 找地勤辦人工託運。",
  "入境領箱後約 08:00–08:30 到 A13 機捷，返家接續待確認。",
  '5/7 客運待確認。07:00 離店去 Florenc。13:40 未入座就略過咖啡，14:25 前離開 Pupp 往 Terminál 搭 16:00。15:30 未到站先查 17:00 和改票。',
  '大雨直接去自然博物館。午餐排隊就順延莫札特出生地，晚餐時間不變。',
  '09:15 搭 150。纜車待確認。14:00 離開湖畔，搭 15:04 的 150 直返，備班 15:34。',
];

// These are recovery instructions, never replacements for the booked itinerary.
export const emergencyActions = [
  '先收好證件，在家吃備餐。依住家車程提前出門，機場跳過購物。',
  '先寄箱，再去教堂。午餐拿現成三明治，晚到保留霍夫堡庭院，15:10 往車站取箱。',
  '保留宮殿與凱旋門。候位滿 20 分就吃備餐，縮短購物，搭 U3 赴晚餐。',
  '15:30 還沒入館就離開，略過露台與卡爾教堂。17:00 未到香腸攤就直接吃自備晚餐，先找音樂廳入口，勿等到 17:40。',
  '提早 10 分退房，先找車廂。列車上吃午餐，抵達太晚就略過市場。',
  '若更衣和步行都延誤就 10:05 開始更衣，午餐後略過音樂之家和歌劇院外觀，直接赴晚餐。',
  '過河晚先聯絡 Cabrio。13:00 還沒入座改吃備餐。17:05 直接往 7 號碼頭，確認船票後在岸邊吃 20 分自備晚餐。',
  '10:45 未買齊就先去 Astoria。聖殿只看外觀，保留鞋子與國會，略過對岸。缺車餐則晚餐後到 Tesco Rákóczi út 20 補買。',
  '主班到站後回房吃備餐，20:30 熄燈。搭 11:30 或 13:30 備班就在車上吃晚餐，抵店後直接休息。',
  '07:00 離店，07:30 到查理大橋自行拍照。午餐晚就略過河岸散步，直接去晚餐區。',
  '07:50 上山，12:30 吃午餐。晚到先聯絡店家，略過南花園。',
  '略過博物館外觀，保留天文鐘。15:40 查票，散場擁擠時 16:05 先走，19:50 未結帳就不夜拍。',
  '保留 Anděl 清湯河粉，取消飲料。火藥塔與市民會館只看外觀，晚餐後直接回房。',
  '先處理行李，不等入住就吃午餐。14:30 未入館就只看庭院和橋。15:50 取箱，晚餐延後取消廣場散步。',
  '客運 14:06 後抵林茲查 15:56、16:26。改鐵路 16:24 才到就查 17:56，先在林茲吃晚餐。兩段分票，換班先核票。',
  '07:10 未上車就改 08:10 只走湖岸。12:15 還沒上回船先核對 13:56 公車，鹽礦個人網購票不能退換。若錯過 19:22，先查 19:52 反向 840 至 Berchtesgaden Hbf，核票搭 20:20 S4 到 Freilassing，21:12 到不追 21:19，改搭 21:36 S3，21:48 抵總站。',
  '10:18 還沒到月台就核票改查 11:10 的 R70 和 12:30 渡船。14:40 沿湖往南，最晚 16:10 動身經工區往 Lahn。錯過 17:03 先吃晚餐。18:03 搭 544，Gosaumühle 18:12 下車換 18:20 的 541，僅 8 分，請先問司機。錯過等 19:20。18:45 抵 Bad Ischl 轉 19:24，19:45 抵改 20:24。',
  '晚靠岸直走 Markt 站。先找 Strobl B 站。17:32 的 546 若準時，17:51–18:11 吃飯。18:31 前吃完就位搭 18:41，19:01 前搭 19:11，19:30 前搭 19:40。',
  '13:00 才取好箱就略過採買，缺餐在 Wien Hbf 補買，取消公園。誤車先核票，再查 15:07 RJX 11867，17:32 到站，備餐車上吃，入住後休息。',
  '主班 11:30、備班 12:00 離開修道院。先核船席再吃備餐，保留 13:50 遊船。晚靠岸直接往車站，不追早班車。',
  '錯過 08:23 改搭 08:42 或 08:53，直接去 T3 人工櫃檯。10:10 未交運就找地勤，交運後直走安檢。若未及用餐等機上供餐。',
  '抵達 A13 後按方向看即時班次，08:00–08:30 為抵站估時。',
  '取消咖啡，直接走回票面車站。16:00 來不及就查 17:00 及空位，先辦改票或購票，16:15 在站內吃備餐。5/7 班次待確認。',
  '略過莫札特出生地與教堂外觀，先確認晚餐訂位。太晚改在住宿附近外帶。',
  '天候不佳或下山太晚就取消湖畔散步。先找往 Salzburg Hbf 的 150 站牌，錯過 15:04 就查 15:34 或後續班次。',
];

// Alternative branches are mutually exclusive. Replay each from its own
// departure, including the full wait to the later service in the new start.
export function decisionChecks(plan, scenario = 'all', minutes = DELAY_MINUTES) {
  const windows = timeMargins(plan);
  const at = time => windows.find(w => w.from === time);
  const checks = [];
  function check(id, label, from, to, parts, events, fallback) {
    const duration = Object.values(parts).reduce((sum, value) => sum + value, 0);
    const [row] = simulateWindows([{
      id, label, from, to, parts, events, duration,
      spare: clockMinutes(to) - clockMinutes(from) - duration, fallback,
    }], scenario, minutes);
    const rule = cutoffs[plan]?.find(item => item.id === id);
    if (rule) row.fallback = rule.cutoff + '　' + rule.action;
    checks.push(row);
  }
  function replay(id, label, original, from, to, fallback) {
    const {parts, events} = at(original);
    check(id, label, from, to, parts, events, fallback);
  }
  if (plan === 6) {
    const {步行, ...meal} = at('12:30').parts;
    check('table', 'Cabrio 兩小時限桌', '12:30','14:30',meal,'QM',
      '先問能否延至 15:10。未獲同意，13:20 主餐未到就問打包。');
    const {用餐, ...order} = meal;
    check('pack','同意打包才採用','12:30','14:30',{...order, 打包:5},'QM',
      '離店後另留 20 分吃外帶。若不提供打包，點餐前先確認能否按時出餐，否則換店或吃備餐。');
  }
  if (plan === 8) {
    check('nyugati','前晚預報改道，提前 20 分退房','07:30','09:30',at('07:50').parts,'TT!',
      '一般 08:05 離店，兩次各多花 10 分仍餘 13 分。預報改道則 07:45 離店，依 BudapestGO 重查。');
  }
  if (plan === 10) {
    check('guard','預計交接人多時提前折返','11:20','12:30',at('11:40').parts,'TT',
      '10:40 從舊皇宮庭院動身，10:50–11:20 逛黃金巷，若臨時管制就聯絡餐廳。');
    check('palace','排隊時縮短舊皇宮','09:30','11:10',{教堂:50, 移動:20},'Q',
      '若剩不到 30 分，就略過舊皇宮入內，保留黃金巷。');
  }
  if (plan === 11) {
    check('hill','高堡下坡濕滑或預報改道','10:50','12:30',{下坡步行:25,搭車:5,等車找店:20},'TT',
      '10:50 先走，預估來不及就聯絡 Alma。');
    check('clock','散場人多時 16:05 離開','16:00','17:45',{報時散場:5,...at('16:25').parts},'TT',
      '報時後直接走，若散場人多，先通知 Sugo。');
  }
  if (plan === 13) {
    replay('bus','假設火車晚一小時抵達','11:49','12:49','14:15',
      '此處測試主班晚到一小時。未確認寄箱就去 Port 1560。若改 10:45 備班、14:06 到站，跳過館塔。');
  }
  if (plan === 14) {
    check('beer','林茲沒買齊，在薩爾茲堡補買後入住','16:38','18:00',{下車進站:10,採買:20,拖箱:20,入住:25},'AQTT',
      '抵站先買備餐，18:00 未安頓就略過啤酒館。');
    check('linz','抵林茲後保留 80 分','13:00','15:26',{轉乘下限:80},'AA',
      '客運晚 20 分仍有 126 分。14:06 後到查 15:56 或 16:26。若改鐵路 16:24 到，搭 17:56。');
  }
  if (plan === 15) {
    replay('midBus','13:26 主班公車','09:30','09:30','13:26','不足 15 分就搭 13:56。');
    replay('earlyHome','18:22 早回選項','16:30','16:30','18:22','不追車，留到 19:22。');
    replay('first','首船能否搭上','08:17','08:17','09:00','09:10 前就位才問 09:30 備船，否則留岸邊。');
    replay('earlyBus','回岸趕得上 12:56 嗎','09:30','09:30','12:56',
      '此處僅算到站。12:41 已吃完且就位才搭，否則看 13:26 或 13:56，晚到採用鹽礦旁午餐。');
    check('mine','錯過 13:56，改搭 14:56','14:56','16:15',{搭車:26, 步行:7},'AT',
      '先確認已吃完午餐，若仍要吃 20 分鐘，車程與找路各晚 10 分時只剩 6 分報到，請先聯絡鹽礦。個人網購票不能退換，晚到無法入場就取消。');
    replay('home','搭 19:22 能否 21:45 前休息','19:22','19:22','21:45',
      '回房會晚，等車先吃隨身備餐，不再採買。');
  }
  if (plan === 16) {
    replay('early150','外帶晚餐接 18:24','17:03','17:03','18:24','未就位改搭 18:54。');
    replay('next150','外帶晚餐接 18:54','17:03','17:03','18:54','未就位改搭 19:24。');
    replay('first','優先 11:00 渡船','10:04','10:04','11:00',
      '10:45 未就位或無位改搭 12:00。最晚 16:10 動身，16:45 前到 Lahn 搭 17:03 的 544。');
  }
  if (plan === 17) {
    replay('first','優先 13:30 湖船（已公布）','09:15','09:15','13:30',
      '查 15:00 備船，晚船先找站，僅在附近短逛。無船、風大或 13:50 未下山就直返。');
    check('dinner','17:32 備班接 18:41，含整餐','17:32','18:41',{公車:9, 換站牌:10, 自備用餐:20},'ATM',
      '晚到改 19:11，仍未就位就搭 19:40。');
    check('fullBackup','17:32 備班接 19:40，含整餐','17:32','19:40',{公車:9, 換站牌:10, 自備用餐:20},'ATM',
      '19:01 前吃完就位可搭 19:11，否則 19:30 前就位搭 19:40。');
    check('mainDinner','17:15 轉 19:11，含整餐','17:15','19:11',{公車:9, 換站牌:10, 自備用餐:20},'ATM',
      '18:31 未吃完就位，不追 18:41。19:01 未就位改 19:40。');
    replay('home','改搭 19:11 回程','18:41','19:11','20:30','晚於休息目標可順延，回房不再採買。');
  }
  return checks;
}

function clockMinutes(text) {
  const [hours, minutes] = text.split(':').map(Number);
  return hours * 60 + minutes;
}

export function responseChecks(plan, scenario = 'all', minutes = DELAY_MINUTES) {
  if (plan === 19 || plan === 20 || !cutoffs[plan]) return [];
  const checks = decisionChecks(plan, scenario, minutes);
  const find = id => checks.find(row => row.id === id);
  return cutoffs[plan].map(rule => {
    const original = find(rule.id);
    const replacement = rule.source === 'room'
      ? simulateDay(plan, scenario, minutes).find(row => row.from === '16:38')
      : find(rule.source);
    // The estimated boat at 09:30 is unusable after the 09:10 pier cutoff.
    if (plan === 15 && rule.id === 'first' && original.finish > '09:10') {
      const walk = simulateDay(plan, scenario, minutes)[2];
      return {...rule, label:original.label, before:original.spare-original.extra-original.carry,
        target:walk.to, finish:walk.finish, after:walk.spare-walk.extra-walk.carry};
    }
    if (plan === 16 && rule.id === 'early150' && original.finish <= '18:44') {
      return {...rule, label:original.label, before:original.spare-original.extra-original.carry,
        target:'18:54', finish:original.finish, after:clockMinutes('18:54') - clockMinutes(original.finish)};
    }
    const finish = replacement.finish;
    return {...rule, label: original.label, before: original.spare - original.extra - original.carry,
      finish, after: rule.target ? clockMinutes(rule.target) - clockMinutes(finish) : null};
  });
}
