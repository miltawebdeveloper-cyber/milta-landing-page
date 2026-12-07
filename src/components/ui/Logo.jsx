import logoUrl from '../../assets/milta-logo.png';

const RATIO = 144 / 70; // source logo proportions

/** Full MILTA logo (transparent version of miltafs-og.jpg). */
export default function Logo({ height = 44, className = '' }) {
  return (
    <img
      src={logoUrl}
      alt="Milta Accounting Services"
      className={`brand-logo ${className}`}
      width={Math.round(height * RATIO)}
      height={height}
      style={{ height }}
      draggable="false"
    />
  );
}
