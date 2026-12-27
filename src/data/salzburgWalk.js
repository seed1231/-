import { sources as s } from './serviceSources.js';

export const salzburgSources = [
  ['官方步行市圖 PDF', s.salzburgMap], ['旅遊中心與電話', s.salzburgInfo], ['公車改道公告', s.salzburgTraffic],
  ['馬卡特廣場工程', s.makartProject], ['馬卡特廣場開工公告', s.makartWorks],
  ['莫札特廣場第二期公告', s.mozartPhase], ['莫札特廣場工程', s.mozartWorks],
];

// The city publishes work phases, not a guaranteed walking corridor on May 13.
export const bridgeName = '馬卡特橋 Marko-Feingold-Steg（舊稱 Makartsteg）';
export const gardenWalk = '09:15 從花園南側依行人指標步行至 Marko-Feingold-Steg，09:25–09:30 抵橋。';
export const squareWorks = 'Makartplatz 地下管線工程自 2026/9/1 分區施工，廣場段預計 2027 年初開始，整體工程預計至 2029 年 7 月。涉及 Schwarzstraße 等鄰街，站牌可能短距離移位。廣場施工不代表馬卡特橋封閉。';
export const mozartWorks = 'Mozartplatz 自 2026 年春分區整修，預計至 2028 年夏。工程範圍含往 Rudolfskai、Kaigasse 的通道。5/13 圍欄位置與 Mozartsteg 入口通行狀況待現場確認。';
export const gardenBypass = '南側通道不通時，從花園西側往 Müllner Steg，留在花園這岸，不過橋。沿 Elisabethkai 向老城走，到 Marko-Feingold-Steg 再過河。縮短河岸拍照，維持 09:45 逛 Getreidegasse。';
export const stationWalk = '從 Mozartplatz 經 Mozartsteg 過河，沿右岸往下游，經 Mirabellplatz、Rainerstraße 回 Salzburg Hbf，步行估 35–40 分。';
export const stationBypass = '若雕像或往 Mozartsteg 的通道受阻，留在 Residenzplatz 拍噴泉。車站寄箱且自備餐，預期繞路就 11:25 出發，經 Alter Markt、Rathausplatz 到 Staatsbrücke 過河。若右岸 Makartplatz 也受阻，從 Platzl 經 Linzer Gasse、Bergstraße 往 Mirabellplatz，再沿 Rainerstraße 回站。12:15 午餐，12:50 前取好箱。';
export const walkHelp = '繞行為依官方市圖規劃的步行建議，現場改道牌優先。可洽 Mozartplatz 5 旅遊中心（+43 662 88987 330）。';

function walk(origin, destination, stops) {
  const city = name => name + ', Salzburg';
  const params = new URLSearchParams({
    api: '1', travelmode: 'walking', origin, destination: city(destination),
    waypoints: stops.map(city).join('|'),
  });
  return 'https://www.google.com/maps/dir/?' + params;
}

export const returnWalk = walk('Mozartplatz Salzburg', 'Salzburg Hauptbahnhof', ['Mozartsteg', 'Mirabellplatz']);
export const gardenDetour = walk('Mirabellgarten, Salzburg', 'Marko-Feingold-Steg', ['Bernhard-Paumgartner-Weg', 'Friedrich-Gehmacher-Straße']);
export const squareDetour = walk('Residenzplatz, Salzburg', 'Salzburg Hauptbahnhof', ['Alter Markt', 'Staatsbrücke', 'Bergstraße']);
export const walkLinks = [
  { name: '準時版 · 經 Mozartsteg 回總站', url: returnWalk },
  { name: '花園南側受阻 · 從西側走到馬卡特橋', url: gardenDetour },
  { name: '莫札特廣場受阻 · 從主教宮廣場經 Staatsbrücke 回總站', url: squareDetour },
];
