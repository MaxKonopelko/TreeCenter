import { useState }        from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tokens as t }     from '../../tokens';
import { Badge }           from '../atoms/Badge';
import { Button }          from '../atoms/Button';
import { StarRating }      from '../atoms/StarRating';
import { Breadcrumb }      from '../molecules/Breadcrumb';
import { SizeSelector }    from '../molecules/SizeSelector';
import { QtySelector }     from '../molecules/QtySelector';
import { ProductGrid }     from '../organisms/ProductGrid';
import { useCart }         from '../../hooks/useCart';
import { useWishlist }     from '../../hooks/useWishlist';
import { useToast }        from '../../hooks/useToast';
import { PLANTS, SIZES }   from '../../data/plants';

export function ProductPage() {
  const { id }        = useParams();
  const navigate      = useNavigate();
  const { addToCart } = useCart();
  const { toggle, isWished } = useWishlist();
  const toast         = useToast();

  const plant = PLANTS.find(p => p.id === Number(id));

  const [selSize, setSelSize] = useState(0);
  const [qty,     setQty]     = useState(1);
  const [tab,     setTab]     = useState('description');
  const [selImg,  setSelImg]  = useState(0);

  if (!plant) return (
    <div style={{ maxWidth: t.layout.maxWidth, margin:'40px auto', padding:`0 ${t.space[8]}px`, textAlign:'center' }}>
      <h2 style={{ fontFamily: t.font.serif }}>Plant not found</h2>
      <Button onClick={() => navigate('/')}>Back to Home</Button>
    </div>
  );

  const wished  = isWished(plant.id);
  const price   = plant.priceMin + SIZES[selSize].price;
  const orig    = price + 15;
  const related = PLANTS.filter(p => p.cat === plant.cat && p.id !== plant.id).slice(0, 4);

  // Fake 3 image thumbnails from same URL with different crops
  const thumbs = [
    plant.img,
    plant.img.replace('fit=crop', 'fit=crop&crop=entropy'),
    plant.img.replace('w=600', 'w=600&sat=-20'),
  ];

  const handleAdd = () => {
    addToCart({ ...plant, selectedSize: SIZES[selSize].label, price, qty });
    toast.success(`${plant.name} added to cart! 🌲`);
  };

  const handleWish = () => {
    toggle(plant.id);
    toast.success(wished ? 'Removed from wishlist' : `${plant.name} saved!`);
  };

  return (
    <div>
      <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`${t.space[4] - 2}px ${t.space[8]}px` }}>
        <Breadcrumb items={[
          { label:'Home',            onClick: () => navigate('/') },
          { label:'Evergreen Trees', onClick: () => navigate(`/category/${plant.cat}`) },
          { label: plant.name },
        ]}/>
      </div>

      <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`0 ${t.space[8]}px ${t.space[14]}px` }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: t.space[12], marginBottom: t.space[12] }}>

          {/* ── Images ── */}
          <div>
            <div style={{ borderRadius: t.radius['2xl'], overflow:'hidden', background: t.color.bgAlt, aspectRatio:'1/1', marginBottom: t.space[3], position:'relative' }}>
              {plant.sale && (
                <div style={{ position:'absolute', top:14, left:14, zIndex: t.z.card }}>
                  <Badge label="Up to 22% off!" preset="sale"/>
                </div>
              )}
              <img src={thumbs[selImg]} alt={plant.name} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
            </div>
            <div style={{ display:'flex', gap: t.space[2] }}>
              {thumbs.map((src, i) => (
                <div key={i} onClick={() => setSelImg(i)} style={{
                  width:80, height:80, borderRadius: t.radius.md, overflow:'hidden',
                  border:`2px solid ${selImg === i ? t.color.teal : t.color.border}`,
                  cursor:'pointer', opacity: selImg === i ? 1 : 0.75, transition:`all ${t.transition.fast}`,
                }}>
                  <img src={src} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
                </div>
              ))}
            </div>
          </div>

          {/* ── Details ── */}
          <div>
            <div style={{ fontSize: t.fontSize.sm, color: t.color.muted, fontStyle:'italic', marginBottom: t.space[1] }}>{plant.latin}</div>
            <h1 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['4xl'], fontWeight: t.fontWeight.bold, margin:`0 0 ${t.space[3]}px`, color: t.color.dark, lineHeight: t.lineHeight.tight }}>
              {plant.name}
            </h1>

            {/* Rating */}
            <div style={{ display:'flex', alignItems:'center', gap: t.space[2], marginBottom: t.space[4] }}>
              <StarRating rating={plant.rating} reviews={plant.reviews}/>
              <span style={{ fontSize: t.fontSize.sm, color: t.color.orange, fontWeight: t.fontWeight.semibold, cursor:'pointer' }}
                onClick={() => setTab('reviews')}>Write a Review</span>
            </div>

            {/* Price */}
            <div style={{ marginBottom: t.space[5], paddingBottom: t.space[5], borderBottom:`1px solid ${t.color.border}` }}>
              <span style={{ fontSize: 32, fontWeight: t.fontWeight.black, color: t.color.dark }}>${price.toFixed(2)}</span>
              {plant.sale && (
                <>
                  <span style={{ fontSize: t.fontSize.lg, color: t.color.light, textDecoration:'line-through', marginLeft: t.space[3] }}>${orig.toFixed(2)}</span>
                  <span style={{ fontSize: t.fontSize.xs, background:'#fff3f1', color: t.color.red, fontWeight: t.fontWeight.bold, padding:`2px ${t.space[2]}px`, borderRadius: t.radius.sm, marginLeft: t.space[2] }}>
                    Save 22%
                  </span>
                </>
              )}
            </div>

            {/* Sizes */}
            <div style={{ marginBottom: t.space[5] }}>
              <div style={{ fontSize: t.fontSize.base, fontWeight: t.fontWeight.bold, marginBottom: t.space[3] }}>Select Size</div>
              <SizeSelector sizes={SIZES} basePrice={plant.priceMin} selected={selSize} onSelect={setSelSize}/>
            </div>

            {/* Qty + Cart + Wish */}
            <div style={{ display:'flex', gap: t.space[3], marginBottom: t.space[4], alignItems:'stretch' }}>
              <QtySelector value={qty} onChange={setQty}/>
              <Button variant="primary" size="lg" fullWidth onClick={handleAdd}
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>}>
                Add to Cart
              </Button>
              <button onClick={handleWish} aria-label="Wishlist" style={{
                width:46, height:46, border:`1.5px solid ${wished ? t.color.red : t.color.border}`,
                borderRadius: t.radius.md, background:'#fff', cursor:'pointer',
                display:'flex', alignItems:'center', justifyContent:'center',
                transition:`all ${t.transition.fast}`, flexShrink:0,
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill={wished ? t.color.red : 'none'} stroke={wished ? t.color.red : '#aaa'} strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>

            {/* Trust */}
            <div style={{ background:'#f6faf8', borderRadius: t.radius.lg, padding:`${t.space[4]}px ${t.space[4]}px`, display:'flex', flexDirection:'column', gap: t.space[2], border:`1px solid #d4ede6` }}>
              {[
                ['✓', `Arrive & Thrive™ guarantee`],
                ['✓', `Ships to your zone (Zones ${plant.zones})`],
                ['✓', 'Expert planting guide included'],
                ['✓', 'Free shipping on orders over $99'],
              ].map(([ic, tx]) => (
                <div key={tx} style={{ display:'flex', gap: t.space[2], fontSize: t.fontSize.sm, color: t.color.gray }}>
                  <span style={{ color: t.color.teal, fontWeight: t.fontWeight.bold, flexShrink:0 }}>{ic}</span>{tx}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div style={{ marginBottom: t.space[12] }}>
          <div style={{ display:'flex', borderBottom:`2px solid ${t.color.border}`, marginBottom: t.space[6] }}>
            {[['description','Description'],['specs','Plant Details'],['howto','How to Plant'],['reviews','Reviews']].map(([id, label]) => (
              <button key={id} onClick={() => setTab(id)} style={{
                background:'none', border:'none', padding:`${t.space[3]}px ${t.space[5]}px`,
                cursor:'pointer', fontSize: t.fontSize.base, fontWeight: t.fontWeight.bold,
                color: tab === id ? t.color.navy : t.color.muted,
                fontFamily: t.font.sans,
                borderBottom:`2px solid ${tab === id ? t.color.navy : 'transparent'}`,
                marginBottom:-2, transition:`color ${t.transition.fast}`,
              }}>{label}</button>
            ))}
          </div>

          {tab === 'description' && (
            <div style={{ fontSize: t.fontSize.md, color: t.color.gray, lineHeight: t.lineHeight.relaxed, maxWidth:780 }}>
              <p style={{ marginTop:0 }}>{plant.desc}</p>
              <p>Arborvitae are among the easiest-to-grow evergreen trees available. They require minimal watering once established and are naturally resistant to deer browsing. Plant in well-drained soil in full sun to part shade for best results.</p>
              <p>Each plant is hand-inspected before shipment to ensure it meets our quality standards. All plants ship in their nursery containers ready for immediate planting.</p>
            </div>
          )}

          {tab === 'specs' && (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap: t.space[4], maxWidth:680 }}>
              {[
                ['Mature Height',  plant.height],
                ['Mature Spread',  plant.spread],
                ['Growth Rate',    plant.growth],
                ['Hardiness Zone', plant.zone],
                ['Light',          'Full Sun to Part Shade'],
                ['Water Needs',    'Low to Medium'],
                ['Soil Type',      'Well-drained'],
                ['Deer Resistant', 'Yes'],
                ['Native Range',   'North America'],
              ].map(([k, v]) => (
                <div key={k} style={{ background: t.color.bg, borderRadius: t.radius.lg, padding:`${t.space[3]}px ${t.space[4]}px` }}>
                  <div style={{ fontSize: t.fontSize.xs, color: t.color.muted, textTransform:'uppercase', letterSpacing:'0.05em', marginBottom: t.space[1] }}>{k}</div>
                  <div style={{ fontSize: t.fontSize.md, fontWeight: t.fontWeight.bold, color: t.color.dark }}>{v}</div>
                </div>
              ))}
            </div>
          )}

          {tab === 'howto' && (
            <ol style={{ fontSize: t.fontSize.md, color: t.color.gray, lineHeight: t.lineHeight.relaxed, maxWidth:780, paddingLeft: t.space[5] }}>
              {[
                'Choose a location with full sun (6+ hours of direct light) and well-drained soil.',
                'Dig a hole 2× as wide as the root ball and the same depth.',
                'Remove the container and gently loosen any circling roots.',
                'Place the tree in the hole so the root flare is at or slightly above ground level.',
                'Backfill with original soil, water thoroughly, and apply 2–3 inches of mulch.',
                'Water 1–2 times per week for the first growing season to establish roots.',
              ].map((step, i) => (
                <li key={i} style={{ marginBottom: t.space[3] }}>{step}</li>
              ))}
            </ol>
          )}

          {tab === 'reviews' && (
            <div style={{ maxWidth:680 }}>
              {/* Summary */}
              <div style={{ display:'flex', alignItems:'center', gap: t.space[5], marginBottom: t.space[6], padding: t.space[5], background: t.color.bg, borderRadius: t.radius.lg }}>
                <div style={{ textAlign:'center', minWidth:80 }}>
                  <div style={{ fontSize:52, fontWeight: t.fontWeight.black, color: t.color.dark, lineHeight:1 }}>{plant.rating}</div>
                  <StarRating rating={plant.rating} size={14}/>
                  <div style={{ fontSize: t.fontSize.xs, color: t.color.muted, marginTop: t.space[1] }}>{plant.reviews.toLocaleString()} reviews</div>
                </div>
                <div style={{ flex:1 }}>
                  {[5,4,3,2,1].map(s => (
                    <div key={s} style={{ display:'flex', alignItems:'center', gap: t.space[2], marginBottom: t.space[1] }}>
                      <span style={{ fontSize: t.fontSize.xs, width:8, color: t.color.muted }}>{s}</span>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill={t.color.warning}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                      <div style={{ flex:1, height:7, background: t.color.border, borderRadius: t.radius.pill, overflow:'hidden' }}>
                        <div style={{ width:`${s===5?74:s===4?18:s===3?5:2}%`, height:'100%', background: t.color.warning, borderRadius: t.radius.pill }}/>
                      </div>
                      <span style={{ fontSize: t.fontSize.xs, color: t.color.muted, width:28, textAlign:'right' }}>{s===5?'74%':s===4?'18%':s===3?'5%':'3%'}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Reviews */}
              {[
                { name:'Sarah M.', stars:5, date:'March 12, 2025', text:'Arrived in perfect condition and is already growing like crazy. Exactly as described. Will definitely order again!' },
                { name:'James T.', stars:5, date:'February 28, 2025', text:'Great quality trees. The 5 gallon size was larger than I expected. Already has new growth after 2 weeks.' },
                { name:'Linda K.', stars:4, date:'January 15, 2025', text:'Beautiful tree, very healthy. Shipping was fast. Took off one star only because the pot was slightly cracked, but the tree itself is perfect.' },
              ].map((r, i) => (
                <div key={i} style={{ padding:`${t.space[5]}px 0`, borderBottom:`1px solid ${t.color.border}` }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom: t.space[2] }}>
                    <div style={{ display:'flex', alignItems:'center', gap: t.space[2] }}>
                      <div style={{ width:32, height:32, borderRadius:'50%', background: t.color.teal, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight: t.fontWeight.bold, fontSize: t.fontSize.base }}>{r.name[0]}</div>
                      <span style={{ fontSize: t.fontSize.base, fontWeight: t.fontWeight.bold }}>{r.name}</span>
                      <StarRating rating={r.stars} size={12}/>
                    </div>
                    <span style={{ fontSize: t.fontSize.sm, color: t.color.muted }}>{r.date}</span>
                  </div>
                  <p style={{ margin:0, fontSize: t.fontSize.base, color: t.color.gray, lineHeight: t.lineHeight.relaxed }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <>
            <h2 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['3xl'] - 2, fontWeight: t.fontWeight.bold, marginBottom: t.space[5], color: t.color.dark }}>
              You May Also Like
            </h2>
            <ProductGrid plants={related} columns={4}/>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductPage;
