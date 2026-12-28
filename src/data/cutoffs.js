// Plan ids are zero-based. A target is the next checkpoint after switching.
function rule(id, slot, cutoff, title, action, leg, target, source = id) {
  return {id, slot, cutoff, title, action, leg, target, source};
}
export const cutoffs = {
  6: [
    rule('table','12:30','13:20','Cabrio 限桌','主餐未上先問出餐，無法按時吃完就請打包並結帳，14:30 離席，另留 20 分吃。點餐前先確認能打包或延桌至 15:10。12:45 沒位先問 Marumba，13:00 仍沒入座吃備餐。',['mich-cabrio','deak'],'14:30','pack'),
  ],
  13: [
    rule('bus','13:30','14:30','庫倫洛夫登塔','尚未入場就放棄館塔，保留庭院與斗篷橋。15:10 仍未到庭院就先安置行李，確認剩餘時間才進城堡。若改搭 10:45 備班，先通知 Faber、在車上用餐，14:06 下車後先安置行李。',['stay-c1','ck-castle'],'15:50'),
  ],
  14: [
    rule('beer','18:00','18:00','啤酒館','未安頓就取消 18:45 啤酒館，用已在 SPAR 買好的外帶。回房留 20 分吃，目標 19:45 前吃完。改搭鐵路就先在林茲吃。',['sbShop','stay-s1'],'19:45','room'),
  ],
  15: [
    rule('first','08:17','08:40','國王湖首船','08:40 是建議到棧橋時間。晚到先問船員能否搭原班，錯過原班不保證退換或補搭。09:10 前到才問 09:30 推估備船，不能搭就留岸邊。天晴路通才到 Malerwinkl 展望點，10:40 前原路折返。',['park','koenigssee-pier'],'09:30'),
    rule('earlyBus','12:25','12:41','840 早班','沒吃完或未就位就放棄 12:56，改看 13:26、13:56。午餐可移至鹽礦旁。',['park-back','salt'],'13:56'),
    rule('midBus','13:05','13:11','840 主班','未就位放棄 13:26，留在站牌等 13:56，不回湖邊。',['park-back','salt'],'13:56'),
    rule('mine','13:56','13:41','鹽礦報到','未就位就先聯絡鹽礦。若搭 14:56，車及找路合計晚 10 分尚餘 36 分報到，未計午餐。個人網購票不能退換，確定趕得上原場及回程才入內。',['salt','berchtesgaden-saltmine'],null),
    rule('earlyHome','16:30','18:07','840 早回','未到回程站就放棄 18:22，改等 19:22 最晚直達，先確認站牌方向。',['salt-back','s-back'],'19:22'),
    rule('home','19:22','19:07','晚班回房','核對 B305 往 Salzburg 方向。候車先吃備糧，正常回房泡麵，22:00 休息。',['s-back','s-home'],'22:00'),
  ],
  16: [
    rule('first','10:24','10:45','哈修塔特進村','未就位或滿船就放棄 11:00，改搭 12:00。14:40 沿湖往南，最晚 16:10 穿過工區往 Lahn，16:45 前就位搭 17:03 公車。',['hallstatt-bahnhof','hallstatt-markt'],'12:00'),
    rule('early150','17:50','18:14','150 主班','未吃完或未就位就放棄 18:24，改等 18:54。',['bad-back','s-back'],'19:24'),
    rule('next150','18:24','18:44','150 備班','仍未就位就等 19:24。19:14 尚未就位就查 19:54。',['bad-back','s-back'],'19:24'),
  ],
  17: [
    rule('first','12:15','13:15','聖沃夫岡湖船','未就位放棄 13:30，改搭 15:00，先核對船位。晚船下船直往 Markt。風大、停航或 13:50 未下山就從聖吉爾根搭 150 直返，查 15:04／15:34／16:04。',['gilgen-pier','gilgen-back'],'15:00'),
    rule('dinner','17:34','18:01','Strobl 晚餐','吃完且已在 B 站才搭車。18:01 前搭主班 18:11，18:31 前搭備班 18:41，19:01 前搭 19:11，19:30 前搭 19:40。',['troop','strobl-back'],'19:40','fullBackup'),
    rule('home','18:41','18:31','150 回程','未就位改搭 19:11，取消採買，休息改為 21:00。19:01 還沒吃完就等 19:40，19:30 前就位。',['strobl-back','s-back'],'21:00'),
  ],
  19: [
    rule('tram','07:28','07:40','18 路電車','先到先搭，07:28 優先，備 07:34，最晚建議搭 07:40，07:56 到西站，約 08:08 到月台。再晚先查 09:18 直達車。',['wien-hbf','wien-west'],null),
    rule('abbey','10:00','11:30','離開修道院','搭 08:18 主班才在 11:30 離院，12:10 岸上午餐，12:45 報到。若搭 09:18 備班，改 12:00 離院、12:30 到碼頭，依票面先報到，正常 13:00 吃完。12:45 未核票完或用餐也延誤且已過 12:35 就改買船餐。',['melk-abbey','melk-pier'],null),
  ],
  20: [
    rule('station','09:00','09:05','託運品退稅','未取得登機證、還沒到 T3 或需排隊就放棄 DEV，09:20 停辦。直接去人工櫃檯。',['wien-hbf','vie-airport'],'11:30','direct'),
    rule('counter','09:30','10:10','人工託運','仍未交運立即找地勤。09:30 看 BR66 螢幕並找地勤，交運後直往安檢出境，不購物。11:30 人工服務截止，目標在此之前已到登機門，依登機證提前。',['wien-hbf','vie-airport'],'11:30'),
  ],
};

