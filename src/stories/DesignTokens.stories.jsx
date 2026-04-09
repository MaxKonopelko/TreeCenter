import { tokens } from '../tokens';

export default { title: '🎨 Design Tokens', tags: ['autodocs'] };

const Swatch = ({ name, value }) => (
  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
    <div style={{ width:64, height:64, borderRadius:8, background:value, border:`1px solid rgba(0,0,0,0.1)`, boxShadow:'0 2px 6px rgba(0,0,0,0.08)' }}/>
    <div style={{ textAlign:'center' }}>
      <div style={{ fontSize:11, fontWeight:700, color:'#333' }}>{name}</div>
      <code style={{ fontSize:10, color:'#888' }}>{value}</code>
    </div>
  </div>
);

export const Colors = () => (
  <div>
    <h3 style={{ fontFamily:'Georgia,serif', marginBottom:20 }}>Color Palette</h3>
    <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
      {Object.entries(tokens.color).map(([k,v]) => <Swatch key={k} name={k} value={v}/>)}
    </div>
  </div>
);

export const Typography = () => (
  <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
    <h3 style={{ fontFamily:'Georgia,serif', margin:'0 0 8px' }}>Font Scale</h3>
    {Object.entries(tokens.fontSize).map(([k,size]) => (
      <div key={k} style={{ display:'flex', alignItems:'baseline', gap:16, borderBottom:'1px solid #eee', paddingBottom:10 }}>
        <code style={{ fontSize:11, color:'#999', width:40 }}>{k}</code>
        <span style={{ fontSize:size }}>{size}px — The Tree Center</span>
      </div>
    ))}
    <div style={{ display:'flex', gap:32, marginTop:16 }}>
      <div>
        <p style={{ fontFamily:tokens.font.serif, fontSize:20, margin:'0 0 4px' }}>Georgia Serif</p>
        <code style={{ fontSize:11, color:'#888' }}>{tokens.font.serif}</code>
      </div>
      <div>
        <p style={{ fontFamily:tokens.font.sans, fontSize:20, margin:'0 0 4px' }}>Helvetica Sans</p>
        <code style={{ fontSize:11, color:'#888' }}>{tokens.font.sans}</code>
      </div>
    </div>
  </div>
);

export const Spacing = () => (
  <div>
    <h3 style={{ fontFamily:'Georgia,serif', marginBottom:20 }}>Spacing Scale (4px grid)</h3>
    <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
      {Object.entries(tokens.space).map(([k,v]) => (
        <div key={k} style={{ display:'flex', alignItems:'center', gap:16 }}>
          <code style={{ fontSize:11, color:'#999', width:24 }}>{k}</code>
          <div style={{ width:v, height:20, background:tokens.color.teal, borderRadius:3 }}/>
          <span style={{ fontSize:12, color:'#666' }}>{v}px</span>
        </div>
      ))}
    </div>
  </div>
);

export const Shadows = () => (
  <div style={{ display:'flex', gap:24, flexWrap:'wrap', padding:20 }}>
    {Object.entries(tokens.shadow).map(([k,v]) => (
      <div key={k} style={{ padding:'24px 32px', background:'#fff', borderRadius:8, boxShadow:v, textAlign:'center' }}>
        <code style={{ fontSize:11, color:'#666' }}>shadow.{k}</code>
      </div>
    ))}
  </div>
);
