import { tokens as t } from '../../tokens';
import { Badge }        from '../atoms/Badge';
import { useWishlist }  from '../../hooks/useWishlist';
import { useToast }     from '../../hooks/useToast';
import { useNavigate }  from 'react-router-dom';

/**
 * ProductCard — catalog grid item.
 * Wishlist state is global (persisted). Navigate via React Router.
 */
export function ProductCard({ plant }) {
  const { toggle, isWished } = useWishlist();
  const toast    = useToast();
  const navigate = useNavigate();
  const wished   = isWished(plant.id);

  const handleWish = e => {
    e.stopPropagation();
    toggle(plant.id);
    toast.success(wished ? 'Removed from wishlist' : `${plant.name} saved!`);
  };

  return (
    <div
      style={{ cursor: 'pointer' }}
      onClick={() => navigate(`/product/${plant.id}`)}
    >
      {/* Image wrapper */}
      <div
        style={{
          position: 'relative', background: t.color.bgAlt,
          borderRadius: t.radius.lg, overflow: 'hidden', marginBottom: 9,
        }}
        onMouseEnter={e => e.currentTarget.querySelector('img').style.transform = 'scale(1.04)'}
        onMouseLeave={e => e.currentTarget.querySelector('img').style.transform = 'scale(1)'}
      >
        {/* Badges */}
        {plant.sale && !plant.outOfStock && (
          <div style={{ position: 'absolute', top: 8, left: 8, zIndex: t.z.card, pointerEvents: 'none' }}>
            <Badge label="Up to 22% off!" preset="sale"/>
          </div>
        )}
        {plant.outOfStock && (
          <div style={{ position: 'absolute', top: 8, left: 8, zIndex: t.z.card }}>
            <Badge label="Out of Stock" preset="outOfStock"/>
          </div>
        )}

        {/* Wishlist btn */}
        <button
          onClick={handleWish}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          style={{
            position: 'absolute', top: 8, right: 8, zIndex: t.z.card + 1,
            background: 'rgba(255,255,255,0.9)', border: 'none',
            borderRadius: '50%', width: 30, height: 30,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', padding: 0,
            boxShadow: t.shadow.sm,
            transition: `transform ${t.transition.fast}`,
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <svg width="14" height="14" viewBox="0 0 24 24"
            fill={wished ? t.color.red : 'none'}
            stroke={wished ? t.color.red : '#aaa'} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>

        {/* Photo */}
        <img
          src={plant.img}
          alt={plant.name}
          loading="lazy"
          style={{
            width: '100%', aspectRatio: '1/1', objectFit: 'cover', display: 'block',
            transition: `transform ${t.transition.slow}`,
          }}
        />

        {/* Zones pill */}
        <div style={{
          position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
          background: 'rgba(20,20,20,0.68)', color: '#fff',
          fontSize: t.fontSize.xs, padding: '3px 10px',
          borderRadius: t.radius.pill, whiteSpace: 'nowrap',
          fontWeight: t.fontWeight.medium, fontFamily: t.font.sans,
        }}>
          Zones {plant.zones}
        </div>
      </div>

      {/* Info */}
      <div style={{ fontSize: t.fontSize.base, fontWeight: t.fontWeight.bold, color: t.color.dark, marginBottom: 3, lineHeight: t.lineHeight.tight + 0.1 }}>
        {plant.name}
      </div>
      <div style={{ fontSize: t.fontSize.sm, color: t.color.gray }}>
        {plant.outOfStock
          ? <span style={{ color: t.color.muted }}>Currently Unavailable</span>
          : `$${plant.priceMin.toFixed(2)} – $${plant.priceMax.toFixed(2)}`}
      </div>
    </div>
  );
}

export default ProductCard;