// Walking and shopping checkpoints do not represent missed departures in the delay simulation.
const localStops = {
  2: [
    ['16:20', '購物街結帳', '預留 10 分，16:30 到 U3 入口。長隊就放棄排隊。', 'maria', 'neubau-u3'],
    ['17:20', '晚餐候位', '未入座改附近外帶，在場外吃完。18:55 出發，19:20 到金色大廳。', 'meal-v2', 'musikverein'],
  ],
  3: [
    ['09:00', '納許市場', '最晚現在離開東端，步行往 Oper 搭 D 路。', 'naschmarkt', 'oper-tram'],
    ['15:30', '圖書館入場', '仍未入場就改看外觀，從 Josefsplatz 步行去歌劇院。', 'library', 'staatsoper'],
    ['15:35', 'STEFFL 備案', '出館晚於此時就直接去歌劇院。準時才繞店，16:00 前離店。', 'library', 'staatsoper'],
    ['20:20', '廣場拍照結束', '前往 Rathaus 站，20:36 搭 U2 到 Karlsplatz 轉 U1 回中央站。', 'vienna-rathaus', 'stay-v1-end'],
  ],
  6: [['15:15', '回飯店休息', '尚未離席、換店或 M2 停駛就留在市中心，17:05 從 Deák 往碼頭。', 'mich-cabrio', 'deak']],
  4: [['14:35', '中央市場', '還沒寄妥大箱就略過市場，先查往鏈橋的路線。16:35 離橋，晚到就省 Pichler。', 'stay-b1', 'chain-bridge']],
  7: [['09:45', '週日市集', '離開市集，會堂只拍外觀。到 Tesco 買好明天的車餐，10:50 去找月台。', 'szimpla-kert', 'dohany-synagogue']],
  9: [['15:00', '斯拉夫島', '還沒休息或遇雨就留在河岸，不進島。', 'narodni-divadlo', 'slavonic-island']],
  10: [['10:40', '交接人潮', '預期擁擠或下雨先省舊皇宮入內，現在往黃金巷，10:50–11:20 逛完折返。', 'old-palace', 'golden-lane']],
  11: [['10:50', '高堡下坡', '若 17 號改道或下坡濕滑就先往 Alma。', 'vysehrad', 'meal-p4'], ['14:15', '國家博物館外觀', '還沒離席或工區繞路就直接去老城，保留 16:00 報時。', 'meal-p4', 'old-town-sq']],
  13: [['15:50', '回原寄物點', '先取箱再回 Faber 入住。若寄物處約了更早取件，以約定時間為準。17:25 前往 Depo。', 'cloak-bridge', 'ck-checkin']],
  14: [['14:15', '離開林茲站內 SPAR', '沒買齊就在薩爾茲堡補，保留找月台及裝箱時間。', 'linz', 'linz-hbf'], ['17:15', '車站採買', '還在站內就取消啤酒館，帶備餐步行回 Modus。若改走鐵路，先在林茲吃晚餐。', 'sbShop', 'stay-s1']],
  15: [['16:15', '鹽礦坑道入口', '16:30 場次提前 15 分報到。個人網購票不能退換。', 'salt', 'berchtesgaden-saltmine']],
  16: [['16:10', '湖畔往 Lahn', '14:40 開始往南逛。最晚現在直走，包含施工繞路及找站留 35 分，16:45 前到站。', 'hall-square', 'lahn-bus']],
  17: [['18:31', 'Strobl B 站', '尚未吃完或未就位就不追 18:41。19:01 前到站搭 19:11，19:30 前到站搭 19:40。', 'strobl-back', 's-back']],
  18: [
    ['11:35', '老城折返', '自備餐且車站寄箱，通行正常 11:35 走 Mozartsteg。若繞行則 11:25 從 Residenzplatz 經 Staatsbrücke 走，飯店寄箱或買餐 11:15 走。12:15 午餐，吃滿 20 分再取箱。', 'mozartplatz', 'salz-pickup'],
    ['13:00', '取箱後採買', '這時才拿到箱子就略過採買。到維也納中央站再買，取消公園。', 'salz-pickup', 'sbShop'],
  ],
};

export function routeCheckpoints(plan) {
  const stops = (localStops[plan] ?? []).map(([cutoff, title, action, from, to]) => ({
    id: 'stop-' + cutoff, cutoff, title, action, leg: [from, to],
  }));
  return [...(cutoffs[plan] ?? []), ...stops].sort((a,b) => a.cutoff.localeCompare(b.cutoff));
}
