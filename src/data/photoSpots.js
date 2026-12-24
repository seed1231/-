// 中歐 22 日行程專屬「旅拍・Vlog・明信片機位・拍攝提醒」標註資料庫
// 鍵值格式：`${dayId}|${time}`（與 tripData.js HOURLY 完全對齊）
// 凡標註「旅拍首選」者皆附實景參考照（photo）、精準機位（spot）與 Google Maps 機位座標（mapQuery）

export const PHOTO_TAG_META = {
  '旅拍首選': { cls: 'is-portrait', icon: 'camera' },
  'Vlog 必錄': { cls: 'is-vlog', icon: 'video' },
  '空景晨光': { cls: 'is-golden', icon: 'sun' },
  '明信片機位': { cls: 'is-postcard', icon: 'frame' },
  '藍調夜景': { cls: 'is-night', icon: 'moon' },
  '拍攝注意': { cls: 'is-caution', icon: 'warning' },
};

export const SLOT_PHOTO_GUIDES = {
  "2027-04-26|12:25": {
    "tags": [
      "Vlog 必錄",
      "明信片機位"
    ],
    "tip": "站格拉本大街轉角用廣角仰拍彩瓦尖塔，錄教堂鐘聲當「抵達維也納」Vlog 開場轉場。"
  },
  "2027-04-26|12:45": {
    "tags": [
      "Vlog 必錄"
    ],
    "tip": "早到才拍 STEFFL 櫥窗，13:00 往午餐店走。"
  },
  "2027-04-26|14:35": {
    "tags": [
      "旅拍首選"
    ],
    "photo": "./images/photospots/heldenplatz.jpg",
    "spot": "英雄廣場中央歐根親王雕像前草坪，面朝新霍夫堡弧形柱廊（焦段 24–50mm）",
    "mapQuery": "48.2063,16.3634",
    "tip": "英雄廣場弧形柱廊與大草坪人少又好構圖，適合拍歐風大衣走路回眸照。"
  },
  "2027-04-27|10:50": {
    "tags": [
      "旅拍首選",
      "明信片機位"
    ],
    "photo": "./images/vienna.webp",
    "spot": "美泉宮南側花壇中軸步道（焦段 35–85mm，上午順光）",
    "mapQuery": "48.1818,16.3106",
    "tip": "美泉宮「特蕾莎黃」宮牆配對稱碎石樹籬超顯白，上午順光拍雙人全身與牽手背影絕美。"
  },
  "2027-04-27|11:35": {
    "tags": [
      "旅拍首選",
      "明信片機位"
    ],
    "spot": "凱旋門坡頂・面向美泉宮",
    "mapQuery": "Gloriette Schönbrunn, Vienna",
    "tip": "從坡頂沿花園中軸拍下宮殿與市景，雨天留在平地拍花壇。"
  },
  "2027-04-27|14:10": {
    "tags": [
      "Vlog 必錄"
    ],
    "tip": "納許市場色彩繽紛的香料、橄欖與水果攤位超適合收環境音與第一人稱邊走邊吃 Vlog。"
  },
  "2027-04-27|19:30": {
    "tags": [
      "藍調夜景",
      "明信片機位"
    ],
    "tip": "市政廳廣場點燈後哥德尖塔超華麗，日落後 20 分鐘天色深藍時拍人像與建築最立體。"
  },
  "2027-04-28|10:00": {
    "tags": [
      "旅拍首選",
      "明信片機位"
    ],
    "photo": "./images/belvedere.jpg",
    "spot": "上美景宮南側「鏡面水池」南緣正中央，蹲低貼水面 20cm 仰拍對稱倒影",
    "mapQuery": "48.1904,16.3808",
    "tip": "上美景宮鏡面水池蹲低貼近水面拍宮殿完美對稱倒影，穿淺色或大地色大衣最出片！"
  },
  "2027-04-28|13:55": {
    "tags": [
      "明信片機位"
    ],
    "tip": "拍歌劇院立面後直接前往圖書館。"
  },
  "2027-04-28|16:05": {
    "tags": [
      "明信片機位"
    ],
    "tip": "卡爾教堂前水池同樣可拍巴洛克圓頂倒影，傍晚斜陽映在銅綠屋頂層次感極強。"
  },
  "2027-04-28|19:00": {
    "tags": [
      "Vlog 必錄",
      "拍攝注意"
    ],
    "tip": "開場前與中場休息可在大廳拍盛裝穿搭與金色雕塑；演出期間全場嚴禁錄影拍照，請收好手機。"
  },
  "2027-04-29|15:05": {
    "tags": [
      "Vlog 必錄"
    ],
    "tip": "上二樓欄杆俯拍百年鐵藝屋頂與成排紅椒吊串，錄市場叫賣與現炸 Lángos 超有旅行感。"
  },
  "2027-04-29|16:30": {
    "tags": [
      "Vlog 必錄",
      "明信片機位"
    ],
    "tip": "世界最美電車路線！選復古黃色 2 號電車「靠河側窗位」，錄列車滑過多瑙河與鏈橋的電影感畫面。"
  },
  "2027-04-29|17:15": {
    "tags": [
      "Vlog 必錄"
    ],
    "tip": "必錄 Pichler 現烤煙囪捲冒熱氣、擠滿濃郁開心果醬（Pistachio Cream）的療癒特寫鏡頭！"
  },
  "2027-04-29|20:00": {
    "tags": [
      "藍調夜景",
      "旅拍首選"
    ],
    "photo": "./images/days/day05_chain_bridge.jpg",
    "spot": "佩斯側 Széchenyi István tér 石欄杆南側 50m，一次框進鏈橋與亮燈布達城堡",
    "mapQuery": "47.4992,19.0462",
    "tip": "佩斯河岸拍對岸亮燈布達城堡與鏈橋光軌，帶小腳架或靠石欄長曝人像超浪漫。"
  },
  "2027-04-30|08:45": {
    "tags": [
      "Vlog 必錄",
      "拍攝注意"
    ],
    "tip": "鵝黃色新巴洛克露天溫泉池蒸氣飄渺超像電影場景；記得帶防水手機袋並避開拍攝其他泳客特寫。"
  },
  "2027-04-30|16:30": {
    "tags": [
      "明信片機位"
    ],
    "tip": "從人行道拍歌劇院正面，留意電車。"
  },
  "2027-05-01|07:00": {
    "tags": [
      "旅拍首選",
      "空景晨光"
    ],
    "photo": "./images/days/day07_fishermans_bastion.jpg",
    "spot": "漁人堡「下層免費迴廊」純白拱門（07:00 無人），人坐拱窗內以國會大廈為背景",
    "mapQuery": "47.5022,19.0348",
    "tip": "布達佩斯第一旅拍神位！07:00 抵達獨享純白拱門框住對岸國會大廈＋黃金順光，隨手拍都像婚紗大片。"
  },
  "2027-05-01|20:00": {
    "tags": [
      "藍調夜景",
      "Vlog 必錄"
    ],
    "tip": "遊船經過金碧輝煌的國會大廈正面是最震撼的 Vlog 高潮鏡頭，建議上甲板搶船頭右側位。"
  },
  "2027-05-02|15:25": {
    "tags": [
      "明信片機位"
    ],
    "tip": "先拍國會外觀，再搭 M2 到對岸拍全景。"
  },
  "2027-05-02|16:30": {
    "tags": [
      "明信片機位",
      "旅拍首選"
    ],
    "photo": "./images/budapest_danube.jpg",
    "spot": "布達岸 Batthyány tér 碼頭正北側石梯（下階至貼近河面），正對國會大廈圓頂中軸線",
    "mapQuery": "47.5068,19.0394",
    "tip": "對岸 Batthyány tér 河堤是拍「國會大廈完整對稱正面」的唯一黃金角度，午後順光超清晰！"
  },
  "2027-05-09|16:15": {
    "tags": [
      "旅拍首選",
      "明信片機位"
    ],
    "photo": "./images/days/day09_mirabell.jpg",
    "spot": "米拉貝爾花園北側「飛馬噴泉階梯正中央」，以 50–85mm 壓縮花壇與遠方要塞",
    "mapQuery": "47.8056,13.0419",
    "tip": "《真善美》取景地！站花園階梯中央拍「對稱花壇＋遠方霍亨薩爾茲堡要塞」經典軸線構圖。"
  },
  "2027-05-09|17:45": {
    "tags": [
      "Vlog 必錄"
    ],
    "tip": "Augustiner 修道院啤酒大廳自取陶杯、木桶直出拉霸與 2,400 席熱鬧氛圍，錄舉杯聲超有代入感！"
  },
  "2027-05-10|10:00": {
    "tags": [
      "Vlog 必錄",
      "明信片機位"
    ],
    "tip": "務必搶電動船「右側窗位」！錄船長吹響小號在山壁間迴盪的回音原音，是整趟最療癒 Vlog 片段。"
  },
  "2027-05-10|10:35": {
    "tags": [
      "旅拍首選",
      "明信片機位"
    ],
    "photo": "./images/koenigssee.jpg",
    "spot": "聖巴多羅買碼頭往南沿湖走 5 分至「半島礫石灘」，紅蔥頭教堂＋瓦茲曼東壁雪峰同框",
    "mapQuery": "47.5439,12.9726",
    "tip": "順湖畔步道走 5 分到碎石灘，拍「紅蔥頭教堂＋垂直阿爾卑斯雪峰＋翡翠湖面」經典明信片照！"
  },
  "2027-05-10|14:45": {
    "tags": [
      "Vlog 必錄",
      "拍攝注意"
    ],
    "tip": "入口換裝礦工連身服可在洞口先拍趣味合照；鹽礦坑道內部多數區域禁止自拍錄影（滑梯有官方拍）。"
  },
  "2027-05-11|11:00": {
    "tags": [
      "Vlog 必錄",
      "明信片機位"
    ],
    "tip": "渡船約 7 分鐘，從座位拍湖景。從湖心緩緩靠近童話木屋群的視角無可取代。"
  },
  "2027-05-11|11:30": {
    "tags": [
      "旅拍首選",
      "明信片機位"
    ],
    "photo": "./images/hallstatt.webp",
    "spot": "Gosaumühlstraße 67 號北側「Aussichtspunkt Hallstatt 經典明信片觀景台」護欄",
    "mapQuery": "47.5637,13.6499",
    "tip": "走至 Gosaumühlstraße 北側「經典明信片觀景台」拍 S 型湖灣與尖頂教堂，上午順光湖水最藍！"
  },
  "2027-05-11|14:00": {
    "tags": [
      "旅拍首選"
    ],
    "photo": "./images/photospots/hallstatt_lakefront.jpg",
    "spot": "Markt 碼頭旁看湖，不往南繞行",
    "mapQuery": "Hallstatt Markt Schiffstation",
    "tip": "午餐準時結束才在 Markt 碼頭旁拍湖景，14:00 直接回碼頭。"
  },
  "2027-05-12|10:39": {
    "tags": [
      "明信片機位",
      "空景晨光"
    ],
    "tip": "晴天從十二角峰山頂拍湖岸和山稜，能見度差就留在湖畔。"
  },
  "2027-05-12|16:05": {
    "tags": [
      "旅拍首選",
      "Vlog 必錄"
    ],
    "photo": "./images/photospots/st_wolfgang.jpg",
    "spot": "早船限定｜聖沃夫岡 Markt 碼頭與白馬飯店（Weisses Rössl）前彩繪木屋湖岸",
    "mapQuery": "47.7372,13.4480",
    "tip": "聖沃夫岡白馬飯店湖畔棧橋＋百年彩繪木屋超夢幻，16:05 結束拍攝返回站牌。晚到略過。"
  },
  "2027-05-08|15:00": {
    "tags": [
      "明信片機位",
      "Vlog 必錄"
    ],
    "tip": "彩繪塔色彩斑斕極具童話感，登塔可拍 360° 橘紅屋瓦海。"
  },
  "2027-05-08|16:00": {
    "tags": [
      "旅拍首選",
      "明信片機位"
    ],
    "photo": "./images/krumlov.webp",
    "spot": "穿過斗篷橋後「城堡第五中庭觀景圓洞牆（Vyhlídka）」，俯瞰馬蹄河彎＋紅屋頂全景",
    "mapQuery": "48.8124,14.3127",
    "tip": "穿過斗篷橋（Cloak Bridge）上城堡觀景牆，是俯瞰「伏爾塔瓦河馬蹄大彎＋橘色屋頂」的最經典機位！"
  },
  "2027-05-08|20:00": {
    "tags": [
      "藍調夜景"
    ],
    "tip": "一日遊團客散盡後小鎮瞬間靜謐，站拉賽尼基木橋（Lazebnický most）拍亮燈彩繪塔倒影超魔幻。"
  },
  "2027-05-09|07:00": {
    "tags": [
      "旅拍首選",
      "空景晨光"
    ],
    "photo": "./images/photospots/ck_morning_lane.jpg",
    "spot": "拉賽尼基木橋（Lazebnický most）中央＋Seminární zahrada 觀景露台（晨拍選一處）",
    "mapQuery": "48.8116,14.3150",
    "tip": "住一晚的獨家特權！只拍住宿附近，07:10 回房吃早餐，別趕著搬行李。"
  },
  "2027-05-04|06:15": {
    "tags": [
      "旅拍首選",
      "空景晨光"
    ],
    "photo": "./images/prague_charles_bridge.jpg",
    "spot": "查理大橋「老城橋塔拱門內」→ 橋中段聖約翰雕像（逆晨光）→ 小城橋塔下階梯＆坎帕島水車",
    "mapQuery": "50.0865,14.4114",
    "tip": "⭐ 全程最高規格黃金旅拍！趁 06:15 空無一人拍查理大橋巴洛克雕像、小城橋塔拱門與坎帕島水車晨霧。"
  },
  "2027-05-04|11:00": {
    "tags": [
      "旅拍首選"
    ],
    "photo": "./images/photospots/wallenstein_garden.jpg",
    "spot": "華倫斯坦花園 Sala Terrena 巴洛克三連拱門前，以山丘上聖維特大教堂為遠景背景",
    "mapQuery": "50.0899,14.4068",
    "tip": "華倫斯坦花園有白孔雀漫步、鐘乳石牆與鏡面鯉魚池，免費入場卻超像貴族莊園私房拍攝地！"
  },
  "2027-05-04|14:00": {
    "tags": [
      "Vlog 必錄"
    ],
    "tip": "全新玻璃車頂佩特任山纜車！站車頭透明窗前錄緩緩爬升俯瞰布拉格百塔屋頂的縮時 Vlog。"
  },
  "2027-05-04|15:45": {
    "tags": [
      "明信片機位",
      "旅拍首選"
    ],
    "photo": "./images/photospots/strahov_view.jpg",
    "spot": "斯特拉霍夫修道院旁「Great Strahov Vineyard 葡萄園石牆露台」（午後斜陽順光拍紅屋頂海）",
    "mapQuery": "50.0859,14.3914",
    "tip": "斯特拉霍夫葡萄園觀景台斜陽順光拍整片紅瓦老城，接著走下坡涅魯達瓦古街拍百年彩色家徽門牌。"
  },
  "2027-05-05|09:30": {
    "tags": [
      "明信片機位"
    ],
    "tip": "聖維特大教堂室內「慕夏彩繪玻璃」色彩極華麗；外部退至庭院角落用超廣角收錄哥德飛扶壁。"
  },
  "2027-05-05|11:30": {
    "tags": [
      "旅拍首選"
    ],
    "photo": "./images/photospots/golden_lane.jpg",
    "spot": "黃金巷第 19 號水藍小屋＆第 22 號卡夫卡粉藍門前（用 50mm 帶出彩色低矮屋簷景深）",
    "mapQuery": "50.0920,14.4042",
    "tip": "黃金巷低矮粉嫩彩色小屋超像繪本場景，門框取景拍半身復古穿搭很有電影感。"
  },
  "2027-05-05|15:00": {
    "tags": [
      "明信片機位"
    ],
    "tip": "南花園若有開放，沿步道拍老城紅屋頂。"
  },
  "2027-05-06|10:30": {
    "tags": [
      "旅拍首選",
      "明信片機位"
    ],
    "photo": "./images/photospots/vysehrad_view.jpg",
    "spot": "高堡西北側「聖馬丁城牆角樓觀景台（Vyhlídka na Vyšehradě）」，伏爾塔瓦河大橋群一覽無遺",
    "mapQuery": "50.0649,14.4158",
    "tip": "高堡城牆幾乎沒團客，能從南側居高臨下拍伏爾塔瓦河大橋群與遠方城堡，自然風吹髮超好拍。"
  },
  "2027-05-06|15:30": {
    "tags": [
      "Vlog 必錄"
    ],
    "tip": "提早 5 分鐘卡位天文鐘下方，錄整點 12 使徒木偶現身＋塔樓號角手吹奏的招牌瞬間。"
  },
  "2027-05-06|20:55": {
    "tags": [
      "藍調夜景",
      "明信片機位"
    ],
    "tip": "十字軍廣場（Křižovnické náměstí）一次將老城橋塔、查理大橋與亮燈布拉格城堡收進同框！"
  },
  "2027-05-07|09:30": {
    "tags": [
      "旅拍首選",
      "空景晨光"
    ],
    "photo": "./images/photospots/novy_svet.jpg",
    "spot": "Nový Svět 街 1 號金梨小屋轉角往 11 號斜坡石牆（09:30 晨光斜射石板路零遊客）",
    "mapQuery": "50.0906,14.3911",
    "tip": "布拉格最私房童話巷 Nový Svět！石板坡道＋奶油色低矮老宅幾乎零遊客，拍膠片感散步寫真一流。"
  },
  "2027-05-07|18:00": {
    "tags": [
      "Vlog 必錄",
      "明信片機位"
    ],
    "tip": "帝國咖啡廳 1914 百年馬賽克磁磚穹頂極致奢華，拍端上小牛頰餐點與大廳環景為布拉格寫下完美收尾。"
  },
  "2027-05-14|09:15": {
    "tags": [
      "明信片機位"
    ],
    "tip": "梅爾克修道院耀眼鵝黃巴洛克立面，上午順光拍出阿爾卑斯山谷最美修道院剪影。"
  },
  "2027-05-14|13:50": {
    "tags": [
      "明信片機位"
    ],
    "tip": "船上拍葡萄園和杜倫施坦藍塔，坐到 Krems/Stein。"
  },
  "ALT_SALZBURG|09:30": {
    "tags": [
      "旅拍首選",
      "明信片機位"
    ],
    "photo": "./images/days/day09_mirabell.jpg",
    "spot": "米拉貝爾花園北側「飛馬噴泉階梯正中央」，對稱花壇＋遠方要塞中軸線",
    "mapQuery": "47.8056,13.0419",
    "tip": "米拉貝爾花園對稱花壇與城堡中軸線，上午光線柔和最容易拍出經典合照。"
  },
  "KARLOVY_VARY|11:00": {
    "tags": [
      "旅拍首選",
      "Vlog 必錄"
    ],
    "photo": "./images/karlovy-vary.jpg",
    "spot": "磨坊溫泉迴廊（Mlýnská kolonáda）新文藝復興石柱長廊＆白色雕花市場迴廊",
    "mapQuery": "50.2252,12.8825",
    "tip": "手持造型溫泉杯在白色雕花「市場溫泉迴廊」與「磨坊石柱迴廊」邊散步邊喝溫泉水，復古感滿分！"
  },
  "2027-04-30|14:20": {
    "tags": [
      "旅拍首選"
    ],
    "photo": "./images/photospots/vajdahunyad.jpg",
    "spot": "城市公園湖畔南岸步道（Zielinski 橋旁）拍城堡尖塔倒影＋入口石橋側拍",
    "mapQuery": "47.5150,19.0823",
    "tip": "沃伊達奇城堡護城河石橋＋童話尖塔幾乎沒觀光團，構圖乾淨超適合拍雙人散步照。"
  }
};

export function getSlotPhotoGuide(dayId, time, { isAltSalzburg = false, isKarlovyVary = false } = {}) {
  if (isAltSalzburg && SLOT_PHOTO_GUIDES[`ALT_SALZBURG|${time}`]) {
    return SLOT_PHOTO_GUIDES[`ALT_SALZBURG|${time}`];
  }
  if (isKarlovyVary && SLOT_PHOTO_GUIDES[`KARLOVY_VARY|${time}`]) {
    return SLOT_PHOTO_GUIDES[`KARLOVY_VARY|${time}`];
  }
  if (isAltSalzburg || isKarlovyVary) return null;
  return SLOT_PHOTO_GUIDES[`${dayId}|${time}`] || null;
}

export function getDayPhotoSummary(dayId, schedule = [], opts = {}) {
  let count = 0;
  let hasPortrait = false;
  let hasVlog = false;
  schedule.forEach((slot) => {
    const g = getSlotPhotoGuide(dayId, slot.time, opts);
    if (!g) return;
    count++;
    if (g.tags.includes('旅拍首選')) hasPortrait = true;
    if (g.tags.includes('Vlog 必錄')) hasVlog = true;
  });
  return { count, hasPortrait, hasVlog };
}
