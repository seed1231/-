import { timeMargins } from './timeMargins.js';

const events = { M: '餐飲', T: '移動轉乘', Q: '排隊', A: '抵達誤點' };
const scenarios = { all: 'MTQA', meal: 'M', transit: 'TA', queue: 'Q' };

function clock(start, elapsed) {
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
    const extra = 30 * delays.length;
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
  '10:00 入宮待確認。雨天不上坡，咖啡廳候位滿 20 分改吃預備餐。15:30 後到市場取消購物，16:30 從市場往車站，16:50 搭車。',
  '圖書館只看外觀。18:00 還沒點到晚餐就改簡餐，19:00 到音樂廳。',
  '午餐在車上吃。14:35 未寄好行李就跳過市場。',
  '14:25 從廣場直赴劇院，晚了跳過廣場。',
  '午餐後直接過河。16:05 未入座改簡餐，17:40 離席，19:00 前抵票面碼頭，船班待確認。',
  '聖殿後直接往國會，不繞冰店。',
  '先入住再就近外帶，排隊就吃預備餐。',
  '前晚存好旅拍定位。14:15 還在排纜車就改搭電車，略過佩特任山。',
  '11:30 還在排隊就先聯絡午餐店。午餐晚就取消露台咖啡，直接下坡。',
  '16:20 先查交通票，16:35 出發。19:50 還沒結帳就取消十字軍廣場夜拍。',
  '14:40 還在火藥塔或遇改道就取消公園，從火藥塔步行約 7 分到 Café Imperial。',
  '06:50 開始搬箱。下車晚或屋主未到，先處理行李、吃自備餐，城堡只看庭院。',
  '林茲選 12:45 起且距實際抵站至少 80 分的列車。若非 Wissensturm 下車就重查，晚到取消花園。',
  '10:10 未上船就留岸邊。13:26 趕不上查 13:56 並聯絡鹽礦。回程搭 18:22，回住宿吃預備餐。',
  '05:10 離店。錯過 09:10 就查 10:04 火車與 12:00 船並延後午餐。14:00 回碼頭，若錯過 15:15 就查 15:45 和後續火車、公車。',
  '09:15 搭 150。纜車及船待確認，優先 13:30，以 15:00 試算。無船直返，晚靠岸略過散步，17:15 搭 546，18:41 轉 150。',
  '16:45 離館，取箱入住。19:25 未出門就先聯絡餐廳。',
  '前晚買好午餐，11:05 離開修道院直接往船席，12:45 報到。船晚靠岸就略過藍塔，重查 715。',
  '05:35 退房，05:55 離店。試算假設 09:00 可自助託運。若須等 09:30 人工櫃檯，可能 11:50 才到登機門。省略手提品退稅，及早詢問地勤。',
  '09:15 彈性接送，領好行李再聯絡。',
  '07:00 離店。咖啡候位超過 10 分就略過，14:40 前出發回票面站，改道就再提早。',
  '大雨直接去自然博物館。午餐排隊就順延莫札特出生地，晚餐時間不變。',
];
