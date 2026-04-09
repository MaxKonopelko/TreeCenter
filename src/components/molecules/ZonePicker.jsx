import { tokens as t } from '../../tokens';

export function ZonePicker({ zones = [3,4,5,6,7,8,9], selected = [], onToggle }) {
  return (
    <div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap: t.space[1] + 2, marginBottom: t.space[4] - 2 }}>
        {zones.map(z => (
          <button key={z} onClick={() => onToggle?.(z)} style={{
            border:`1.5px solid ${selected.includes(z) ? t.color.teal : t.color.border}`,
            borderRadius: t.radius.md, padding:`${t.space[2] - 1}px 0`,
            fontSize: t.fontSize.base, fontWeight: t.fontWeight.semibold,
            background: selected.includes(z) ? '#e4f3f0' : t.color.white,
            color: selected.includes(z) ? t.color.teal : t.color.dark,
            cursor:'pointer', fontFamily: t.font.sans,
            transition:`all ${t.transition.fast}`,
          }}>{z}</button>
        ))}
      </div>
      <button style={{
        width:'100%', border:`1px solid ${t.color.border}`, borderRadius: t.radius.md,
        padding:`${t.space[2] + 1}px ${t.space[2] + 2}px`, background: t.color.white,
        cursor:'pointer', fontSize: t.fontSize.sm + 0.5, color: t.color.dark,
        fontWeight: t.fontWeight.semibold, fontFamily: t.font.sans,
        display:'flex', alignItems:'center', justifyContent:'center', gap: t.space[1] + 2,
        transition:`background ${t.transition.fast}`,
      }}
        onMouseEnter={e => e.currentTarget.style.background = t.color.bg}
        onMouseLeave={e => e.currentTarget.style.background = t.color.white}
      >
        🌱 Find Your Growing Zone
      </button>
    </div>
  );
}
export default ZonePicker;
