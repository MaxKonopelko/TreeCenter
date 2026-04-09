import { ProductCard } from '../../components/molecules/ProductCard';
import { PLANTS }      from '../../data/plants';

export default {
  title: '🟡 Molecules/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  decorators: [(S) => <div style={{ maxWidth:200 }}><S/></div>],
};

export const Default    = () => <ProductCard plant={PLANTS[0]}/>;
export const OnSale     = () => <ProductCard plant={PLANTS[1]}/>;
export const OutOfStock = () => <ProductCard plant={PLANTS[8]}/>;
export const GoldTree   = () => <ProductCard plant={PLANTS[3]}/>;

export const Grid = () => (
  <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }}>
    {PLANTS.slice(0,8).map(p => <ProductCard key={p.id} plant={p}/>)}
  </div>
);
