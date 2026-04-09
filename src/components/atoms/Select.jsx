import { tokens as t } from '../../tokens';

export function Select({ label, options = [], value, onChange, style: extra = {} }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap: t.space[2] }}>
      {label && <span style={{ fontSize: t.fontSize.base, color: t.color.gray, whiteSpace:'nowrap', fontFamily: t.font.sans }}>{label}</span>}
      <div style={{ position:'relative', flex:1 }}>
        <select value={value} onChange={onChange} style={{
          width:'100%', border:`1px solid ${t.color.border}`, borderRadius: t.radius.md,
          padding:`6px 26px 6px ${t.space[2] + 2}px`, fontSize: t.fontSize.base,
          color: t.color.dark, background: t.color.white, cursor:'pointer',
          appearance:'none', fontFamily: t.font.sans, outline:'none',
          transition:`border-color ${t.transition.fast}`, ...extra,
        }}
          onFocus={e => e.target.style.borderColor = t.color.teal}
          onBlur={e  => e.target.style.borderColor = t.color.border}
        >
          {options.map(o => (
            <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
          ))}
        </select>
        <svg style={{ position:'absolute', right:7, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }}
          width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={t.color.muted} strokeWidth="2.5">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </div>
  );
}
export default Select;
