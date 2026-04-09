import { tokens as t }            from '../../tokens';
import { ProductCard }            from '../molecules/ProductCard';
import { ProductCardSkeleton }    from '../molecules/ProductCardSkeleton';
import { EmptyState }             from '../molecules/EmptyState';

/**
 * ProductGrid — responsive grid of ProductCards.
 * Handles loading skeletons and empty state automatically.
 */
export function ProductGrid({
  plants    = [],
  loading   = false,
  columns   = 'auto',
  skeletonCount = 8,
  emptyTitle    = 'No plants found',
  emptyMessage  = 'Try adjusting your filters or browse another category.',
  onEmptyAction,
}) {
  const cols = columns === 'auto'
    ? 'repeat(auto-fill, minmax(168px, 1fr))'
    : `repeat(${columns}, 1fr)`;

  if (loading) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: cols, gap: `${t.space[6]}px ${t.space[4]}px` }}>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i}/>
        ))}
      </div>
    );
  }

  if (!plants.length) {
    return (
      <EmptyState
        title={emptyTitle}
        message={emptyMessage}
        action={onEmptyAction}
        actionLabel="Browse All Plants"
      />
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: cols, gap: `${t.space[6]}px ${t.space[4]}px` }}>
      {plants.map(p => <ProductCard key={p.id} plant={p}/>)}
    </div>
  );
}

export default ProductGrid;
