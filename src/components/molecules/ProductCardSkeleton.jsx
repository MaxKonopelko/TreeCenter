import { tokens as t } from '../../tokens';
import { Skeleton }     from '../atoms/Skeleton';

/**
 * ProductCardSkeleton — loading placeholder for ProductCard.
 */
export function ProductCardSkeleton() {
  return (
    <div>
      <Skeleton height={0} style={{ aspectRatio: '1/1', height: 'auto', marginBottom: 9, borderRadius: t.radius.lg }} />
      <Skeleton height={14} width="80%"  style={{ marginBottom: 6 }} />
      <Skeleton height={12} width="50%"  />
    </div>
  );
}

export default ProductCardSkeleton;
