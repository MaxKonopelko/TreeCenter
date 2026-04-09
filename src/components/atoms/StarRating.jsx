import { tokens as t } from '../../tokens';

/**
 * StarRating — displays 1–5 stars, with optional count label.
 */
export function StarRating({ rating = 5, reviews, size = 13 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"
          fill={i <= Math.round(rating) ? t.color.warning : 'none'}
          stroke={t.color.warning} strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
      <span style={{ fontSize: size - 1, fontWeight: t.fontWeight.bold, color: t.color.teal }}>{rating}</span>
      {reviews != null && (
        <span style={{ fontSize: size - 2, color: t.color.light }}>({reviews.toLocaleString()})</span>
      )}
    </span>
  );
}

export default StarRating;
