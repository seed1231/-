// Editorial assessment of the published plans for first-time independent travellers.
export function tripRating(getCurrentDay) {
  const rain = getCurrentDay(15).plan === 23;
  const spa = getCurrentDay(12).plan === 22;
  const rows = [
    ['經典景點', 24, 25, '維也納、布達佩斯、布拉格與哈修塔特都保留。美泉宮以花園為主。'],
    ['停留深度', spa ? 22 : 23, 25, spa ? '布拉格連住五晚，其中一天到卡羅維瓦利。' : '布拉格連住五晚，庫倫洛夫住一晚，可安排晨拍。'],
    ['體驗多樣性', rain ? 17 : 19, 20, rain ? '改看自然博物館與莫札特出生地，少了國王湖與鹽礦。' : '溫泉、音樂會、遊船與鹽礦各有特色，場次須再確認。'],
    ['自由時間', spa ? 13 : 14, 15, spa ? '溫泉鎮當天要配合來回巴士。' : '可依體力刪減咖啡、購物與公園。'],
    ['新手便利性', rain ? 10 : 9, 15, rain ? '省去跨境公車，湖區仍要自行轉乘。' : '要自行拖箱、轉乘及核對船班，湖區有多段早起行程。'],
  ];
  return { rows, total: rows.reduce((sum, row) => sum + row[1], 0) };
}
