import { BadgePercent } from 'lucide-react';
import { hero } from '../../data/content';
import './Ticker.css';

/* Copies of the line in each half of the strip: enough to fill even very wide screens */
const COPIES = 4;

function Line() {
  const { before, figure, after } = hero.savings;
  return (
    <span className="ticker__item">
      <BadgePercent className="ticker__icon" size={16} strokeWidth={2} aria-hidden="true" />
      <span>
        {before} <strong className="ticker__figure">{figure}</strong> {after}
      </span>
    </span>
  );
}

/**
 * Running line: a sticky bar at the very top of every page, above the header, that stays in
 * view while the page scrolls. The savings line (`hero.savings` in content.js) runs slowly from
 * right to left on the logo's deep green and pauses while the pointer is over it. Screen
 * readers get the line once; the moving copies are hidden from them. With reduced motion the
 * line stands still.
 */
export default function Ticker() {
  const { before, figure, after } = hero.savings;
  return (
    <div className="ticker">
      <p className="sr-only">{`${before} ${figure} ${after}`}</p>
      <div className="ticker__track" aria-hidden="true">
        {[0, 1].map((half) => (
          <div className="ticker__group" key={half}>
            {Array.from({ length: COPIES }, (_, i) => (
              <Line key={i} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
