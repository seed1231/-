// Editorial assessment of the published plans for first-time independent travellers.
export function tripRating(getCurrentDay) {
  const rain = getCurrentDay(15).plan === 23;
  const spa = getCurrentDay(12).plan === 22;
  const cruise = [16,17].some(i => getCurrentDay(i).plan === 17);
  const rows = [
    ['經典景點', 25, 25, '維也納、布達佩斯、布拉格與哈修塔特都保留。美泉宮短版搭配凱旋門坡頂。'],
    ['停留深度', spa ? 24 : 25, 25, spa ? '布拉格連住五晚，其中一天到卡羅維瓦利。' : '美泉宮從皇室大廳走到凱旋門坡頂，留時間看全景、吃輕食。'],
    ['體驗多樣性', rain ? 18 : 20, 20, rain ? '改看自然博物館與莫札特出生地，少了國王湖與鹽礦。' : cruise ? '保留十二角峰纜車、聖沃夫岡湖與瓦豪河谷兩段遊船。' : '保留十二角峰纜車、湖畔散步與瓦豪遊船。'],
    ['自由時間', spa ? 14 : 15, 15, spa ? '溫泉鎮當天要配合來回巴士。' : '布拉格市區日與回維也納當天留時間休息。'],
    ['新手便利性', rain ? 11 : 10, 15, rain ? '省去跨境公車，湖區仍要自行轉乘。' : '瓦豪直航減少換車，仍須拖箱、核對船班。旅拍後坐看河景，湖區先備餐，鹽礦 16:30 已開賣未訂。'],
  ];
  return { rows, total: rows.reduce((sum, row) => sum + row[1], 0) };
}
