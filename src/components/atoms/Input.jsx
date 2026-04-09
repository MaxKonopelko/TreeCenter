import { tokens as t } from '../../tokens';

export function Input({ label, type = 'text', placeholder, value, onChange, fullWidth = true, style: extra = {} }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap: t.space[1] + 2, width: fullWidth ? '100%' : 'auto' }}>
      {label && (
        <label style={{ fontSize: t.fontSize.sm, fontWeight: t.fontWeight.bold, color: t.color.dark, fontFamily: t.font.sans }}>
          {label}
        </label>
      )}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={{
          width:'100%', border:`1px solid ${t.color.border}`, borderRadius: t.radius.md,
          padding:`${t.space[2] + 2}px ${t.space[3]}px`, fontSize: t.fontSize.base,
          fontFamily: t.font.sans, color: t.color.dark, outline:'none',
          boxSizing:'border-box', transition:`border-color ${t.transition.fast}`,
          background: t.color.white, ...extra,
        }}
        onFocus={e => e.target.style.borderColor = t.color.teal}
        onBlur={e  => e.target.style.borderColor = t.color.border}
      />
    </div>
  );
}
export default Input;
