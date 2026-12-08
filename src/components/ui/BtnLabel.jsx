/**
 * Button text that rolls on hover: each letter slides up and an identical copy rises
 * into its place, one letter after another (styles in global.css). Screen readers get
 * the plain text once; the letters themselves are hidden from them.
 */
export default function BtnLabel({ children }) {
  const text = String(children);
  return (
    <span className="btn__label">
      <span className="sr-only">{text}</span>
      <span className="btn__roll" aria-hidden="true">
        {[...text].map((ch, i) => {
          const c = ch === ' ' ? ' ' : ch;
          return (
            <span key={i} className="btn__char" data-char={c} style={{ '--i': i }}>
              {c}
            </span>
          );
        })}
      </span>
    </span>
  );
}
