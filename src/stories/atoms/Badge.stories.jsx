import { Badge } from '../../components/atoms/Badge';

export default {
  title: '🔵 Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    preset: { control: 'select', options: ['sale','new','bestseller','outOfStock','topRated','tag'] },
    label:  { control: 'text' },
    pill:   { control: 'boolean' },
  },
};

const T = args => <Badge {...args}/>;

export const Sale       = T.bind({}); Sale.args       = { label: 'Up to 22% off!', preset: 'sale' };
export const OutOfStock = T.bind({}); OutOfStock.args = { label: 'Out of Stock',   preset: 'outOfStock' };
export const New        = T.bind({}); New.args        = { label: 'New Arrival',    preset: 'new' };
export const Tag        = T.bind({}); Tag.args        = { label: 'Deer Resistant', preset: 'tag' };

export const AllPresets = () => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    {['sale','new','bestseller','outOfStock','topRated','tag'].map(p => (
      <Badge key={p} label={p} preset={p}/>
    ))}
  </div>
);
