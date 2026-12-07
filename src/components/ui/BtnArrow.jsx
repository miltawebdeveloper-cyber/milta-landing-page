import { ArrowUpRight } from 'lucide-react';

/**
 * The round arrow badge at the end of a button. On hover the arrow flies out to the
 * top-right and a fresh one slides in from the bottom-left (styles in global.css).
 */
export default function BtnArrow({ size = 18 }) {
  return (
    <span className="btn__icon" aria-hidden="true">
      <span className="btn__arrow">
        <ArrowUpRight size={size} />
      </span>
      <span className="btn__arrow btn__arrow--next">
        <ArrowUpRight size={size} />
      </span>
    </span>
  );
}
