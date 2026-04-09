import { useState }    from 'react';
import { useNavigate } from 'react-router-dom';
import { tokens as t } from '../../tokens';
import { useCart }     from '../../hooks/useCart';

/**
 * Header — logo, search, cart/account icons.
 */
export function Header() {
  const navigate   = useNavigate();
  const { count }  = useCart();
  const [search, setSearch] = useState('');

  const go = (path) => navigate(path);

  return (
    <header style={{ background: t.color.white, borderBottom: `1px solid ${t.color.border}`, position: 'sticky', top: 0, zIndex: t.z.sticky }}>
      <div style={{
        maxWidth: t.layout.maxWidth, margin: '0 auto',
        padding: `0 ${t.space[8]}px`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: t.layout.headerHeight,
      }}>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: t.color.bg, borderRadius: t.radius.md,
          padding: '7px 12px', flex: 1, maxWidth: 200,
          border: `1px solid ${t.color.border}`,
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={t.color.muted} strokeWidth="2.2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search plants…"
            style={{ border:'none', outline:'none', fontSize: t.fontSize.base, color: t.color.gray, background:'none', width:'100%', fontFamily: t.font.sans }}
          />
        </div>

        {/* Logo */}
        <div onClick={() => go('/')} style={{ textAlign:'center', cursor:'pointer', lineHeight:1, userSelect:'none' }}>
          <div style={{ fontFamily: t.font.serif, fontSize: 11, fontStyle:'italic', color: t.color.navy }}>the</div>
          <div style={{ fontFamily: t.font.serif, fontSize: 22, fontWeight: t.fontWeight.black, color: t.color.navy, letterSpacing:'0.13em' }}>
            TREE CENTER
          </div>
          <div style={{ fontSize: 8.5, letterSpacing:'0.22em', color: t.color.navy, fontWeight: t.fontWeight.semibold }}>
            PLANT SUPPLY CO.
          </div>
        </div>

        {/* Icons */}
        <div style={{ display:'flex', alignItems:'center', gap: t.space[6], flex:1, justifyContent:'flex-end' }}>
          {[
            {
              label: 'Zone',
              path: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
              onClick: null,
            },
            {
              label: 'Account',
              path: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
              onClick: () => go('/account'),
            },
          ].map(({ label, path, onClick }) => (
            <button key={label} onClick={onClick || undefined}
              style={{ background:'none', border:'none', cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', gap:3, color: t.color.navy, padding:0 }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d={path}/>
              </svg>
              <span style={{ fontSize:10.5, fontWeight: t.fontWeight.medium, fontFamily: t.font.sans }}>{label}</span>
            </button>
          ))}

          {/* Cart with badge */}
          <button onClick={() => go('/cart')}
            style={{ background:'none', border:'none', cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', gap:3, color: t.color.navy, padding:0, position:'relative' }}>
            <div style={{ position:'relative' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {count > 0 && (
                <span style={{
                  position:'absolute', top:-6, right:-8,
                  background: t.color.red, color:'#fff',
                  borderRadius: t.radius.full, minWidth:16, height:16,
                  fontSize:9, fontWeight: t.fontWeight.black,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  padding:'0 3px', lineHeight:1,
                }}>{count}</span>
              )}
            </div>
            <span style={{ fontSize:10.5, fontWeight: t.fontWeight.medium, fontFamily: t.font.sans }}>Cart</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
