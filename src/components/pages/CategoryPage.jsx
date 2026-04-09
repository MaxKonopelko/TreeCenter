import { useState }        from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tokens as t }     from '../../tokens';
import { Breadcrumb }      from '../molecules/Breadcrumb';
import { CatalogSidebar }  from '../organisms/CatalogSidebar';
import { ProductGrid }     from '../organisms/ProductGrid';
import { PLANTS, CATEGORIES } from '../../data/plants';

export function CategoryPage() {
  const { catId }  = useParams();
  const navigate   = useNavigate();
  const [sort,  setSort]  = useState('Popularity');
  const [zones, setZones] = useState([]);

  const catInfo = CATEGORIES.find(c => c.id === catId) || CATEGORIES[0];
  const plants  = PLANTS.filter(p => p.cat === catId);

  const sortedPlants = [...plants].sort((a, b) => {
    if (sort === 'Price: Low to High')  return a.priceMin - b.priceMin;
    if (sort === 'Price: High to Low')  return b.priceMin - a.priceMin;
    if (sort === 'Top Rated')           return b.rating - a.rating;
    return b.reviews - a.reviews; // Popularity
  });

  const filtered = zones.length
    ? sortedPlants.filter(p => zones.some(z => {
        const [min, max] = p.zones.split('–').map(Number);
        return z >= min && z <= max;
      }))
    : sortedPlants;

  const crumbs = [
    { label:'Home', onClick: () => navigate('/') },
    ...catInfo.breadcrumb.map((l, i) => ({
      label: l,
      onClick: i < catInfo.breadcrumb.length - 1 ? () => {} : null,
    })),
  ];

  return (
    <div>
      <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`${t.space[4] - 2}px ${t.space[8]}px` }}>
        <Breadcrumb items={crumbs}/>
      </div>

      {/* Title */}
      <div style={{ textAlign:'center', padding:`${t.space[2]}px ${t.space[8]}px ${t.space[7]}px` }}>
        <h1 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['5xl'], fontWeight: t.fontWeight.bold, color: t.color.dark, margin:`0 0 ${t.space[3]}px` }}>
          {catInfo.label}
        </h1>
        <p style={{ fontSize: t.fontSize.md, color: t.color.gray, margin:0 }}>{catInfo.subtitle}</p>
      </div>

      <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`0 ${t.space[8]}px ${t.space[14]}px`, display:'grid', gridTemplateColumns:`${t.layout.sidebarWidth}px 1fr`, gap: t.space[9] }}>
        <CatalogSidebar
          resultCount={filtered.length}
          sort={sort}
          onSortChange={setSort}
          zones={zones}
          onZoneToggle={z => setZones(s => s.includes(z) ? s.filter(x => x !== z) : [...s, z])}
        />
        <main>
          <ProductGrid
            plants={filtered}
            emptyTitle="No plants match your filters"
            emptyMessage="Try removing a zone filter or clearing your selection."
            onEmptyAction={() => setZones([])}
          />
        </main>
      </div>
    </div>
  );
}

export default CategoryPage;
