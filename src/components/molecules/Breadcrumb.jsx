import { tokens as t } from '../../tokens';

export function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="breadcrumb">
      <div style={{ display:'flex', alignItems:'center', gap: t.space[2], fontSize: t.fontSize.sm + 0.5, color: t.color.gray, fontFamily: t.font.sans }}>
        {items.map((item, i) => (
          <span key={i} style={{ display:'flex', alignItems:'center', gap: t.space[2] }}>
            <span
              onClick={item.onClick}
              style={{
                cursor: item.onClick ? 'pointer' : 'default',
                borderBottom: i === items.length - 1 ? `2px solid ${t.color.teal}` : 'none',
                paddingBottom: i === items.length - 1 ? 2 : 0,
                fontWeight: i === items.length - 1 ? t.fontWeight.medium : t.fontWeight.regular,
                color: i === items.length - 1 ? t.color.dark : t.color.gray,
                transition: `color ${t.transition.fast}`,
              }}
              onMouseEnter={e => { if (item.onClick) e.currentTarget.style.color = t.color.dark; }}
              onMouseLeave={e => { if (item.onClick && i !== items.length-1) e.currentTarget.style.color = t.color.gray; }}
            >{item.label}</span>
            {i < items.length - 1 && <span style={{ color: t.color.border }}>›</span>}
          </span>
        ))}
      </div>
    </nav>
  );
}
export default Breadcrumb;
