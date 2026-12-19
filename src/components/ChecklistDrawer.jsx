import { useEffect } from 'react';
import { Check, CheckCircle, Sparkle, X } from '@phosphor-icons/react';

export const CHECKLIST_GROUPS = [
  {
    stage: '階段 1 · 即早鎖定住宿（可免費取消）',
    items: [
      { id: 'stay-vienna', label: '維也納 B&B Hotel Wien-Hbf（4/26–29 & 5/13–15 共 5 晚）', hint: '免費加入官網 B&me 會員享會員價' },
      { id: 'stay-budapest', label: '布達佩斯 B&B Hotel Budapest City（4/29–5/3 共 4 晚）', hint: '含 5/1 勞動節連假建議早訂' },
      { id: 'stay-salzburg', label: '薩爾茲堡 B&B Hotel Salzburg-Nord（5/3–7 共 4 晚）', hint: '含 5/6 升天節連假建議早訂' },
      { id: 'stay-ck', label: '庫倫洛夫 Pension Kristian（5/7–8 共 1 晚）', hint: '全館僅 8 間雙人房，最優先鎖定！' },
      { id: 'stay-prague', label: '布拉格 B&B Hotel Prague-City（5/8–13 共 5 晚）', hint: '近 Florenc B/C 交會站' },
    ],
  },
  {
    stage: '階段 2 · 出發前 60–90 天搶跨國早鳥火車',
    items: [
      { id: 'train-vie-bud', label: 'ÖBB 早鳥：4/29 維也納 → 布達佩斯（09:40）', hint: '約 €15–29／人' },
      { id: 'train-bud-szg', label: 'ÖBB 早鳥：5/3 布達佩斯 → 薩爾茲堡（08:40）', hint: '約 €29–39／人' },
      { id: 'train-prg-vie', label: 'ČD 早鳥：5/13 布拉格 → 維也納（08:36）', hint: '約 €19–29／人' },
    ],
  },
  {
    stage: '階段 3 · 出發前 3–4 週預訂熱門場次與巴士',
    items: [
      { id: 'ticket-saltmine', label: '5/4 貝希特斯加登百年鹽礦 14:00 場次門票', hint: '官網先訂免現場售罄（€24.5／人）' },
      { id: 'bus-ck-shuttle', label: '5/7 薩爾茲堡 → 庫倫洛夫 Bean Shuttle 接駁', hint: '填 B&B Salzburg-Nord 上車、Masná 134 下車' },
      { id: 'bus-ck-prg', label: '5/8 國定假日 CK → 布拉格 RegioJet 巴士座位', hint: '5/8 捷克解放日極熱門務必提早訂' },
    ],
  },
  {
    stage: '階段 4 · 出發前 1 週必備 App 與隨身清單',
    items: [
      { id: 'prep-apps', label: '下載 4 大交通 App＋歐洲 eSIM＋溫泉泳衣拖鞋＋歐規轉接頭', hint: 'ÖBB / WienMobil / BudapestGO / PID；5/4 去德國國王湖務必帶護照正本！' },
    ],
  },
];

export const TOTAL_CHECKLIST_ITEMS = CHECKLIST_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

export function ChecklistDrawer({ isOpen, onClose, checkedMap, onToggleItem, onReset }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const doneCount = Object.values(checkedMap).filter(Boolean).length;
  const pct = Math.round((doneCount / TOTAL_CHECKLIST_ITEMS) * 100);

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="行前預訂與準備清單"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="checklist-drawer">
        <div className="drawer-head">
          <div>
            <span className="drawer-kicker">PRE-TRIP CHECKLIST</span>
            <h3>行前預訂與出發檢查表</h3>
          </div>
          <button type="button" className="cmd-close-btn" onClick={onClose} aria-label="關閉清單">
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-progress-wrap">
          <div className="drawer-progress-meta">
            <span>
              已完成 <strong>{doneCount}</strong> / {TOTAL_CHECKLIST_ITEMS} 項
            </span>
            <strong>{pct}%</strong>
          </div>
          <div className="drawer-progress-track" aria-hidden="true">
            <div className="drawer-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          {doneCount === TOTAL_CHECKLIST_ITEMS && (
            <p className="drawer-all-done">
              <Sparkle size={15} weight="fill" aria-hidden="true" />
              <span>太棒了！全部行前準備就緒，安心出發中歐 22 日！</span>
            </p>
          )}
        </div>

        <div className="drawer-body">
          {CHECKLIST_GROUPS.map((group) => (
            <section key={group.stage} className="drawer-group">
              <h4>{group.stage}</h4>
              <ul>
                {group.items.map((item) => {
                  const checked = Boolean(checkedMap[item.id]);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        className={`drawer-check-row ${checked ? 'is-done' : ''}`}
                        onClick={() => onToggleItem(item.id)}
                      >
                        <span className="drawer-checkbox" aria-hidden="true">
                          {checked && <Check size={13} weight="bold" />}
                        </span>
                        <span className="drawer-check-copy">
                          <strong>{item.label}</strong>
                          <small>{item.hint}</small>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <div className="drawer-footer">
          <span className="drawer-saved-hint">
            <CheckCircle size={14} weight="fill" aria-hidden="true" />
            <span>進度自動儲存在本機瀏覽器</span>
          </span>
          {doneCount > 0 && (
            <button type="button" className="drawer-reset-btn" onClick={onReset}>
              重設清單
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
