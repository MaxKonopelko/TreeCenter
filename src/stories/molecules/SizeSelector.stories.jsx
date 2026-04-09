import { useState } from 'react';
import { SizeSelector } from '../../components/molecules/SizeSelector';
import { SIZES } from '../../data/plants';

export default {
  title: '🟡 Molecules/SizeSelector',
  component: SizeSelector,
  tags: ['autodocs'],
};

export const Default = () => {
  const [sel, setSel] = useState(0);
  return (
    <div style={{ maxWidth: 420 }}>
      <SizeSelector sizes={SIZES} basePrice={19.50} selected={sel} onSelect={setSel}/>
    </div>
  );
};
