import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { problemSolution } from '../../data/content';
import './ProblemSolution.css';

const EASE = [0.22, 1, 0.36, 1];

/** One ledger line: the problem is struck through, then the fix is entered beside it. */
function Row({ row, columns }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });

  return (
    <div className={`ps__row${inView ? ' is-in' : ''}`} ref={ref}>
      <div className="ps__problem">
        <span className="ps__tag">{columns.problem}</span>
        <p>
          <span className="ps__strike">{row.problem}</span>
        </p>
      </div>

      <span className="ps__arrow" aria-hidden="true">
        <span className="ps__arrow-line" />
        <ArrowRight size={16} strokeWidth={2} />
      </span>

      <motion.div
        className="ps__solution"
        initial={{ opacity: 0, x: 18 }}
        animate={inView ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
      >
        <span className="ps__check" aria-hidden="true">
          <Check size={14} strokeWidth={3} />
        </span>
        <div>
          <span className="ps__tag ps__tag--solution">{columns.solution}</span>
          <p>{row.solution}</p>
        </div>
      </motion.div>
    </div>
  );
}

/** 3. Problem → Solution, set as a two-column ledger */
export default function ProblemSolution() {
  const { eyebrow, title, columns, rows } = problemSolution;

  return (
    <section className="sheet ps" id="problems">
      <div className="container">
        <SectionHeading eyebrow={eyebrow} title={title} align="left" className="ps__head-block" />

        <div className="ps__ledger">
          <div className="ps__header" aria-hidden="true">
            <span className="ps__label">{columns.problem}</span>
            <span />
            <span className="ps__label ps__label--solution">{columns.solution}</span>
          </div>
          {rows.map((row) => (
            <Row key={row.problem} row={row} columns={columns} />
          ))}
        </div>
      </div>
    </section>
  );
}
