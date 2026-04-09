import { Button } from '../../components/atoms/Button';

export default {
  title: '🔵 Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant:  { control:'select', options:['primary','secondary','navy','teal','ghost','link'] },
    size:     { control:'select', options:['xs','sm','md','lg','xl'] },
    fullWidth:{ control:'boolean' },
    loading:  { control:'boolean' },
    disabled: { control:'boolean' },
    children: { control:'text' },
  },
};

const T = args => <Button {...args}/>;

export const Primary   = T.bind({}); Primary.args   = { children:'Add to Cart',       variant:'primary' };
export const Secondary = T.bind({}); Secondary.args = { children:'Continue Shopping', variant:'secondary' };
export const Navy      = T.bind({}); Navy.args      = { children:'Apply Code',        variant:'navy' };
export const Teal      = T.bind({}); Teal.args      = { children:'Added ✓',           variant:'teal' };
export const Ghost     = T.bind({}); Ghost.args     = { children:'View All →',        variant:'ghost' };
export const Loading   = T.bind({}); Loading.args   = { children:'Loading',           loading:true };
export const Disabled  = T.bind({}); Disabled.args  = { children:'Out of Stock',      disabled:true };
export const FullWidth = T.bind({}); FullWidth.args = { children:'Proceed to Checkout', fullWidth:true, size:'lg' };

export const AllVariants = () => (
  <div style={{ display:'flex', gap:12, flexWrap:'wrap', alignItems:'center' }}>
    {['primary','secondary','navy','teal','ghost','link'].map(v => (
      <Button key={v} variant={v}>{v}</Button>
    ))}
  </div>
);

export const AllSizes = () => (
  <div style={{ display:'flex', gap:12, alignItems:'center' }}>
    {['xs','sm','md','lg','xl'].map(s => (
      <Button key={s} size={s}>Size {s}</Button>
    ))}
  </div>
);
