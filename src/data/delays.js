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
  '19:50 到航廈。報到與安檢都塞車就取消購物，直接找登機門，依登機證時間為準。',
  '領箱後再買車票。10:30 還沒寄好就取消購物，午餐排隊就外帶，下午優先取箱。',
  '11:20 離開坡頂。有雨或轉乘不順就提前折返，午餐晚了縮短市場行程。',
  '午餐晚就略過圖書館入館。18:00 還沒點到晚餐就改簡餐，19:00 到音樂廳。',
  '08:05 開始退房。到布達佩斯後若 13:50 還沒放好行李，就留在住宿附近吃，不追市場攤位。',
  '午餐晚就不去英雄廣場。15:00 從飯店出發，若預估趕不上已購導覽，先聯絡劇院。',
  '午餐後直接過河。16:05 未入座改簡餐，17:40 離席，19:00 前抵票面碼頭，船班待確認。',
  '10:55 離開會堂。午餐拖長就略過冰店，聖殿看完直接往國會。',
  '列車晚到先通知 Lokál。18:05 還沒辦好入住就請餐廳保留座位，否則在飯店附近吃。',
  '前晚存好旅拍定位。14:15 還在排纜車就改搭電車，略過佩特任山。',
  '11:30 還在排隊就先聯絡午餐店。午餐晚就取消露台咖啡，直接下坡。',
  '16:25 先查交通票，16:40 出發。19:15 還沒結帳就取消十字軍廣場夜拍。',
  '15:00 還在火藥塔或遇改道就取消公園，從火藥塔步行約 7 分到 Café Imperial。',
  '06:50 開始搬箱。下車晚或屋主未到，先處理行李、吃自備餐，城堡只看庭院。',
  '林茲選 12:45 起且距實際抵站至少 80 分的列車。若非 Wissensturm 下車就重查，晚到取消花園。',
  '10:10 未上船就留岸邊。13:26 趕不上查 13:56 並聯絡鹽礦。回程搭 18:22，回住宿吃預備餐。',
  '05:10 離店。錯過 09:10 就查 10:04 火車與 12:00 船並延後午餐。13:55 回碼頭，若錯過 15:15 就查 15:45 和後續火車、公車。',
  '09:45 下山後直赴總站，帶簡餐。錯過 12:15 查 12:45。Strobl 去程備班 15:36，回程 18:41，晚餐回房吃。',
  '列車晚到就先寄車站、留站吃，略過百貨，17:00 回站取箱。19:25 未出門先聯絡餐廳。',
  '前晚買好午餐，10:45 離開修道院直接往船席，12:45 報到。船晚靠岸就略過藍塔，重查 715。',
  '06:10 退房，06:30 離店。交運完成立即安檢，10:05 後放棄手提品退稅。排隊恐誤登機就立即詢問地勤。',
  '接送預留到 08:55，領齊行李再聯絡司機。遇班機延誤也要同步通知。',
  '07:00 離店。咖啡候位超過 10 分就略過，14:40 前出發回票面站，改道就再提早。',
  '大雨直接去自然博物館。午餐排隊就順延莫札特出生地，晚餐時間不變。',
];
