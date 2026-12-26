import { cutoffs } from './cutoffs.js';
import { timeMargins } from './timeMargins.js';

const events = { M: '餐飲', T: '移動轉乘', Q: '排隊', A: '抵達誤點' };
const scenarios = { all: 'MTQA', meal: 'M', transit: 'TA', queue: 'Q' };

export function clock(start, elapsed) {
  const [hour, minute] = start.split(':').map(Number);
  const end = hour * 60 + minute + elapsed;
  return [Math.floor(end / 60), end % 60].map(n => String(n).padStart(2, '0')).join(':');
}

// Keep intervening activities at their original durations. A missed fixed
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
  '19:15 到航廈。報到與安檢都塞車就取消購物，直接找登機門，依登機證時間為準。',
  '11:25 尚未寄好就略過購物，午餐排隊改外帶。',
  '10:00 入宮待確認。雨天不上坡，咖啡廳候位滿 20 分改吃預備餐。15:20 後到市場取消購物，16:30 從市場往車站，16:50 搭車。',
  "14:45 尚未入場就略過圖書館。17:40 未點到餐就改吃備餐，19:00 到音樂廳入口。",
  '午餐在車上吃。14:35 未寄好行李就跳過市場。',
  "10:00 開始更衣，直接去午餐。下午只看外觀，累了略過音樂之家和歌劇院。",
  "10:55 到站等 16 號公車，12:30 Cabrio，無位先查 Marumba。16:45 吃自備晚餐，最晚 17:40 從 Deák 出發，依票面提早到碼頭。",
  "10:30 往 Astoria。晚到就取消過河，從國會直接赴晚餐。",
  "先買好晚餐，入住後休息，20:30 關燈。",
  '前晚存好旅拍定位。午餐後搭 22 號電車到國家劇院，累了略過河岸。',
  "教堂排隊先刪舊皇宮，10:40 黃金巷，11:10 往午餐店，取消南花園，直接下坡。",
  '15:40 先查交通票，16:05 天文鐘直赴晚餐。19:50 還沒結帳就取消十字軍廣場夜拍。',
  "09:40 前往午餐，市民會館候位超過 10 分就離開，16:35 步行赴晚餐。",
  '06:50 搬箱到中央車站搭 09:20 IC 533。下車晚或屋主未到，先處理行李、吃自備餐，城堡只看庭院。',
  'WB732 15:26，林茲至少留 80 分。18:00 未安頓就吃外帶。',
  '09:00 首班優先，09:30 未上船就留岸邊。12:41 吃完就位可搭 12:56。13:11 前就位搭 13:26，否則 13:56 搭車，16:15 報到。回程保留 19:22，回住宿吃預備餐。',
  '05:55 離店。10:04 火車接 11:00 船，10:45 未就位用 12:00 備船。14:15 回船，改搭 15:15 時要重查火車與公車。',
  '搭船前確認天氣、體力和船班。13:50 未下山改直返。若改搭 17:32 只補點心。17:15 搭 546，在 Strobl 找 B 站後吃備餐，18:05 後才到就先吃點心，18:41 轉 150。',
  "先入住休息，買好明日午晚餐。晚到省略公園，回房吃泡麵或外帶。",
  "04:40 離店，05:50 搭 18 路，07:18 西站直達 Melk。10:45 離開修道院，12:45 報到，搭到 Krems/Stein。累了改原路搭火車回城。",
  "05:00 離店。08:50 到人工櫃檯候位，09:30 開櫃。退稅影響候位就略過，交運後直接安檢。",
  "入境領箱後搭 A13 機捷，返家接續待確認。",
  '07:00 離店。咖啡候位超過 10 分就略過，14:40 前出發回票面站，改道就再提早。',
  '大雨直接去自然博物館。午餐排隊就順延莫札特出生地，晚餐時間不變。',
  '09:15 搭 150。纜車待確認。14:00 離開湖畔，搭 15:04 的 150 直返，備班 15:34。',
];

