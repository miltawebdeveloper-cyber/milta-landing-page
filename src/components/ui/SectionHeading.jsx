import AnimatedHeading from './AnimatedHeading';
import Reveal from './Reveal';

/**
 * Section title with an optional mono label: `eyebrow` is a tag from the content
 * document (e.g. "Problem → Solution").
 */
export default function SectionHeading({ eyebrow, title, text, align = 'center', className = '' }) {
  return (
    <div className={`section-head section-head--${align} ${className}`}>
      {eyebrow && (
        <Reveal y={14} className="section-label">
          {eyebrow}
        </Reveal>
      )}
      <AnimatedHeading as="h2" className="section-title" text={title} />
      {text && (
        <Reveal delay={0.2} y={20}>
          <p className="section-text">{text}</p>
        </Reveal>
      )}
    </div>
  );
}
