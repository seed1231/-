import { Climate } from './Climate';
import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle,
  Info,
  NotePencil,
  Plus,
  Sparkle,
  SuitcaseRolling,
  Trash,
} from '@phosphor-icons/react';
import {
  PACKING_GROUPS,
  PACKING_IMPORTANT_NOTES,
  PACKING_MEMO_TEMPLATES,
} from '../data/packing';

const CARRY_FILTERS = ['全部', '未打包', '隨身', '託運', '行程專屬'];

export function PackingPanel({ packingState, getCurrentDay }) {
  const {
    packedMap,
    customItems,
    personalNote,
    stats,
    togglePacked,
    addCustomItem,
    removeCustomItem,
    updatePersonalNote,
    appendNoteTemplate,
    resetPacked,
  } = packingState;

  const [filter, setFilter] = useState('全部');
  const [newName, setNewName] = useState('');
  const [newCarry, setNewCarry] = useState('隨身');
  const [newNote, setNewNote] = useState('');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addCustomItem(newName, newCarry, newNote);
    setNewName('');
    setNewNote('');
  };

  const filteredGroups = useMemo(() => {
    const matches = (item) => {
      if (filter === '全部') return true;
      if (filter === '未打包') return !packedMap[item.id];
      if (filter === '行程專屬') return item.priority === '行程專屬';
      return item.carry.includes(filter);
    };

    const groups = [];
    if (customItems.length > 0) {
      const customFiltered = customItems.filter(matches);
      if (customFiltered.length > 0 || filter === '全部') {
        groups.push({
          id: 'custom',
          title: '自訂新增物品',
          subtitle: '你自行補充的個人裝備（本機自動儲存）',
          isCustom: true,
          items: customFiltered,
        });
      }
    }

    PACKING_GROUPS.forEach((g) => {
      const items = g.items.filter(matches);
      if (items.length > 0) {
        groups.push({ ...g, items });
      }
    });

    return groups;
  }, [filter, customItems, packedMap]);

  return (
    <div className="packing-panel">
      {/* 1. Curated Trip-Specific Important Notes */}
      <section className="packing-notes-block" aria-labelledby="packing-notes-heading">
        <div className="packing-subhead">
          <div>
            <span className="sp-en-kicker">ESSENTIAL FIELD NOTES</span>
            <h2 id="packing-notes-heading">中歐 22 日行前重要備註</h2>
          </div>
        </div>

        <Climate getCurrentDay={getCurrentDay} />
        <div className="packing-important-grid">
          {PACKING_IMPORTANT_NOTES.map((n) => (
            <article id={`note-${n.id}`} key={n.id} className="packing-note-box dossier-item">
              <div className="pnb-head">
                <Info size={15} weight="bold" aria-hidden="true" />
                <span className="pnb-tag">{n.tag}</span>
                <strong>{n.title}</strong>
              </div>
              <p>{n.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Editable Personal Memo Pad (Auto-saved in localStorage) */}
      <section className="personal-memo-card dossier-item" aria-labelledby="personal-memo-heading">
        <div className="personal-memo-head">
          <div>
            <div className="pmh-title-row">
              <NotePencil size={18} weight="bold" aria-hidden="true" />
              <h2 id="personal-memo-heading">個人旅行備忘錄</h2>
            </div>
            <p>可隨時記下航班／飯店確認代號、親友代買需求或出發提醒，輸入即自動儲存於此裝置。</p>
          </div>
          <span className="pmh-saved-pill">
            <CheckCircle size={13} weight="fill" aria-hidden="true" />
            <span>本機自動儲存</span>
          </span>
        </div>

        <div className="personal-memo-templates" role="group" aria-label="快速插入備忘錄範本">
          {PACKING_MEMO_TEMPLATES.map((tpl) => (
            <button
              key={tpl.label}
              type="button"
              className="memo-tpl-btn"
              onClick={() => appendNoteTemplate(tpl.text)}
            >
              {tpl.label}
            </button>
          ))}
        </div>

        <label className="sr-only" htmlFor="personal-travel-memo">
          個人旅行備忘錄輸入欄
        </label>
        <textarea
          id="personal-travel-memo"
          className="personal-memo-textarea"
          rows={5}
          value={personalNote}
          onChange={(e) => updatePersonalNote(e.target.value)}
          placeholder="在此自由記錄：例如 B&B 訂房確認碼、長榮選位號碼、想買的菠丹妮品項、誰負責帶轉接頭與快煮壺……"
        />
      </section>

      {/* 3. Interactive Packing Checklist Header + Progress + Add Custom Item */}
      <section className="packing-checklist-section" aria-labelledby="packing-list-heading">
        <div className="packing-progress-card">
          <div className="ppc-top">
            <div>
              <div className="pmh-title-row">
                <SuitcaseRolling size={19} weight="bold" aria-hidden="true" />
                <h2 id="packing-list-heading">中歐 22 日攜帶物品勾選清單</h2>
              </div>
              <p className="ppc-sub">
                已依 4/25–5/16 春季氣候、溫泉、音樂會、旅拍與 5 晚固定＋1 晚備用泡麵客製整理，點選項目即可打勾記錄。
              </p>
            </div>
            <div className="ppc-metrics">
              <strong>
                {stats.done} / {stats.total}
              </strong>
              <span>{stats.pct}% 完成</span>
              {stats.done > 0 && (
                <button type="button" className="drawer-reset-btn" onClick={resetPacked}>
                  全部重設
                </button>
              )}
            </div>
          </div>

          <div className="drawer-progress-track" aria-hidden="true">
            <div className="drawer-progress-fill" style={{ width: `${stats.pct}%` }} />
          </div>

          {stats.done === stats.total && stats.total > 0 && (
            <p className="drawer-all-done" style={{ marginTop: '0.65rem', marginBottom: 0 }}>
              <Sparkle size={15} weight="fill" aria-hidden="true" />
              <span>行李打包 100% 完成！祝你們 2027 中歐 22 日一路順風！</span>
            </p>
          )}

          {/* Quick Add Custom Packing Item */}
          <form className="packing-add-form" onSubmit={handleAddSubmit}>
            <input
              type="text"
              className="packing-add-input"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="新增自訂攜帶物品（例如：隱形眼鏡、拍立得底片、小電棒）"
              aria-label="新增自訂攜帶物品名稱"
            />
            <select
              className="packing-add-select"
              value={newCarry}
              onChange={(e) => setNewCarry(e.target.value)}
              aria-label="選擇放置行李方式"
            >
              <option value="隨身">隨身行李</option>
              <option value="託運">託運行李</option>
              <option value="隨身或託運">隨身／託運</option>
            </select>
            <input
              type="text"
              className="packing-add-note"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="備註（選填）"
              aria-label="自訂物品備註"
            />
            <button type="submit" className="packing-add-btn" disabled={!newName.trim()}>
              <Plus size={15} weight="bold" aria-hidden="true" />
              <span>加入清單</span>
            </button>
          </form>
        </div>

        {/* Filter Chips (single-line scrollable on mobile) */}
        <div className="city-filter-bar" role="group" aria-label="篩選攜帶物品類別">
          {CARRY_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`filter-chip ${filter === f ? 'is-active' : ''}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Packing Categories Grid */}
        {filteredGroups.length === 0 ? (
          <div className="packing-empty-state">
            <CheckCircle size={26} weight="fill" aria-hidden="true" />
            <p>目前篩選條件下沒有未完成項目！</p>
          </div>
        ) : (
          <div className="packing-groups-grid">
            {filteredGroups.map((group) => {
              const gDone = group.items.filter((i) => packedMap[i.id]).length;
              return (
                <article key={group.id} className="packing-group-card dossier-item">
                  <header className="pgc-head">
                    <div>
                      <h3>{group.title}</h3>
                      <small>{group.subtitle}</small>
                    </div>
                    <span className="pgc-count">
                      {gDone}/{group.items.length}
                    </span>
                  </header>

                  <ul className="pgc-list">
                    {group.items.map((item) => {
                      const checked = Boolean(packedMap[item.id]);
                      return (
                        <li id={`pack-${item.id}`} key={item.id} className="pgc-row-wrap">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            className={`pgc-check-btn ${checked ? 'is-done' : ''}`}
                            onClick={() => togglePacked(item.id)}
                          >
                            <span className="drawer-checkbox" aria-hidden="true">
                              {checked && <Check size={13} weight="bold" />}
                            </span>
                            <span className="pgc-copy">
                              <span className="pgc-title-line">
                                <strong>{item.name}</strong>
                              </span>
                              <span className="pgc-pills">
                                <span className={`pgc-carry-pill ${item.carry === '隨身' ? 'is-carryon' : ''}`}>
                                  {item.carry}
                                </span>
                                <span
                                  className={`pgc-prio-pill ${
                                    item.priority === '行程專屬'
                                      ? 'is-special'
                                      : item.priority === '必帶'
                                        ? 'is-must'
                                        : ''
                                  }`}
                                >
                                  {item.priority}
                                </span>
                              </span>
                              {item.note && <small className="pgc-note">{item.note}</small>}
                            </span>
                          </button>
                          {group.isCustom && (
                            <button
                              type="button"
                              className="pgc-del-btn"
                              aria-label={`刪除 ${item.name}`}
                              onClick={() => removeCustomItem(item.id)}
                            >
                              <Trash size={14} weight="regular" aria-hidden="true" />
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
