import { tokens as t } from '../../tokens';

export function Toggle({ on = false, onToggle, label }) {
  return (
    <div style={{ display:'inline-flex', alignItems:'center', gap: t.space[2] }}>
      {label && <span style={{ fontSize: t.fontSize.base, color: t.color.dark, fontFamily: t.font.sans }}>{label}</span>}
      <div onClick={onToggle} role="switch" aria-checked={on} style={{
        width:42, height:22, borderRadius: t.radius.pill,
        background: on ? t.color.teal : '#ccc',
        cursor:'pointer', position:'relative',
        transition:`background ${t.transition.fast}`, flexShrink:0,
      }}>
        <div style={{
          position:'absolute', top:3,
          left: on ? 22 : 3, width:16, height:16,
          borderRadius:'50%', background:'#fff',
          transition:`left ${t.transition.fast}`,
          boxShadow:'0 1px 3px rgba(0,0,0,0.25)',
        }}/>
        <span style={{
          position:'absolute',
          right: on ? 'auto' : 4, left: on ? 5 : 'auto',
          top:'50%', transform:'translateY(-50%)',
          fontSize:9, color: on ? '#fff' : '#888', fontWeight: t.fontWeight.bold,
          fontFamily: t.font.sans,
        }}>{on ? 'On' : 'Off'}</span>
      </div>
    </div>
  );
}
export default Toggle;
