function normalize(value) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/(?:2027[-/.])?(\d{1,2})[月/.-](\d{1,2})日?/g, (_, m, d) => `${+m}/${+d}`)
    .replace(/(?:\bday\s*|\bd|第\s*)(\d+)\s*天?/g, (_, n) => `day${+n} `)
    .trim();
}

export function searchTrip(items, query) {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  return items.map(item => {
    const title = normalize(item.title);
    const badge = normalize(item.badge);
    const text = title + ' ' + badge + ' ' + normalize(item.haystack);
    let score = 0;
    for (const token of tokens) {
      if (/^(?:day\d+|\d+\/\d+)$/.test(token)) {
        if (!new RegExp('(?:^|[^0-9])' + token + '(?![0-9])').test(text)) return null;
        score += badge.includes(token) ? 6 : 1;
      } else if (title.includes(token)) score += title === token ? 10 : 5;
      else if (badge.includes(token)) score += 3;
      else if (!text.includes(token)) return null;
    }
    return { item, score };
  }).filter(Boolean).sort((a,b) => b.score - a.score).map(hit => hit.item);
}
