import { useNavigate, useLocation } from 'react-router-dom';
import { tokens as t } from '../../tokens';

const NAV = [
  { label:'TREES',          path:'/category/shade' },
  { label:'SHRUBS',         path:'#' },
  { label:'PERENNIALS',     path:'#' },
  { label:'INDOOR PLANTS',  path:'#' },
  { label:'ON SALE',        path:'/category/thuja', red:true },
  { label:'NEW ARRIVALS',   path:'#' },
  { label:'PLANT CARE',     path:'#' },
];

export function NavBar() {
  const navigate  = useNavigate();
  const { pathname } = useLocation();

  const isActive = (path) =>
    path !== '#' && (pathname === path || pathname.startsWith(path));

  return (
    <nav style={{ background: t.color.white, borderBottom: `2px solid ${t.color.navy}`, position:'sticky', top: t.layout.headerHeight, zIndex: t.z.sticky - 1 }}>
      <div style={{
        maxWidth: t.layout.maxWidth, margin:'0 auto',
        padding:`0 ${t.space[8]}px`,
        display:'flex', justifyContent:'center', gap: t.space[10],
      }}>
        {NAV.map(({ label, path, red }) => (
          <button key={label}
            onClick={() => path !== '#' && navigate(path)}
            style={{
              background:'none', border:'none', cursor: path !== '#' ? 'pointer' : 'default',
              padding:`13px 0`, fontSize: t.fontSize.sm,
              fontWeight: t.fontWeight.bold,
              color: red ? t.color.red : t.color.navy,
              letterSpacing:'0.07em',
              borderBottom: isActive(path) ? `2px solid ${t.color.navy}` : '2px solid transparent',
              marginBottom:-2, fontFamily: t.font.sans,
              transition:`color ${t.transition.fast}`,
            }}
          >{label}</button>
        ))}
      </div>
    </nav>
  );
}

export default NavBar;
