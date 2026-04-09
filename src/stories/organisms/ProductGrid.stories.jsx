import { ProductGrid } from '../../components/organisms/ProductGrid';
import { PLANTS }      from '../../data/plants';

export default {
  title: '🟠 Organisms/ProductGrid',
  component: ProductGrid,
  tags: ['autodocs'],
};

export const Default   = () => <ProductGrid plants={PLANTS.slice(0,6)}/>;
export const Loading   = () => <ProductGrid loading={true} skeletonCount={6}/>;
export const Empty     = () => <ProductGrid plants={[]}/>;
export const FourCol   = () => <ProductGrid plants={PLANTS.slice(0,4)} columns={4}/>;
