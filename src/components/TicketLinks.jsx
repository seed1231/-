import { TICKETS } from '../data/tickets';

export function TicketLinks({ day }) {
  const links = TICKETS[day.plan];
  if (!links) return null;
  return (
    <div className="trip-tickets">
      <strong>{day.day} 票務、訂位與查詢</strong>
      <div>
        {links.map(([kind, title, url]) => (
          <a href={url} target="_blank" rel="noopener noreferrer" key={url}>
            <b>{kind}</b> {title} ↗
          </a>
        ))}
      </div>
      {[0, 20].includes(day.plan) && <small>若長榮頁面限制存取，改由長榮 App 或電子機票查報到資訊。航廈與截止時間以當日通知為準。</small>}
      {[4, 7].includes(day.plan) && <small>若 BKK 網頁無法開啟，可在 BudapestGO App 查票種與購票。</small>}
      {day.plan === 17 && <small>船票只需 St. Gilgen → St. Wolfgang Markt 單程，先查當日船表。線上若只有全日票或套票，改問碼頭售票處。纜車選 Zwölferhorn 來回。</small>}
      {day.plan === 10 && <small>城堡官網若要求瀏覽器驗證，請用手機瀏覽器開啟，或到城堡售票處詢問。</small>}
      <small>請選 2027 年旅行日期，核對站名、餘位與退改條件。同一車次擇一平台購買，連結不代表已開賣或已預訂。</small>
    </div>
  );
}