// These are recovery instructions, never replacements for the booked itinerary.
export const emergencyActions = [
  '先收好證件，在家吃備餐。依住家車程提前出門，機場跳過購物。',
  '先寄箱，不逛 STEFFL。午餐拿現成三明治，必要時略過霍夫堡，15:00 取箱。',
  '保留宮殿與凱旋門。候位滿 20 分就吃備餐，取消市場與購物，回市區直接赴晚餐。',
  '略過歌劇院外觀，14:45 還沒入館就離開。17:00 未到香腸攤就直接吃自備晚餐，先找音樂廳入口，勿等到 17:40。',
  '提早 10 分退房，先找車廂。列車上吃午餐，抵達太晚就略過市場。',
  '10:05 開始更衣，午餐後略過音樂之家和歌劇院外觀，直接赴晚餐。',
  '過河晚先聯絡 Cabrio。13:00 還沒入座改吃備餐。確認船票碼頭，最晚 17:40 出發。',
  '聖殿只看外觀，保留鞋子與國會。17:00 未過河就留在佩斯，晚餐太晚改吃備餐。',
  '車上先確認旅拍定位與服裝，入住後直接吃備餐，保留 20:30 熄燈時間。',
  '前晚先存集合位置。若可提早，04:40 出門。午餐晚就略過河岸散步，直接去晚餐區。',
  '07:30 上山，12:30 吃午餐。晚到先聯絡店家，略過南花園。',
  '略過博物館外觀，保留天文鐘。15:40 查票，16:05 往晚餐，19:50 未結帳就不夜拍。',
  '改在老城吃備餐，不繞 Smíchov。保留火藥塔，市民會館只看外觀，晚餐後直接回房。',
  '先處理行李，不等入住就吃午餐。晚餐延後就取消 20:30 夜拍。',
  '14:06 後抵林茲改查可搭後班，核對票種。晚到略過花園。',
  '前晚若預知延誤，可查更早的 840（班次待確認）。12:15 還沒登上回船，立即核對 13:56 公車及鹽礦改場。12:45 才搭回船可能 14:03 才到站。錯過就聯絡改場，無合適場次保留湖區。若改晚場，先確認 19:22 回程並帶晚餐。',
  '不追 14:15 回船。先查 15:15 渡船、17:03 IC 1119 經 Bad Ischl 接 18:54 的 150，核對車票，車站先吃備餐。若仍搭 16:07 列車，轉車緊就查 18:24 的 150。',
  '晚靠岸直走 Markt 站。搭 17:15 的 546 後先找 Strobl B 站。來不及吃完就查 19:11 的 150，估 20:14 到總站，再誤點 30 分約 20:54 回房。若改搭 17:32 的 546，含晚餐接 19:11 只剩 4 分，先補點心。',
  '車站買現成餐，不等指定店。取消公園，先入住並備好明天兩餐。無熱水直接買即食餐。',
  '縮短修道院參觀，10:45 離開。先核船席再吃備餐，保留 13:50 遊船。晚靠岸直接往車站，不追早班車。',
  '05:00 離店，排隊就略過退稅。08:35 到人工櫃檯附近等候。10:10 還未交運就詢問地勤，交運後直走安檢。11:30 是自訂到閘目標，依登機證與廣播為準，時間不足等機上供餐。',
  '領齊行李再搭機捷，09:15 是規劃目標，晚到就搭下一班。',
  '取消咖啡，直接去票面車站，核對回程客運與月台，備餐帶著走。',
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
    check('palace','排隊時縮短舊皇宮','09:30','10:40',{教堂:30, 移動:10},'Q',
      '若剩不到 30 分，就略過舊皇宮入內，保留黃金巷。');
  }
  if (plan === 11) {
    check('clock','天文鐘報時後離場','16:00','17:45',{報時散場:5,...at('16:05').parts},'TT',
      '報時後直接走，若散場人多，先通知 Sugo。');
  }
  if (plan === 13) {
    replay('bus','假設火車晚一小時抵達','11:49','12:49','15:00',
      '僅測試抵達晚一小時，非已知班距。先查下一班、通知 Faber、吃預購午餐，刪登塔。');
  }
  if (plan === 14) {
    check('beer','採買入住後赴啤酒館','16:38','18:45',{採買:20,拖箱:20,入住:25,步行:35},'AQTT',
      '抵站先買備餐，18:00 未安頓就略過花園與啤酒館。');
    check('linz','抵林茲後保留 80 分','13:00','15:26',{轉乘下限:80},'AA',
      '晚 40 分仍有 106 分。14:06 後才到就查後班。');
  }
  if (plan === 15) {
    replay('midBus','13:26 次選公車','09:30','09:30','13:26','不足 15 分就搭 13:56。');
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
    replay('first','優先 11:00 渡船','10:04','10:04','11:00',
      '10:45 未就位或無位，改搭 12:00，壓縮湖邊散步，14:15 回船不變。');
    replay('next','錯過 14:15，改搭 15:15','14:15','15:15','16:07',
      '沒接上就核票改查 17:03 IC 1119，別跑月台。');
    check('later','改查 17:03 IC 接 18:54 公車','17:03','18:54',{火車:27, 找站:10},'AT',
      'IC 車票適用性待核。先吃隨身餐，回房時間隨車順延。');
  }
  if (plan === 17) {
    replay('first','優先 13:30 湖船（待確認）','09:15','09:15','13:30',
      '查 15:00 備船，晚船不逛小鎮。無船、風大或 13:50 未下山就直返。');
    replay('dinner','改搭 17:32 仍吃整餐','17:15','17:32','18:41',
      '先找 B 站，只補隨手點心，晚餐留到回房。');
    check('snack','改搭 17:32，整餐移到回房','17:32','18:41',{公車:9, 換站牌:6, 點心:3},'AT',
      '錯過 18:41 查 19:11，等車時補餐。');
    replay('home','改搭 19:11 回程','18:41','19:11','20:30','晚於休息目標可順延，回房不再採買。');
  }
  if (plan === 19) {
    check('tram','出門及找站各晚 20 分，改搭備班','04:40','06:00',{步行:20,找站:10},'TT',
      '05:50 已在站才搭 06:00，抵西站後直走月台。');
    check('change','改搭 06:00 電車到西站','06:00','07:18',{電車:16,換月台:12},'AT',
      '06:16 抵西站。若漏接，先查下一班，09:15 後抵站略過修道院。');
    replay('next','改搭 08:18 直達車','07:18','08:18','09:20',
      '09:21 抵站。取消入內，直接核對碼頭與 12:45 報到。');
    check('pier','改搭 08:18，跳過修道院','08:18','12:45',{火車:63, 下車:5, 到碼頭及核票:50, 簡餐:20},'ATM',
      '查不到能接船的列車就不買不可退的船票。');
  }
  if (plan === 20) {
    check('train','退房和拖箱各晚 20 分，改搭 RJ1243','05:00','06:42',{拖箱:20,找月台:15},'TT',
      '06:15 才就位就跳過 06:23，改搭 06:42。');
    check('station','備班晚 20 分抵機場站','06:42','07:05',{直達車:15},'A',
      '07:17 才抵站就直往 T3，略過退稅，仍可在 07:50 前到航廈。');
    check('counter','開櫃後基本候位 25 分','09:30','11:30',{...at('09:30').parts, 開櫃後候位:25},'QQ',
      '11:30 是到閘目標，須依登機證提早。10:10 還沒交運先找地勤。');
  }
  return checks;
}

function clockMinutes(text) {
  const [hours, minutes] = text.split(':').map(Number);
  return hours * 60 + minutes;
}

export function responseChecks(plan, scenario = 'all', minutes = 20) {
  if (!cutoffs[plan]) return [];
  const checks = decisionChecks(plan, scenario, minutes);
  const find = id => checks.find(row => row.id === id);
  return cutoffs[plan].map(rule => {
    const original = find(rule.id);
    const replacement = rule.source === 'room'
      ? simulateDay(plan, scenario, minutes).find(row => row.from === '16:38')
      : find(rule.source);
    const finish = clock(replacement.finish, rule.id === 'station' ? 15 : 0);
    return {...rule, label: original.label, before: original.spare - original.extra - original.carry,
      finish, after: rule.target ? clockMinutes(rule.target) - clockMinutes(finish) : null};
  });
}
