import { useNavigate }  from 'react-router-dom';
import { tokens as t }  from '../../tokens';
import { Button }       from '../atoms/Button';
import { ProductGrid }  from '../organisms/ProductGrid';
import { PLANTS }       from '../../data/plants';

export function HomePage() {
  const navigate  = useNavigate();
  const featured  = PLANTS.filter(p => p.rating >= 4.8).slice(0, 4);
  const onSale    = PLANTS.filter(p => p.sale).slice(0, 4);

  const CategoryTile = ({ label, img, path }) => (
    <div onClick={() => navigate(path)} style={{ cursor:'pointer', borderRadius: t.radius.lg, overflow:'hidden', position:'relative', flex:1, height:280 }}
      onMouseEnter={e => e.currentTarget.querySelector('img').style.transform = 'scale(1.06)'}
      onMouseLeave={e => e.currentTarget.querySelector('img').style.transform = 'scale(1)'}
    >
      <img src={img} alt={label} style={{ width:'100%', height:'100%', objectFit:'cover', transition:`transform ${t.transition.slow}` }}/>
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 55%)' }}/>
      <div style={{ position:'absolute', bottom:16, left:16, color:'#fff', fontFamily: t.font.serif, fontSize: t.fontSize['2xl'] - 3, fontWeight: t.fontWeight.bold, textShadow:'0 1px 4px rgba(0,0,0,0.3)' }}>{label}</div>
      <div style={{ position:'absolute', bottom:16, right:16, background:'#fff', color: t.color.navy, fontSize: t.fontSize.xs, fontWeight: t.fontWeight.bold, padding:`${t.space[1]}px ${t.space[3]}px`, borderRadius: t.radius.sm, letterSpacing:'0.06em' }}>
        SHOP NOW →
      </div>
    </div>
  );

  return (
    <div>
      {/* Hero */}
      <div style={{ position:'relative', height:520, overflow:'hidden' }}>
        <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1400&q=80&fit=crop" alt="Hero" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right,rgba(28,43,58,0.86) 0%,rgba(28,43,58,0.3) 55%,transparent 100%)' }}/>
        <div style={{ position:'absolute', top:'50%', left:'8%', transform:'translateY(-50%)', color:'#fff', maxWidth:520 }}>
          <div style={{ fontSize: t.fontSize.xs, letterSpacing:'0.15em', fontWeight: t.fontWeight.bold, color:'#a8c8c2', marginBottom: t.space[3], textTransform:'uppercase' }}>
            Spring Collection
          </div>
          <h1 style={{ fontFamily: t.font.serif, fontSize: 48, fontWeight: t.fontWeight.bold, margin:`0 0 ${t.space[4]}px`, lineHeight: t.lineHeight.tight }}>
            Grow Something<br/>Extraordinary
          </h1>
          <p style={{ fontSize: t.fontSize.md, lineHeight: t.lineHeight.relaxed, color:'rgba(255,255,255,0.85)', margin:`0 0 ${t.space[7]}px` }}>
            Healthy, beautiful trees and shrubs shipped directly to your door. Backed by our Arrive &amp; Thrive™ guarantee.
          </p>
          <div style={{ display:'flex', gap: t.space[3] }}>
            <Button variant="primary" size="lg" onClick={() => navigate('/category/thuja')}>Shop Thuja Trees</Button>
            <Button variant="ghost"   size="lg" style={{ color:'#fff', borderColor:'rgba(255,255,255,0.65)' }}>View All Trees</Button>
          </div>
        </div>
      </div>

      {/* Promo strip */}
      <div style={{ background: t.color.navy }}>
        <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`${t.space[4] - 2}px ${t.space[8]}px`, display:'flex', justifyContent:'center', gap: t.space[16] }}>
          {[['🌱','Healthy Plant Guarantee'],['🚚','Free Shipping $99+'],['⭐','2M+ Happy Customers'],['📞','Expert Support 7 Days']].map(([ic, tx]) => (
            <div key={tx} style={{ display:'flex', alignItems:'center', gap: t.space[2] + 2, fontSize: t.fontSize.base, fontWeight: t.fontWeight.medium, color:'rgba(255,255,255,0.9)' }}>
              <span style={{ fontSize: 18 }}>{ic}</span>{tx}
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`${t.space[12]}px ${t.space[8]}px` }}>

        {/* Categories */}
        <h2 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['3xl'], fontWeight: t.fontWeight.bold, margin:`0 0 ${t.space[6]}px`, color: t.color.dark }}>
          Shop by Category
        </h2>
        <div style={{ display:'flex', gap: t.space[4], marginBottom: t.space[12] + 4 }}>
          <CategoryTile label="Thuja / Arborvitae" img="https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80&fit=crop" path="/category/thuja"/>
          <CategoryTile label="Shade Trees"         img="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&q=80&fit=crop" path="/category/shade"/>
          <CategoryTile label="Flowering Trees"     img="https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&q=80&fit=crop" path="/category/flowering"/>
          <CategoryTile label="Evergreen Trees"     img="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80&fit=crop" path="/category/evergreen"/>
        </div>

        {/* Best Sellers */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: t.space[6] }}>
          <h2 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['3xl'], fontWeight: t.fontWeight.bold, margin:0 }}>Best Sellers</h2>
          <Button variant="secondary" onClick={() => navigate('/category/thuja')}>View All →</Button>
        </div>
        <div style={{ marginBottom: t.space[12] + 4 }}>
          <ProductGrid plants={featured} columns={4}/>
        </div>

        {/* On Sale */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: t.space[6] }}>
          <h2 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['3xl'], fontWeight: t.fontWeight.bold, margin:0, display:'flex', alignItems:'center', gap: t.space[3] }}>
            On Sale Now
            <span style={{ background: t.color.red, color:'#fff', fontSize: t.fontSize.xs, fontWeight: t.fontWeight.bold, padding:`3px ${t.space[3]}px`, borderRadius: t.radius.pill }}>
              Up to 22% off
            </span>
          </h2>
        </div>
        <div style={{ marginBottom: t.space[12] + 4 }}>
          <ProductGrid plants={onSale} columns={4}/>
        </div>

        {/* Why Us */}
        <div style={{ background: t.color.white, borderRadius: t.radius['2xl'], padding:`${t.space[10]}px ${t.space[12]}px`, display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap: t.space[8], boxShadow: t.shadow.sm }}>
          {[
            { ic:'🌿', title:'Healthy Guarantee',  desc:'Every plant arrives healthy and ready to thrive, or we replace it free.' },
            { ic:'📦', title:'Fast Shipping',       desc:'Most orders ship within 1–2 business days via FedEx or UPS.' },
            { ic:'👨‍🌾',title:'Expert Growers',     desc:'Plants grown at certified nurseries with 50+ years of expertise.' },
            { ic:'💬', title:'24/7 Live Support',   desc:'Plant experts available around the clock to answer your questions.' },
          ].map(({ ic, title, desc }) => (
            <div key={title} style={{ textAlign:'center' }}>
              <div style={{ fontSize:36, marginBottom: t.space[3] }}>{ic}</div>
              <div style={{ fontFamily: t.font.serif, fontSize: t.fontSize.lg, fontWeight: t.fontWeight.bold, marginBottom: t.space[2], color: t.color.dark }}>{title}</div>
              <div style={{ fontSize: t.fontSize.base, color: t.color.gray, lineHeight: t.lineHeight.relaxed }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage;
