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
  "10:15 開始更衣，直接去午餐。下午只看外觀，累了略過音樂之家和歌劇院。",
  "11:15 到站等 16 號公車，12:30 Cabrio，無位先查 Marumba。16:15 吃自備晚餐，最晚 17:40 從 Deák 出發，依票面提早到碼頭。",
  "10:30 往 Astoria。晚到就取消過河，從國會直接赴晚餐。",
  "先買好晚餐，入住後休息，20:30 關燈。",
  '前晚存好旅拍定位。午餐後搭 22 號電車到國家劇院，累了略過河岸。',
  "遇排隊先聯絡午餐店，取消南花園，直接下坡。",
  '15:40 先查交通票，16:10 出發。19:50 還沒結帳就取消十字軍廣場夜拍。',
  "09:55 前往午餐，市民會館候位超過 10 分就離開，16:35 步行赴晚餐。",
  '06:50 開始搬箱。下車晚或屋主未到，先處理行李、吃自備餐，城堡只看庭院。',
  '林茲選 12:45 起且距實際抵站至少 80 分的列車。若非 Wissensturm 下車就重查，晚到取消花園。',
  '09:30 未上船就留岸邊。13:00 後回站就延後吃，13:56 搭車，15:45 報到。回程搭 18:22，回住宿吃預備餐。',
  '06:10 離店。10:04 火車接 12:00 船。14:15 回船，改搭 15:15 時要重查火車與公車。',
  '搭船前確認天氣、體力和船班。13:50 未下山改直返。17:15 搭 546，在 Strobl 找 B 站後吃備餐，18:05 後才到就先吃點心，18:41 轉 150。',
  "先入住休息，買好明日午晚餐。晚到省略公園，17:25 出門。",
  "先查往返列車再訂船。10:45 離開修道院，12:45 報到，搭到 Krems/Stein。累了改原路搭火車回城。",
  "05:55 前離店。08:50 到人工櫃檯候位，09:30 開櫃。退稅影響候位就略過，交運後直接安檢。",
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
  '07:40 上山，12:30 吃午餐。晚到先聯絡店家，略過南花園。',
  '略過博物館外觀，保留天文鐘。15:40 查票，16:05 往晚餐，19:50 未結帳就不夜拍。',
  '改在老城吃備餐，不繞 Smíchov。保留火藥塔，市民會館只看外觀，晚餐後直接回房。',
  '先處理行李，不等入住就吃午餐。晚餐延後就取消 20:30 夜拍。',
  '林茲優先查 12:55 以後、距實際抵站至少 80 分的可搭列車，核對票種。晚到略過花園。',
  '前晚若預知延誤，可查 06:35 的 840。12:15 還沒登上回船，立即核對 13:56 公車及鹽礦改場。12:45 才搭回船可能 14:03 才到站。錯過就聯絡改場，無合適場次保留湖區。若改晚場，先確認 19:22 回程並帶晚餐。',
  '不追 14:15 回船。先查 15:15 渡船、17:03 IC 1119 經 Bad Ischl 接 18:54 的 150，核對車票，車站先吃備餐。若仍搭 16:07 列車，轉車緊就查 18:24 的 150。',
  '晚靠岸直走 Markt 站。搭 17:15 的 546 後先找 Strobl B 站。來不及吃完就查 19:11 的 150，估 20:14 到總站，再誤點 30 分約 20:54 回房。若改搭 17:32 的 546，含晚餐接 19:11 只剩 4 分，先補點心。',
  '車站買現成餐，不等指定店。取消公園，先入住並備好明天兩餐。晚餐若要等到 20:00 就改外帶。',
  '縮短修道院參觀，10:45 離開。先核船席再吃備餐，保留 13:50 遊船。晚靠岸直接往車站，不追早班車。',
  '05:45 離店，排隊就略過退稅。08:35 到人工櫃檯附近等候。10:10 還未交運就詢問地勤，交運後直走安檢。11:30 是自訂到閘目標，依登機證與廣播為準，時間不足等機上供餐。',
  '領齊行李再搭機捷，09:15 是規劃目標，晚到就搭下一班。',
  '取消咖啡，直接去票面車站，核對回程客運與月台，備餐帶著走。',
  '略過莫札特出生地與教堂外觀，先確認晚餐訂位。太晚改在住宿附近外帶。',
  '天候不佳或下山太晚就取消湖畔散步。先找往 Salzburg Hbf 的 150 站牌，錯過 15:04 就查 15:34 或後續班次。',
];
