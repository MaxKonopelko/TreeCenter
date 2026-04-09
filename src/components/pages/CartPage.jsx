import { useNavigate }   from 'react-router-dom';
import { tokens as t }   from '../../tokens';
import { Button }        from '../atoms/Button';
import { Breadcrumb }    from '../molecules/Breadcrumb';
import { CartSummary }   from '../organisms/CartSummary';
import { useCart }       from '../../hooks/useCart';
import { useToast }      from '../../hooks/useToast';

export function CartPage() {
  const navigate = useNavigate();
  const toast    = useToast();
  const { cart, updateQty, removeFromCart, subtotal } = useCart();

  const handleRemove = (id, size, name) => {
    removeFromCart(id, size);
    toast.info(`${name} removed from cart`);
  };

  return (
    <div>
      <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`${t.space[4] - 2}px ${t.space[8]}px` }}>
        <Breadcrumb items={[{ label:'Home', onClick: () => navigate('/') }, { label:'Shopping Cart' }]}/>
      </div>

      <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`0 ${t.space[8]}px ${t.space[14]}px` }}>
        <h1 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['4xl'], fontWeight: t.fontWeight.bold, marginBottom: t.space[7], color: t.color.dark }}>
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div style={{ textAlign:'center', padding:`${t.space[16]}px ${t.space[8]}px`, background: t.color.white, borderRadius: t.radius.xl, border:`1px solid ${t.color.border}` }}>
            <div style={{ fontSize:56, marginBottom: t.space[4] }}>🌱</div>
            <h2 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['3xl'] - 2, color: t.color.dark, marginBottom: t.space[3] }}>
              Your cart is empty
            </h2>
            <p style={{ color: t.color.gray, marginBottom: t.space[6], fontSize: t.fontSize.md }}>
              Discover our beautiful collection of trees and shrubs.
            </p>
            <Button variant="primary" size="lg" onClick={() => navigate('/category/thuja')}>
              Shop Now
            </Button>
          </div>
        ) : (
          <div style={{ display:'grid', gridTemplateColumns:`1fr 340px`, gap: t.space[7] }}>
            {/* Items */}
            <div>
              <div style={{ background: t.color.white, borderRadius: t.radius.xl, border:`1px solid ${t.color.border}`, overflow:'hidden' }}>
                {/* Header row */}
                <div style={{ display:'grid', gridTemplateColumns:'1fr 90px 110px 80px', gap: t.space[4], padding:`${t.space[4] - 2}px ${t.space[5]}px`, borderBottom:`1px solid ${t.color.border}`, fontSize: t.fontSize.xs, fontWeight: t.fontWeight.bold, color: t.color.muted, textTransform:'uppercase', letterSpacing:'0.06em' }}>
                  <span>Product</span><span style={{textAlign:'center'}}>Price</span><span style={{textAlign:'center'}}>Quantity</span><span style={{textAlign:'right'}}>Total</span>
                </div>

                {cart.map((item, i) => (
                  <div key={`${item.id}-${item.selectedSize}`} style={{ display:'grid', gridTemplateColumns:'1fr 90px 110px 80px', gap: t.space[4], padding: t.space[5], borderBottom: i < cart.length - 1 ? `1px solid ${t.color.border}` : 'none', alignItems:'center' }}>
                    <div style={{ display:'flex', gap: t.space[4], alignItems:'center' }}>
                      <img src={item.img} alt={item.name} style={{ width:72, height:72, objectFit:'cover', borderRadius: t.radius.md, background: t.color.bgAlt, flexShrink:0 }}/>
                      <div>
                        <div style={{ fontSize: t.fontSize.md, fontWeight: t.fontWeight.bold, color: t.color.dark, marginBottom: t.space[1] }}>{item.name}</div>
                        <div style={{ fontSize: t.fontSize.sm, color: t.color.muted, marginBottom: t.space[2] }}>Size: {item.selectedSize}</div>
                        <button onClick={() => handleRemove(item.id, item.selectedSize, item.name)}
                          style={{ background:'none', border:'none', color: t.color.red, fontSize: t.fontSize.sm, cursor:'pointer', padding:0, fontWeight: t.fontWeight.semibold, fontFamily: t.font.sans }}>
                          Remove
                        </button>
                      </div>
                    </div>
                    <div style={{ fontSize: t.fontSize.md, fontWeight: t.fontWeight.semibold, color: t.color.dark, textAlign:'center' }}>${item.price.toFixed(2)}</div>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${t.color.border}`, borderRadius: t.radius.md, overflow:'hidden', width:'fit-content', margin:'0 auto' }}>
                      <button onClick={() => updateQty(item.id, item.selectedSize, -1)} style={{ width:32, height:34, border:'none', background: t.color.bg, cursor:'pointer', fontSize:16, color: t.color.dark }}>−</button>
                      <span style={{ width:36, textAlign:'center', fontSize: t.fontSize.base, fontWeight: t.fontWeight.bold }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.selectedSize, +1)} style={{ width:32, height:34, border:'none', background: t.color.bg, cursor:'pointer', fontSize:16, color: t.color.dark }}>+</button>
                    </div>
                    <div style={{ fontSize: t.fontSize.md, fontWeight: t.fontWeight.bold, color: t.color.dark, textAlign:'right' }}>${(item.price * item.qty).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: t.space[4], display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <Button variant="ghost" size="sm" onClick={() => navigate('/category/thuja')}>← Continue Shopping</Button>
              </div>
            </div>

            <CartSummary subtotal={subtotal} onContinue={() => navigate('/category/thuja')}/>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
