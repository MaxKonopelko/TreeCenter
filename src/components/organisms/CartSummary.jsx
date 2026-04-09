import { useState }    from 'react';
import { tokens as t } from '../../tokens';
import { Button }      from '../atoms/Button';

export function CartSummary({ subtotal = 0, onCheckout, onContinue }) {
  const [code,     setCode]     = useState('');
  const [discount, setDiscount] = useState(0);
  const [codeMsg,  setCodeMsg]  = useState('');

  const freeShipping = subtotal >= 99;
  const shipping     = freeShipping ? 0 : 9.99;
  const discountAmt  = subtotal * discount;
  const total        = subtotal + shipping - discountAmt;

  const applyCode = () => {
    if (code.trim().toUpperCase() === 'SPRING10') {
      setDiscount(0.1);
      setCodeMsg('✓ 10% discount applied!');
    } else {
      setCodeMsg('Invalid code. Try SPRING10');
    }
  };

  return (
    <div style={{ background: t.color.white, borderRadius: t.radius.xl, border: `1px solid ${t.color.border}`, padding: t.space[6] }}>
      <h3 style={{ fontFamily: t.font.serif, fontSize: t.fontSize.xl, fontWeight: t.fontWeight.bold, margin: `0 0 ${t.space[5]}px`, color: t.color.dark }}>
        Order Summary
      </h3>

      {[
        { k:'Subtotal',  v:`$${subtotal.toFixed(2)}`, color: null },
        { k:'Shipping',  v: freeShipping ? 'FREE' : `$${shipping.toFixed(2)}`, color: freeShipping ? t.color.teal : null },
        discount ? { k:'Discount (SPRING10)', v:`-$${discountAmt.toFixed(2)}`, color: t.color.teal } : null,
      ].filter(Boolean).map(({ k, v, color }) => (
        <div key={k} style={{ display:'flex', justifyContent:'space-between', marginBottom: t.space[3], fontSize: t.fontSize.base, color: t.color.gray }}>
          <span>{k}</span>
          <span style={{ fontWeight: t.fontWeight.semibold, color: color || t.color.dark }}>{v}</span>
        </div>
      ))}

      <div style={{ borderTop:`2px solid ${t.color.border}`, paddingTop: t.space[4], marginBottom: t.space[5], display:'flex', justifyContent:'space-between', fontSize: t.fontSize.lg, fontWeight: t.fontWeight.black, color: t.color.dark }}>
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      {/* Promo */}
      <div style={{ marginBottom: t.space[4] }}>
        <div style={{ display:'flex', gap:0, marginBottom: t.space[2] }}>
          <input value={code} onChange={e => setCode(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && applyCode()}
            placeholder="Promo code (SPRING10)"
            style={{
              flex:1, border:`1px solid ${t.color.border}`, borderRight:'none',
              borderRadius:`${t.radius.md}px 0 0 ${t.radius.md}px`,
              padding:'9px 12px', fontSize: t.fontSize.base,
              fontFamily: t.font.sans, outline:'none', color: t.color.dark,
            }}
          />
          <button onClick={applyCode} style={{
            background: t.color.navy, color:'#fff', border:'none',
            borderRadius:`0 ${t.radius.md}px ${t.radius.md}px 0`,
            padding:'9px 14px', fontSize: t.fontSize.base,
            fontWeight: t.fontWeight.bold, cursor:'pointer', fontFamily: t.font.sans,
          }}>Apply</button>
        </div>
        {codeMsg && <div style={{ fontSize: t.fontSize.xs, color: discount ? t.color.teal : t.color.error, fontWeight: t.fontWeight.semibold }}>{codeMsg}</div>}
      </div>

      <Button variant="primary" fullWidth size="lg" onClick={onCheckout} style={{ marginBottom: t.space[2] }}>
        Proceed to Checkout
      </Button>
      <Button variant="secondary" fullWidth onClick={onContinue}>
        Continue Shopping
      </Button>

      {!freeShipping && subtotal > 0 && (
        <div style={{ marginTop: t.space[4], background:'#fff8e1', borderRadius: t.radius.md, padding:`${t.space[3]}px ${t.space[3]}px`, fontSize: t.fontSize.xs, color:'#7a5f00', textAlign:'center' }}>
          Add <strong>${(99 - subtotal).toFixed(2)}</strong> more for <strong>FREE shipping!</strong>
        </div>
      )}

      {/* Trust mini */}
      <div style={{ marginTop: t.space[5], borderTop:`1px solid ${t.color.border}`, paddingTop: t.space[4], display:'flex', flexDirection:'column', gap: t.space[2] }}>
        {['🔒 Secure checkout — SSL encrypted', '🌱 Healthy plant guarantee', '🚚 Ships within 1–2 business days'].map(l => (
          <div key={l} style={{ fontSize: t.fontSize.xs, color: t.color.gray }}>{l}</div>
        ))}
      </div>
    </div>
  );
}

export default CartSummary;
