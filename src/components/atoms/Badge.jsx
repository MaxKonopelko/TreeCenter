import { tokens as t } from '../../tokens';

const presets = {
  sale:       { bg: t.color.red,   color: '#fff' },
  new:        { bg: '#1565c0',     color: '#fff' },
  bestseller: { bg: t.color.orange,color: '#fff' },
  outOfStock: { bg: '#7a7a7a',     color: '#fff' },
  topRated:   { bg: t.color.teal,  color: '#fff' },
  success:    { bg: t.color.success,color:'#fff' },
  tag:        { bg: '#e5f3f1',     color: t.color.teal },
};

export function Badge({ label, preset, bg, color, pill = true, style: extra = {} }) {
  const p = presets[preset] || {};
  return (
    <span style={{
      display:      'inline-block',
      background:   bg    || p.bg    || t.color.border,
      color:        color || p.color || t.color.dark,
      fontSize:     t.fontSize.xs,
      fontWeight:   t.fontWeight.bold,
      padding:      '3px 9px',
      borderRadius: pill ? t.radius.pill : t.radius.sm,
      letterSpacing:'0.03em',
      whiteSpace:   'nowrap',
      fontFamily:   t.font.sans,
      lineHeight:   1.4,
      ...extra,
    }}>
      {label}
    </span>
  );
}
export default Badge;
