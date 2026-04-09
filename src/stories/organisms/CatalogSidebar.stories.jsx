import { useState } from 'react';
import { CatalogSidebar } from '../../components/organisms/CatalogSidebar';

export default {
  title: '🟠 Organisms/CatalogSidebar',
  component: CatalogSidebar,
  tags: ['autodocs'],
  decorators: [(S) => <div style={{ width: 260, padding: 16, background: '#f7f7f5' }}><S/></div>],
};

export const Default = () => {
  const [sort,  setSort]  = useState('Popularity');
  const [zones, setZones] = useState([]);
  return (
    <CatalogSidebar
      resultCount={14}
      sort={sort}
      onSortChange={setSort}
      zones={zones}
      onZoneToggle={z => setZones(s => s.includes(z) ? s.filter(x => x !== z) : [...s, z])}
    />
  );
};
