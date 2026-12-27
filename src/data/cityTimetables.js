// Same-weekday samples only. Times are local, truncated to the minute.
export const cityFeeds = {
  BKK: {
    name: '布達佩斯 BKK', through: '2027-02-01',
    source: 'https://opendata.bkk.hu/data-sources', planner: 'https://go.bkk.hu/',
    note: 'BKK 每隔數日更新。12/27 版涵蓋 12/25–2/1。若維持約五週的範圍，3 月下旬可能陸續查到，春季尚無固定公布日。建議 3/25、4/22 和搭車前晚查 BudapestGO，留意 5/1 勞動節與週日改道。',
  },
  PID: {
    name: '布拉格 PID', through: '2027-01-09',
    source: 'https://pid.cz/en/opendata/', planner: 'https://pid.cz/en/',
    note: '市區資料每日更新，至少涵蓋 14 天。本次到 1/9，五月資料只有鐵路。含產檔當日推算，4/20–25 逐日查 5/3–8，搭車前晚複查。5/8 另查假日改道及電梯。',
  },
};

const samples = {
  4: [
    {"day": 5, "route": "公車 8E｜Keleti pályaudvar M → Blaha Lujza tér M", "date": "2027-01-07", "times": "12:42→12:45、12:52→12:55、13:02→13:05", "note": "大箱優先。F01314 往 Kelenföld vasútállomás M，一站到 F01166。先購票或啟用 72 小時票。", "city": "BKK"},
    {"day": 5, "route": "公車 7｜Keleti pályaudvar M → Blaha Lujza tér M", "date": "2027-01-07", "times": "12:43→12:46、12:53→12:56、13:03→13:06", "note": "與 8E 先到先搭。F01314 往 Albertfalva vasútállomás，經 Huszár utca 共兩站到 F01166。", "city": "BKK"},
    {"day": 5, "route": "地鐵 M2｜Keleti pályaudvar → Blaha Lujza tér", "date": "2027-01-07", "times": "12:45→12:47、12:50→12:52、12:55→12:56", "note": "往 Déli pályaudvar。輕裝備案。兩站皆非全程無階梯，大箱優先搭街面 8E 或 7。", "city": "BKK"},
    {"day": 5, "route": "電車 4｜Blaha Lujza tér M → Rákóczi tér M", "date": "2027-01-07", "times": "13:50→13:51、13:55→13:56、14:00→14:01", "note": "往 Újbuda-központ M。選去市場。4、6 號先到先搭，下一站轉 M4。", "city": "BKK"},
    {"day": 5, "route": "電車 6｜Blaha Lujza tér M → Rákóczi tér M", "date": "2027-01-07", "times": "13:48→13:49、13:53→13:54、13:58→13:59", "note": "往 Móricz Zsigmond körtér M。選去市場。與 4 號擇一，預留走到地下月台的時間。", "city": "BKK"},
    {"day": 5, "route": "地鐵 M4｜Rákóczi tér → Fővám tér", "date": "2027-01-07", "times": "13:58→14:01、14:02→14:05、14:06→14:09", "note": "往 Kelenföld vasútállomás。選去市場。轉乘抓約 8–10 分，出站步行到市場。", "city": "BKK"},
    {"day": 5, "route": "電車 2｜Fővám tér M → Széchenyi István tér", "date": "2027-01-07", "times": "15:43→15:49、15:48→15:54、15:53→15:59", "note": "往 Jászai Mari tér。15:40 離開市場。佩斯端拍鏈橋，延誤先略過 Pichler。", "city": "BKK"},
    {"day": 5, "route": "地鐵 M2｜Deák Ferenc tér → Blaha Lujza tér", "date": "2027-01-07", "times": "16:58→17:01、17:00→17:03、17:03→17:06", "note": "往 Örs vezér tere。從鏈橋直接去 SPAR 才搭，略過 Pichler。", "city": "BKK"},
    {"day": 5, "route": "地鐵 M2｜Blaha Lujza tér → Deák Ferenc tér", "date": "2027-01-07", "times": "20:07→20:10、20:12→20:15、20:17→20:20", "note": "往 Déli pályaudvar。選去河岸。20:00 安頓好才出發，出站步行到 Vigadó tér。", "city": "BKK"},
    {"day": 5, "route": "地鐵 M2｜Deák Ferenc tér → Blaha Lujza tér", "date": "2027-01-07", "times": "21:00→21:03、21:05→21:08、21:10→21:13", "note": "往 Örs vezér tere。選去河岸的回程。含步行，21:30 前回住宿。", "city": "BKK"},
  ],
  5: [
    {"day": 6, "route": "地鐵 M2｜Blaha Lujza tér → Deák Ferenc tér", "date": "2027-01-08", "times": "08:02→08:05、08:05→08:08、08:07→08:10", "note": "往 Déli pályaudvar。07:55 離店，轉 M1 預留約 10 分。", "city": "BKK"},
    {"day": 6, "route": "地鐵 M1｜Deák Ferenc tér → Széchenyi fürdő", "date": "2027-01-08", "times": "08:15→08:24、08:17→08:27、08:20→08:29", "note": "往 Mexikói út。出站再找浴場入口，以 08:45 到為目標。", "city": "BKK"},
    {"day": 6, "route": "地鐵 M1｜Hősök tere → Opera", "date": "2027-01-08", "times": "15:52→15:57、15:54→15:59、15:57→16:02", "note": "往 Vörösmarty tér。15:50 離開英雄廣場，往市中心看歌劇院外觀。", "city": "BKK"},
  ],
  6: [
    {"day": 7, "route": "地鐵 M2｜Blaha Lujza tér → Széll Kálmán tér", "date": "2027-01-16", "times": "06:47→06:55、06:52→07:00、06:57→07:05", "note": "往 Déli pályaudvar。5/1 假日另查。06:40 離店，下車上街找 16 或 16A。", "city": "BKK"},
    {"day": 7, "route": "公車 16｜Széll Kálmán tér M → Szentháromság tér", "date": "2027-01-16", "times": "07:02→07:06、07:13→07:17、07:20→07:24", "note": "往 Budai Vár ► Deák Ferenc tér M。往漁人堡，16、16A 先到先搭。5/1 另查。", "city": "BKK"},
    {"day": 7, "route": "公車 16A｜Széll Kálmán tér M → Szentháromság tér", "date": "2027-01-16", "times": "06:58→07:02、07:08→07:12、07:24→07:28", "note": "往 Budai Vár (Dísz tér)。往漁人堡，與 16 擇一。5/1 另查。", "city": "BKK"},
    {"day": 7, "route": "地鐵 M2｜Blaha Lujza tér → Széll Kálmán tér", "date": "2027-01-16", "times": "07:07→07:15、07:12→07:20、07:17→07:25", "note": "往 Déli pályaudvar。若選 07:00 出門，查後班 16 或 16A。5/1 假日另查。", "city": "BKK"},
    {"day": 7, "route": "電車 4｜Blaha Lujza tér M → Széll Kálmán tér M", "date": "2027-01-16", "times": "06:39→06:56、06:49→07:06、06:59→07:16", "note": "往 Széll Kálmán tér M。M2 西段停駛才改搭 4 或 6，轉公車仍須留時間。", "city": "BKK"},
    {"day": 7, "route": "電車 6｜Blaha Lujza tér M → Széll Kálmán tér M", "date": "2027-01-16", "times": "06:44→07:01、06:54→07:11、07:04→07:21", "note": "往 Széll Kálmán tér M。M2 西段停駛才搭，與 4 號擇一。", "city": "BKK"},
    {"day": 7, "route": "公車 16｜Széll Kálmán tér M → Szentháromság tér", "date": "2027-01-16", "times": "07:20→07:24、07:28→07:32、07:35→07:39", "note": "往 Budai Vár ► Deák Ferenc tér M。電車備案或 07:00 出門的上山接駁。錯過就等下一班，縮短拍照。", "city": "BKK"},
    {"day": 7, "route": "公車 16A｜Széll Kálmán tér M → Szentháromság tér", "date": "2027-01-16", "times": "07:08→07:12、07:24→07:28、07:31→07:35", "note": "往 Budai Vár (Dísz tér)。電車備案或 07:00 出門的上山接駁，與 16 擇一。", "city": "BKK"},
    {"day": 7, "route": "公車 16｜Dísz tér → Deák Ferenc tér M", "date": "2027-01-16", "times": "11:19→11:33、11:26→11:40、11:34→11:48", "note": "往 Deák Ferenc tér M。11:15 到站，不追車。只有 16 過河，表列第一個同名站，建議多坐約 2 分至終點。10:40 先查改道，異常提早離堡。", "city": "BKK"},
    {"day": 7, "route": "公車 16｜Dísz tér → Széll Kálmán tér M", "date": "2027-01-16", "times": "11:03→11:07、11:10→11:15、11:18→11:23", "note": "往 Széll Kálmán tér M。鏈橋方向改道時折返，先查西段 M2 有無行駛。", "city": "BKK"},
    {"day": 7, "route": "公車 16A｜Dísz tér → Széll Kálmán tér M", "date": "2027-01-16", "times": "10:59→11:03、11:15→11:20、11:23→11:28", "note": "往 Széll Kálmán tér M。折返備案，16A 不過河，要轉 M2。", "city": "BKK"},
    {"day": 7, "route": "地鐵 M2｜Széll Kálmán tér → Deák Ferenc tér", "date": "2027-01-16", "times": "11:24→11:30、11:29→11:35、11:34→11:40", "note": "往 Örs vezér tere。折返轉乘，僅限 M2 正常。出站另留約 12 分找 Cabrio。", "city": "BKK"},
    {"day": 7, "route": "地鐵 M2｜Blaha Lujza tér → Deák Ferenc tér", "date": "2027-01-16", "times": "16:32→16:35、16:37→16:40、16:42→16:45", "note": "往 Déli pályaudvar。若午餐後有回房，16:15 離開飯店，出站步行至 7 號碼頭。5/1 假日另查。", "city": "BKK"},
    {"day": 7, "route": "地鐵 M2｜Deák Ferenc tér → Blaha Lujza tér", "date": "2027-01-16", "times": "21:20→21:23、21:30→21:33、21:40→21:43", "note": "往 Örs vezér tere。20:00 夜航散場走回 Deák。5/1 晚間分班待查。", "city": "BKK"},
    {"day": 7, "route": "地鐵 M2｜Deák Ferenc tér → Blaha Lujza tér", "date": "2027-01-16", "times": "21:40→21:43、21:50→21:53、22:00→22:03", "note": "往 Örs vezér tere。改搭 20:20 夜航的回程參考，須先確認船位。", "city": "BKK"},
    {"day": 7, "route": "地鐵 M2｜Deák Ferenc tér → Blaha Lujza tér", "date": "2027-01-16", "times": "22:00→22:03、22:10→22:13、22:20→22:23", "note": "往 Örs vezér tere。改搭 20:40 夜航的回程參考，須先確認船位。", "city": "BKK"},
    {"day": 7, "route": "地鐵 M2｜Deák Ferenc tér → Blaha Lujza tér", "date": "2027-01-16", "times": "22:20→22:23、22:30→22:33、22:40→22:43", "note": "往 Örs vezér tere。改搭 21:00 夜航的回程參考，另查假日末班。", "city": "BKK"},
  ],
  7: [
    {"day": 8, "route": "地鐵 M2｜Astoria → Kossuth Lajos tér", "date": "2027-01-17", "times": "10:58→11:02、11:03→11:07、11:08→11:12", "note": "往 Déli pályaudvar。10:45 離開 Tesco，10:50 到站。下車後步行至午餐地點。", "city": "BKK"},
    {"day": 8, "route": "地鐵 M2｜Kossuth Lajos tér → Batthyány tér", "date": "2027-01-17", "times": "16:27→16:28、16:32→16:33、16:37→16:38", "note": "往 Déli pályaudvar。16:20 離開國會，走到月台抓 7 分。先確認 72 小時票效期。", "city": "BKK"},
    {"day": 8, "route": "地鐵 M2｜Batthyány tér → Deák Ferenc tér", "date": "2027-01-17", "times": "17:06→17:10、17:11→17:15、17:16→17:20", "note": "往 Örs vezér tere。17:05 往月台走，目標 17:15 前上車，來不及就搭下一班，另備回程車票，出站步行去 Király 39。", "city": "BKK"},
  ],
  8: [
    {"day": 9, "route": "電車 4｜Blaha Lujza tér M → Nyugati pályaudvar M", "date": "2027-01-18", "times": "08:14→08:20、08:18→08:24、08:22→08:28", "note": "往 Széll Kálmán tér M。08:05 離店，拖箱上車。改道提前至 07:45，另查當日班次。4、6 先到先搭，去西站搭 09:30 火車。", "city": "BKK"},
    {"day": 9, "route": "電車 6｜Blaha Lujza tér M → Nyugati pályaudvar M", "date": "2027-01-18", "times": "08:16→08:22、08:20→08:26、08:24→08:30", "note": "往 Széll Kálmán tér M。與 4 號擇一，下車再留 25 分找月台及車廂。", "city": "BKK"},
    {"day": 9, "route": "地鐵 C｜Hlavní nádraží → I. P. Pavlova", "date": "2027-01-04", "times": "16:40→16:43、16:43→16:45、16:45→16:47", "note": "往 Háje。16:23 抵國鐵站，辦好車票再下月台。", "city": "PID"},
    {"day": 9, "route": "地鐵 C｜Hlavní nádraží → I. P. Pavlova", "date": "2027-01-04", "times": "18:41→18:43、18:43→18:46、18:46→18:49", "note": "往 Kačerov／Háje。備案 RJ 276 抵達後，先回飯店。", "city": "PID"},
    {"day": 9, "route": "地鐵 C｜Hlavní nádraží → I. P. Pavlova", "date": "2027-01-04", "times": "20:38→20:40、20:44→20:46、20:50→20:52", "note": "往 Háje。備案 RJ 274 抵達後，取消採買。", "city": "PID"},
  ],
  9: [
    {"day": 10, "route": "電車 22｜Malostranské náměstí → Národní divadlo", "date": "2027-01-05", "times": "14:05→14:11、14:10→14:16、14:15→14:21", "note": "往 Zahradní Město／Nádraží Hostivař。樣本 A 站牌上、A 站牌下。午餐後由小城搭車過河。", "city": "PID"},
    {"day": 10, "route": "電車 9｜Národní divadlo → Václavské náměstí", "date": "2027-01-05", "times": "16:22→16:28、16:26→16:32、16:30→16:36", "note": "往 Spojovací。樣本 A 站牌上、B 站牌下。往晚餐的步行替代，先核施工。", "city": "PID"},
    {"day": 10, "route": "地鐵 C｜Muzeum → I. P. Pavlova", "date": "2027-01-05", "times": "18:47→18:49、18:50→18:51、18:53→18:54", "note": "往 Kačerov／Háje。晚餐後可步行，或搭一站。", "city": "PID"},
    {"day": 10, "route": "地鐵 C｜Muzeum → I. P. Pavlova", "date": "2027-01-05", "times": "19:46→19:47、19:50→19:51、19:55→19:56", "note": "往 Háje。較晚從餐廳回飯店。", "city": "PID"},
  ],
  10: [
    {"day": 11, "route": "電車 22｜I. P. Pavlova → Pražský hrad", "date": "2027-01-06", "times": "07:59→08:21、08:03→08:25、08:11→08:33", "note": "往 Vypich／Bílá Hora。樣本 A 站牌上、B 站牌下。07:50 離店。已持票晚出門也盡量在 08:15 前上車。", "city": "PID"},
    {"day": 11, "route": "電車 22｜Malostranské náměstí → I. P. Pavlova", "date": "2027-01-06", "times": "17:00→17:14、17:04→17:18、17:08→17:22", "note": "往 Nádraží Hostivař／Zahradní Město。樣本 A 站牌上、B 站牌下。16:30 下坡約 25 分，回住宿區採買。", "city": "PID"},
  ],
  11: [
    {"day": 12, "route": "地鐵 C｜I. P. Pavlova → Vyšehrad", "date": "2027-01-07", "times": "09:36→09:38、09:39→09:40、09:41→09:43", "note": "往 Kačerov／Háje。高堡出口還要走約 14 分。", "city": "PID"},
    {"day": 12, "route": "電車 17｜Výtoň → Národní divadlo", "date": "2027-01-07", "times": "11:30→11:35、11:35→11:40、11:40→11:45", "note": "往 Vozovna Kobylisy／Kobylisy。樣本 A 站牌上、C 站牌下。先從河側下坡，再搭電車赴午餐。10:50 提前下坡需另查早班。", "city": "PID"},
    {"day": 12, "route": "地鐵 B｜Náměstí Republiky → Křižíkova", "date": "2027-01-07", "times": "16:42→16:45、16:45→16:48、16:47→16:50", "note": "往 Černý Most。天文鐘報時後步行到站，手機票至少提早 1 分啟用，顯示有效再進站。溫泉鎮前日採買後另查 16:50 之後班次。", "city": "PID"},
    {"day": 12, "route": "地鐵 B｜Křižíkova → Můstek", "date": "2027-01-07", "times": "19:35→19:40、19:40→19:44、19:45→19:50", "note": "往 Zličín。選去十字軍廣場，從 Můstek 走至老城橋塔。", "city": "PID"},
    {"day": 12, "route": "地鐵 A｜Staroměstská → Muzeum", "date": "2027-01-07", "times": "21:11→21:14、21:18→21:21、21:26→21:29", "note": "往 Depo Hostivař。20:50 收拍，從十字軍廣場走至 Staroměstská，21:14 抵 Muzeum。", "city": "PID"},
    {"day": 12, "route": "地鐵 C｜Muzeum → I. P. Pavlova", "date": "2027-01-07", "times": "21:27→21:28、21:33→21:34、21:41→21:42", "note": "往 Háje。由 A 線轉 C 線留 13 分，21:28 到站後步行回房。", "city": "PID"},
    {"day": 12, "route": "地鐵 B｜Křižíkova → Florenc", "date": "2027-01-07", "times": "19:56→19:58、20:02→20:03、20:07→20:09", "note": "往 Zličín。取消夜拍時，去 Florenc 轉 C。", "city": "PID"},
    {"day": 12, "route": "地鐵 C｜Florenc → I. P. Pavlova", "date": "2027-01-07", "times": "20:12→20:16、20:18→20:22、20:24→20:28", "note": "往 Háje。取消夜拍時，從 Florenc 直返。", "city": "PID"},
  ],
  12: [
    {"day": 13, "route": "電車 22｜I. P. Pavlova → Pohořelec", "date": "2027-01-08", "times": "08:31→08:56、08:35→09:00、08:43→09:08", "note": "往 Vypich／Bílá Hora。樣本 A 站牌上、B 站牌下。車上 25 分，行程抓 29 分。前往新世界巷另留步行。", "city": "PID"},
    {"day": 13, "route": "電車 22｜Brusnice → Malostranská", "date": "2027-01-08", "times": "10:01→10:08、10:06→10:13、10:11→10:18", "note": "往 Nádraží Hostivař／Zahradní Město。樣本 A 站牌上、A 站牌下。新世界巷赴午餐，在 Malostranská 轉車。", "city": "PID"},
    {"day": 13, "route": "電車 12｜Malostranská → Anděl", "date": "2027-01-08", "times": "10:16→10:26、10:26→10:36、10:36→10:46", "note": "往 Sídliště Barrandov。樣本 A 站牌上、D 站牌下。赴 PHO 100。10:13 到站可選 10:26，留 13 分轉車。", "city": "PID"},
    {"day": 13, "route": "電車 20｜Malostranská → Anděl", "date": "2027-01-08", "times": "10:09→10:19、10:19→10:29、10:29→10:39", "note": "往 Sídliště Modřany。樣本 A 站牌上、D 站牌下。赴 PHO 100。10:13 到站接 10:19 只有 6 分，認清站牌再搭。", "city": "PID"},
    {"day": 13, "route": "地鐵 B｜Anděl → Náměstí Republiky", "date": "2027-01-08", "times": "12:51→12:57、12:55→13:01、12:59→13:05", "note": "往 Černý Most。午餐後往 Palladium。", "city": "PID"},
    {"day": 13, "route": "地鐵 B｜Náměstí Republiky → Florenc", "date": "2027-01-08", "times": "19:44→19:45、19:49→19:50、19:55→19:56", "note": "往 Černý Most。19:30 離席，進站前確認票效。19:45 到 Florenc。", "city": "PID"},
    {"day": 13, "route": "地鐵 C｜Florenc → I. P. Pavlova", "date": "2027-01-08", "times": "19:57→20:01、20:02→20:06、20:07→20:11", "note": "往 Háje。由 B 線轉 C 線留 12 分，20:01 抵站，約 20:10 回房。", "city": "PID"},
  ],
  13: [
    {"day": 14, "route": "地鐵 C｜I. P. Pavlova → Hlavní nádraží", "date": "2027-01-09", "times": "08:04→08:06、08:11→08:14、08:19→08:21", "note": "往 Letňany。1/9 週六樣本。5/8 為國定假日，先核改道與電梯。進站前確認 30 分票已生效，超限行李另補票。", "city": "PID"},
  ],
  22: [
    {"day": 13, "route": "地鐵 C｜I. P. Pavlova → Florenc", "date": "2027-01-08", "times": "07:10→07:14、07:12→07:16、07:14→07:18", "note": "往 Letňany。溫泉鎮備案，出站後留時間找客運月台。", "city": "PID"},
    {"day": 13, "route": "地鐵 C｜Florenc → I. P. Pavlova", "date": "2027-01-08", "times": "18:31→18:35、18:36→18:40、19:35→19:39", "note": "往 Háje。前兩班配客運 18:15 抵達，末例配備班 19:15 抵達。回程先查票，若要在站內用餐，再留 20 分搭後續地鐵。", "city": "PID"},
  ],
};

export function cityReferences(day) {
  return samples[day.plan] ?? [];
}
