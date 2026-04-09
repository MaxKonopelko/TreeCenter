import { tokens as t } from '../../tokens';

export function QtySelector({ value = 1, onChange, min = 1, max = 99 }) {
  return (
    <div style={{
      display:'flex', alignItems:'center',
      border:`1px solid ${t.color.border}`, borderRadius: t.radius.md,
      overflow:'hidden', width:'fit-content',
    }}>
      <button onClick={() => onChange(Math.max(min, value - 1))}
        style={{ width:38, height:46, border:'none', background: t.color.bg, cursor:'pointer', fontSize:18, color: t.color.dark, transition:`background ${t.transition.fast}` }}
        onMouseEnter={e => e.currentTarget.style.background = t.color.border}
        onMouseLeave={e => e.currentTarget.style.background = t.color.bg}
      >−</button>
      <span style={{ width:42, textAlign:'center', fontSize: t.fontSize.md, fontWeight: t.fontWeight.bold, color: t.color.dark, fontFamily: t.font.sans }}>{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))}
        style={{ width:38, height:46, border:'none', background: t.color.bg, cursor:'pointer', fontSize:18, color: t.color.dark, transition:`background ${t.transition.fast}` }}
        onMouseEnter={e => e.currentTarget.style.background = t.color.border}
        onMouseLeave={e => e.currentTarget.style.background = t.color.bg}
      >+</button>
    </div>
  );
}
export default QtySelector;
