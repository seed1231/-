import { guideLevels } from '../data/guideMeals';
import '../styles/guideLabels.css';

export function GuideLabels({ codes }) {
  return codes.filter(code => guideLevels[code]).map(code => (
    <span key={code} className="guide-label" data-bib={guideLevels[code] === '必比登'}>2026 · {guideLevels[code]}</span>
  ));
}
