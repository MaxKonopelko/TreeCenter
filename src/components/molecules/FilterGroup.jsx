import { useState }    from 'react';
import { tokens as t } from '../../tokens';

export function FilterGroup({ title, options = [], defaultOpen = false, onChange }) {
  const [open,    setOpen]    = useState(defaultOpen);
  const [checked, setChecked] = useState([]);

  const toggle = v => {
    const next = checked.includes(v) ? checked.filter(x => x !== v) : [...checked, v];
    setChecked(next);
    onChange?.(next);
  };

  return (
    <div style={{ marginBottom: t.space[4], paddingBottom: t.space[4], borderBottom:`1px solid ${t.color.border}` }}>
      <button onClick={() => setOpen(o => !o)} style={{
        background:'none', border:'none', width:'100%',
        display:'flex', justifyContent:'space-between', alignItems:'center',
        padding:`${t.space[1] + 2}px 0`, cursor:'pointer',
        fontSize: t.fontSize.base, fontWeight: t.fontWeight.bold,
        color: t.color.dark, fontFamily: t.font.sans,
      }}>
        {title}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={t.color.muted} strokeWidth="2.5"
          style={{ transform: open ? 'rotate(180deg)' : 'none', transition:'0.2s', flexShrink:0 }}>
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      {open && (
        <div style={{ display:'flex', flexDirection:'column', gap: t.space[2] - 1, marginTop: t.space[2] }}>
          {options.map(opt => (
            <label key={opt} style={{ display:'flex', alignItems:'center', gap: t.space[2], cursor:'pointer', fontSize: t.fontSize.sm + 0.5, color: t.color.gray, fontFamily: t.font.sans }}>
              <input type="checkbox" checked={checked.includes(opt)} onChange={() => toggle(opt)}
                style={{ accentColor: t.color.teal, width:14, height:14, cursor:'pointer' }}/>
              {opt}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
export default FilterGroup;
