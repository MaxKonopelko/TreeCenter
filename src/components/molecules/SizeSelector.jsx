import { tokens as t } from '../../tokens';

export function SizeSelector({ sizes = [], basePrice = 0, selected, onSelect }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap: t.space[2] }}>
      {sizes.map((s, i) => {
        const active = selected === i;
        return (
          <label key={i} onClick={() => onSelect(i)} style={{
            display:'flex', alignItems:'center', justifyContent:'space-between',
            border:`1.5px solid ${active ? t.color.teal : t.color.border}`,
            borderRadius: t.radius.lg, padding:`${t.space[2] + 2}px ${t.space[4] - 2}px`,
            cursor:'pointer', background: active ? '#e4f3f0' : t.color.white,
            transition:`all ${t.transition.fast}`,
          }}>
            <div style={{ display:'flex', alignItems:'center', gap: t.space[2] + 2 }}>
              <div style={{
                width:16, height:16, borderRadius:'50%',
                border:`2px solid ${active ? t.color.teal : t.color.border}`,
                display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
              }}>
                {active && <div style={{ width:8, height:8, borderRadius:'50%', background: t.color.teal }}/>}
              </div>
              <span style={{ fontSize: t.fontSize.base, fontWeight: t.fontWeight.semibold, color: t.color.dark }}>{s.label}</span>
              <span style={{ fontSize: t.fontSize.sm, color: t.color.muted }}>{s.desc}</span>
            </div>
            <span style={{ fontSize: t.fontSize.md, fontWeight: t.fontWeight.bold, color: t.color.dark }}>
              ${(basePrice + s.price).toFixed(2)}
            </span>
          </label>
        );
      })}
    </div>
  );
}
export default SizeSelector;
