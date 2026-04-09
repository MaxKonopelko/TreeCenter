import { useState } from 'react';
import { ZonePicker } from '../../components/molecules/ZonePicker';

export default {
  title: '🟡 Molecules/ZonePicker',
  component: ZonePicker,
  tags: ['autodocs'],
};

export const Default = () => {
  const [sel, setSel] = useState([]);
  const toggle = z => setSel(s => s.includes(z) ? s.filter(x => x !== z) : [...s, z]);
  return <div style={{ width: 230 }}><ZonePicker selected={sel} onToggle={toggle}/></div>;
};

export const Preselected = () => (
  <div style={{ width: 230 }}><ZonePicker selected={[5,6,7]}/></div>
);
