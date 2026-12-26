import { cutoffs } from './cutoffs.js';
import { timeMargins } from './timeMargins.js';

const events = { M: '餐飲', T: '移動轉乘', Q: '排隊', A: '抵達誤點' };
const scenarios = { all: 'MTQA', meal: 'M', transit: 'TA', queue: 'Q' };

export function clock(start, elapsed) {
  const [hour, minute] = start.split(':').map(Number);
  const end = hour * 60 + minute + elapsed;
  return [Math.floor(end / 60), end % 60].map(n => String(n).padStart(2, '0')).join(':');
}

// Use full visits until a stated fallback applies. A missed fixed
// service breaks the chain. Later rows assume the traveller has rejoined.
export function simulateDay(plan, scenario = 'all', minutes = 20) {
  return simulateWindows(timeMargins(plan), scenario, minutes);
}

export function simulateWindows(rows, scenario = 'all', minutes = 20) {
  let carry = 0;
  let conditional = false;
  return rows.map(row => {
    const delays = [...row.events].filter(k => scenarios[scenario].includes(k)).map(k => events[k]);
    const extra = minutes * delays.length;
    if (row.usual && carry + extra <= row.usual.limit) {
      const {label, parts} = row.usual;
      const duration = Object.values(parts).reduce((sum, n) => sum + n, 0);
      const spare = row.spare + row.duration - duration;
      row = {...row, label, parts, duration, spare, delayed: spare - 20};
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
  '11:25 未寄好縮短教堂外拍，12:20 外帶午餐。13:50 才吃完直赴霍夫堡。',
  '10:00 入宮待確認。雨天不上坡，咖啡廳候位滿 20 分改吃預備餐。15:20 後到市場取消購物，16:30 從市場往車站，16:50 搭車。',
  "14:45 尚未入場就略過圖書館。17:40 未點到餐就改吃備餐，19:00 到音樂廳入口。",
  '午餐在車上吃。14:35 未寄好行李就跳過市場。晚入住先刪河岸散步，18:45 準備泡麵。',
  "10:40 開始更衣，11:20 未離場就聯絡 Paprika。下午只看外觀，累了略過音樂之家和歌劇院。",
  "06:40 離店。10:55 到站等 16 號公車，12:30 Cabrio，無位先查 Marumba。16:45 吃自備晚餐，最晚 17:40 從 Deák 出發，依票面提早到碼頭。",
  "10:35 離開會堂，10:50 到 Astoria。14:30 聖殿仍在排隊就取消過河，從國會直接赴晚餐。",
  "08:05 離店。誤車先核票，改搭 11:30 或 13:30 班就在車上吃晚餐，晚到略過採買。",
  '07:00 離店，可晚 15 分。11:40 離開花園，午餐後搭 22 號到國家劇院，16:25 動身赴晚餐。',
  "教堂排隊先縮短舊皇宮，11:10 黃金巷，雨天或擁擠 11:40 往午餐，平時 11:50，最遲 12:00。晚到取消南花園。",
  '14:15 未離席就直赴老城。15:40 先查交通票，16:25 天文鐘直赴晚餐。19:50 還沒結帳就取消十字軍廣場夜拍。',
  "09:55 前往午餐，火藥塔與市民會館至少留 25 分。候位超過 10 分就放棄飲料，17:00 步行赴晚餐。",
  '07:20 退房，07:35 搬箱到中央車站搭 09:20 IC 533。下車晚或屋主未到，先處理行李、吃自備餐，城堡只看庭院。',
  '10:05 帶箱往 AN，11:45 搭 FlixBus。WB732 15:26，林茲至少留 80 分。18:00 未安頓就吃外帶。',
  '06:30 離店，07:10 搭 840。09:00 首班優先，09:30 未上船就留岸邊。12:41 吃完就位可搭 12:56。13:11 前就位搭 13:26，否則 13:56 搭車，16:15 報到。回程保留 19:22，候車先吃備糧，直接回房泡麵。',
  '06:20 離店，願改搭備班可 06:35。10:04 火車接 11:00 船，10:45 未就位用 12:00 備船。回程由 Lahn 搭 17:03 的 544，17:50 Bad Ischl 外帶晚餐，150 主班 18:24，備 18:54／19:24。',
  '08:35 離店，09:15 搭 150。搭船前確認天氣、體力和船班。13:50 未下山改直返。17:15 或 17:32 搭 546，在 Strobl 找 B 站後吃備餐，18:41 轉 150。18:01 前吃完可搭 18:11，晚到改 19:11、19:40。',
  "11:15 起回站，最晚 11:35 離開老城。站內午餐、取箱、採買，搭 14:07 直達維也納。晚到省略公園，回房吃泡麵或外帶。",
  "07:00 離店，07:28 搭 18 路（備 07:34、07:40），08:18 西站直達 Melk。主班 11:30 離院，備班 12:00 離院，先核船席，13:50 搭到 Krems/Stein。累了改原路搭火車回城。",
  "07:30 離店，08:23 REX7，09:00 到 T3。09:05 後或排隊就略過退稅，09:30 找地勤辦人工託運。",
  "入境領箱後搭 A13 機捷，返家接續待確認。",
  '5/7 客運待確認。07:00 離店去 Florenc。13:40 未入座就略過咖啡，14:25 前離開 Pupp 往 Terminál 搭 16:00。15:30 未到站先查 17:00 和改票。',
  '大雨直接去自然博物館。午餐排隊就順延莫札特出生地，晚餐時間不變。',
  '09:15 搭 150。纜車待確認。14:00 離開湖畔，搭 15:04 的 150 直返，備班 15:34。',
];

// These are recovery instructions, never replacements for the booked itinerary.
export const emergencyActions = [
  '先收好證件，在家吃備餐。依住家車程提前出門，機場跳過購物。',
  '先寄箱，再去教堂。午餐拿現成三明治，必要時略過霍夫堡，15:00 往車站取箱。',
  '保留宮殿與凱旋門。候位滿 20 分就吃備餐，取消市場與購物，回市區直接赴晚餐。',
  '略過歌劇院外觀，14:45 還沒入館就離開。17:00 未到香腸攤就直接吃自備晚餐，先找音樂廳入口，勿等到 17:40。',
  '提早 10 分退房，先找車廂。列車上吃午餐，抵達太晚就略過市場。',
  '若更衣區壅塞就提早至 10:20 開始更衣，午餐後略過音樂之家和歌劇院外觀，直接赴晚餐。',
  '過河晚先聯絡 Cabrio。13:00 還沒入座改吃備餐。確認船票碼頭，最晚 17:40 出發。',
  '聖殿只看外觀，保留鞋子與國會。17:00 未過河就留在佩斯，晚餐太晚改吃備餐。',
  '主班到站後回房吃備餐，20:30 熄燈。搭 11:30 或 13:30 備班就在車上吃晚餐，抵店後直接休息。',
  '07:00 離店，07:30 到查理大橋自行拍照。午餐晚就略過河岸散步，直接去晚餐區。',
  '07:50 上山，12:30 吃午餐。晚到先聯絡店家，略過南花園。',
  '略過博物館外觀，保留天文鐘。15:40 查票，散場擁擠時 16:05 先走，19:50 未結帳就不夜拍。',
  '保留 Anděl 清湯河粉，取消飲料。火藥塔與市民會館只看外觀，晚餐後直接回房。',
  '先處理行李，不等入住就吃午餐。14:30 未入館就只看庭院。晚餐延後取消 20:30 夜拍。',
  '14:06 後抵林茲改查 15:56、16:26，核對票種。先採買，晚到取消啤酒館。',
  '若 07:10 未上車，改查 08:10 並留岸邊。12:15 還沒登上回船，立即核對 13:56 公車及鹽礦改場。12:45 才搭回船平時 13:33 到站，若再晚 30 分到站即 14:03。錯過就聯絡改場，無合適場次保留湖區。若改晚場，先確認 19:22 回程並帶晚餐。',
  '錯過 17:03 在 Lahn 先吃晚餐。18:03 搭 544，Gosaumühle 18:12 下車換 18:20 的 541，僅 8 分，請先問司機。錯過等 19:20。18:45 抵 Bad Ischl 轉 19:24，19:45 抵改 20:24。',
  '晚靠岸直走 Markt 站。搭 17:15 的 546 後先找 Strobl B 站。來不及吃完就查 19:11 的 150，估 20:14 到總站，再誤點 30 分約 20:54 回房。若改搭 17:32 的 546 又遇連續延誤，先吃隨身餐，19:01 未就位用 19:40。',
  '誤車先核票，再查 15:07 RJX 11867，17:32 到站直接入住，取消公園。無熱水直接買即食餐。',
  '主班 11:30、備班 12:00 離開修道院。先核船席再吃備餐，保留 13:50 遊船。晚靠岸直接往車站，不追早班車。',
  '錯過 08:23 改搭 08:42 或 08:53，直接去 T3 人工櫃檯。10:10 未交運就找地勤，交運後直走安檢。若未及用餐等機上供餐。',
  '抵達 A13 後按方向看即時班次，08:00 為抵站估時。',
  '取消咖啡，直接走回票面車站。16:00 來不及就查 17:00 及空位，先辦改票或購票，16:15 在站內吃備餐。5/7 班次待確認。',
  '略過莫札特出生地與教堂外觀，先確認晚餐訂位。太晚改在住宿附近外帶。',
  '天候不佳或下山太晚就取消湖畔散步。先找往 Salzburg Hbf 的 150 站牌，錯過 15:04 就查 15:34 或後續班次。',
];

// Alternative branches are mutually exclusive. Replay each from its own
// departure, including the full wait to the later service in the new start.
export function decisionChecks(plan, scenario = 'all', minutes = 20) {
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
  if (plan === 10) {
    check('palace','排隊時縮短舊皇宮','09:30','11:10',{教堂:50, 移動:20},'Q',
      '若剩不到 30 分，就略過舊皇宮入內，保留黃金巷。');
  }
  if (plan === 11) {
    check('clock','散場人多時 16:05 離開','16:00','17:45',{報時散場:5,...at('16:25').parts},'TT',
      '報時後直接走，若散場人多，先通知 Sugo。');
  }
  if (plan === 13) {
    replay('bus','假設火車晚一小時抵達','11:49','12:49','14:15',
      '僅測試抵達晚一小時，非已知班距。先查下一班、通知 Faber、吃預購午餐，刪登塔。');
  }
  if (plan === 14) {
    check('beer','採買入住後赴啤酒館','16:38','18:45',{下車進站:10,採買:20,拖箱:20,入住:25,步行:35},'AQTT',
      '抵站先買備餐，18:00 未安頓就略過啤酒館。');
    check('linz','抵林茲後保留 80 分','13:00','15:26',{轉乘下限:80},'AA',
      '晚 40 分仍有 106 分。14:06 後才到就查後班。');
  }
  if (plan === 15) {
    replay('midBus','13:26 主班公車','09:30','09:30','13:26','不足 15 分就搭 13:56。');
    replay('earlyHome','18:22 早回選項','16:30','16:30','18:22','不追車，留到 19:22。');
    replay('first','首船能否搭上','08:17','08:17','09:00','未提早到就問 09:30 備船。09:30 仍未上船就留岸邊。');
    replay('earlyBus','回岸趕得上 12:56 嗎','09:30','09:30','12:56',
      '此處僅算到站。12:41 已吃完且就位才搭，否則看 13:26 或 13:56，晚到採用鹽礦旁午餐。');
    check('mine','錯過 13:56，改搭 14:56','14:56','16:15',{搭車:26, 步行:7},'AT',
      '即使已吃過，也可能趕不上報到。先聯絡鹽礦改場，無法改場就取消入內。');
    replay('home','搭 19:22 能否 21:45 前休息','19:22','19:22','21:45',
      '回房會晚，等車先吃隨身備餐，不再採買。');
  }
  if (plan === 16) {
    replay('early150','外帶晚餐接 18:24','17:03','17:03','18:24','未就位改搭 18:54。');
    replay('next150','外帶晚餐接 18:54','17:03','17:03','18:54','未就位改搭 19:24。');
    replay('first','優先 11:00 渡船','10:04','10:04','11:00',
      '10:45 未就位或無位，改搭 12:00，沿湖往 Lahn，17:03 搭 544。');
  }
  if (plan === 17) {
    replay('first','優先 13:30 湖船（已公布）','09:15','09:15','13:30',
      '查 15:00 備船，晚船不逛小鎮。無船、風大或 13:50 未下山就直返。');
    check('dinner','17:32 備班接 18:41，含整餐','17:32','18:41',{公車:9, 換站牌:10, 自備用餐:20},'ATM',
      '晚到改 19:11，仍未就位就搭 19:40。');
    check('fullBackup','17:32 備班接 19:40，含整餐','17:32','19:40',{公車:9, 換站牌:10, 自備用餐:20},'ATM',
      '若 19:01 已吃完且就位可搭 19:11。');
    check('snack','堅持早回才改吃點心','17:32','18:41',{公車:9, 換站牌:6, 點心:3},'AT',
      '錯過 18:41 查 19:11，等車時補餐。');
    replay('home','改搭 19:11 回程','18:41','19:11','20:30','晚於休息目標可順延，回房不再採買。');
  }
  return checks;
}

function clockMinutes(text) {
  const [hours, minutes] = text.split(':').map(Number);
  return hours * 60 + minutes;
}

export function responseChecks(plan, scenario = 'all', minutes = 20) {
  if (plan === 19 || plan === 20 || !cutoffs[plan]) return [];
  const checks = decisionChecks(plan, scenario, minutes);
  const find = id => checks.find(row => row.id === id);
  return cutoffs[plan].map(rule => {
    const original = find(rule.id);
    const replacement = rule.source === 'room'
      ? simulateDay(plan, scenario, minutes).find(row => row.from === '16:38')
      : find(rule.source);
    const finish = replacement.finish;
    return {...rule, label: original.label, before: original.spare - original.extra - original.carry,
      finish, after: rule.target ? clockMinutes(rule.target) - clockMinutes(finish) : null};
  });
}
