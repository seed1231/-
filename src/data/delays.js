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
export function simulateDay(plan, scenario = 'all') {
  return simulateWindows(timeMargins(plan), scenario);
}

export function simulateWindows(rows, scenario = 'all') {
  let carry = 0;
  let conditional = false;
  return rows.map(row => {
    const delays = [...row.events].filter(k => scenarios[scenario].includes(k)).map(k => events[k]);
    const extra = 20 * delays.length;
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
  "勞動節 16:15 吃自備晚餐，最晚 17:40 從 Deák 出發，依票面提早到碼頭。",
  "10:30 往 Astoria。晚到就取消過河，從國會直接赴晚餐。",
  "先買好晚餐，入住後休息，20:30 關燈。",
  '前晚存好旅拍定位。午餐後搭 22 號電車到 Café Slavia，累了略過河岸。',
  "遇排隊先聯絡午餐店，取消南花園，直接下坡。",
  '16:20 先查交通票，16:35 出發。19:50 還沒結帳就取消十字軍廣場夜拍。',
  "10:10 前往午餐，市民會館候位超過 10 分就離開，16:35 步行赴晚餐。",
  '06:50 開始搬箱。下車晚或屋主未到，先處理行李、吃自備餐，城堡只看庭院。',
  '林茲選 12:45 起且距實際抵站至少 80 分的列車。若非 Wissensturm 下車就重查，晚到取消花園。',
  '09:30 未上船就留岸邊。13:00 後回站就延後吃，13:56 搭車，15:45 報到。回程搭 18:22，回住宿吃預備餐。',
  '06:10 離店。10:04 火車接 12:00 船。14:15 回船，改搭 15:15 時要重查火車與公車。',
  '09:15 搭 150。纜車待確認。14:00 離開湖畔，搭 15:04 的 150 直返，備班 15:34。',
  "先入住休息，買好明日午晚餐。晚到省略公園，17:25 出門。",
  "先查往返列車再訂船。10:45 離開修道院，12:45 報到，搭到 Krems/Stein。累了改原路搭火車回城。",
  "05:55 前離店。08:50 到人工櫃檯候位，09:30 開櫃。退稅影響候位就略過，交運後直接安檢。",
  "入境領箱後搭 A13 機捷，返家接續待確認。",
  '07:00 離店。咖啡候位超過 10 分就略過，14:40 前出發回票面站，改道就再提早。',
  '大雨直接去自然博物館。午餐排隊就順延莫札特出生地，晚餐時間不變。',
  '選搭船須確認天氣、體力和船班。13:50 未下山改直返。17:15 搭 546，在 Strobl 找 B 站後吃備餐，18:05 後才到就先吃點心，18:41 轉 150。',
];
