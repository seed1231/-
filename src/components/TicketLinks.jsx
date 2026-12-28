import { seatAdvice } from '../data/viennaConcert.js';
import { linkLabel } from '../data/serviceSources.js';
import { flightLookup } from '../data/flights.js';
import { ticketGroups } from '../data/tickets';

export function TicketLinks({ day }) {
  const { primary, notes } = ticketGroups(day);
  const lookup = flightLookup(day.plan);
  if (!primary.length && !notes.length) return null;
  return (
    <div className="trip-tickets">
      <strong>{day.day} 票務、訂位與查詢</strong>
      {day.plan === 2 && <small>金色大廳 · {seatAdvice}</small>}
      <LinkList links={primary} />
      {notes.length > 0 && (
        <details className="slot-notes" key={day.id + day.plan}>
          <summary>備註 · 備用查詢與替代方案（{notes.length}）</summary>
          <LinkList links={notes} />
        </details>
      )}
      {lookup && <small>{lookup}</small>}
      {[4, 7].includes(day.plan) && <small>BudapestGO 網頁查路線，購票用 App 或車站售票機。72 小時票 5,750 HUF、24 小時票 2,750 HUF、單次票 500 HUF，旅行日票價待確認。手機票提前購買，保持連線，攜帶購票所用證件。</small>}
      {day.plan === 6 && <small>5/1 搭 16 號往 Deák Ferenc tér M，16A 不過河。當日班次與改道待確認。</small>}
      {day.plan === 19 && <small>ÖBB 分兩段查 5/14 的 Wien Westbahnhof → Melk（08:18）和 Krems an der Donau → Wien Spittelau（17:52）。若售票頁要求驗證可改用 ÖBB App。</small>}
      {day.plan === 17 && <small>船票只需 St. Gilgen → St. Wolfgang Markt 單程，2027 平日表 13:30 已公布。成人單程 €12.30，另查當日停航及餘位。線上若只有全日票或套票，改問碼頭售票處。纜車選 Zwölferhorn 來回。</small>}
      {day.plan === 10 && <small>城堡主線先按每人 450 CZK 估，2027 票價待確認。現場買票，教堂禮拜及花園管制依當日公告。</small>}
      <small>請選 2027 年旅行日期，核對站名、餘位與退改條件。同一車次擇一平台購買，連結不代表已開賣或已預訂。</small>
    </div>
  );
}

function LinkList({ links }) {
  return (
      <div className="ticket-links">
        {links.map(([kind, title, url]) => (
          <a href={url} target="_blank" rel="noopener noreferrer" key={url}>
            <b>{kind}</b> {linkLabel(title, url)} ↗
          </a>
        ))}
      </div>
  );
}
