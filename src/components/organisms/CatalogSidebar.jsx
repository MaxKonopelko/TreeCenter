import { useState }    from 'react';
import { tokens as t } from '../../tokens';
import { Select }      from '../atoms/Select';
import { Toggle }      from '../atoms/Toggle';
import { ZonePicker }  from '../molecules/ZonePicker';
import { FilterGroup } from '../molecules/FilterGroup';

export function CatalogSidebar({ resultCount = 0, sort, onSortChange, zones, onZoneToggle }) {
  const [locOn, setLocOn] = useState(false);

  return (
    <aside style={{ fontSize: t.fontSize.base }}>
      <div style={{ color: t.color.gray, marginBottom: t.space[4], fontSize: t.fontSize.sm }}>
        {resultCount} results found
      </div>

      {/* Sort */}
      <div style={{ marginBottom: t.space[5], paddingBottom: t.space[5], borderBottom: `1px solid ${t.color.border}` }}>
        <Select
          label="Sort by:"
          value={sort}
          onChange={e => onSortChange?.(e.target.value)}
          options={['Popularity','Price: Low to High','Price: High to Low','Newest','Top Rated']}
        />
      </div>

      {/* Location */}
      <div style={{ marginBottom: t.space[5], paddingBottom: t.space[5], borderBottom: `1px solid ${t.color.border}` }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: t.space[3] }}>
          <span style={{ fontWeight: t.fontWeight.bold, color: t.color.dark }}>Location</span>
          <Toggle on={locOn} onToggle={() => setLocOn(v => !v)}/>
        </div>
        <p style={{ fontSize: t.fontSize.sm, color: t.color.gray, margin:`0 0 ${t.space[2]}px`, lineHeight: t.lineHeight.relaxed }}>
          Enable the location filter to improve your search results.
        </p>
        <button style={{ background:'none', border:'none', color: t.color.orange, fontSize: t.fontSize.sm + 0.5, cursor:'pointer', padding:0, fontWeight: t.fontWeight.semibold, fontFamily: t.font.sans }}>
          Change Location ›
        </button>
      </div>

      {/* Hardiness Zone */}
      <div style={{ marginBottom: t.space[5], paddingBottom: t.space[5], borderBottom: `1px solid ${t.color.border}` }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: t.space[4] }}>
          <span style={{ fontWeight: t.fontWeight.bold, color: t.color.dark }}>Hardiness Zone</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={t.color.muted} strokeWidth="2.5">
            <polyline points="18 15 12 9 6 15"/>
          </svg>
        </div>
        <ZonePicker selected={zones} onToggle={onZoneToggle}/>
      </div>

      <FilterGroup title="Mature Height"  options={['Under 3 ft','3–6 ft','6–15 ft','15–30 ft','30+ ft']}/>
      <FilterGroup title="Growth Rate"    options={['Slow','Medium','Fast']}/>
      <FilterGroup title="Sun Exposure"   options={['Full Sun','Part Shade','Full Shade']}/>
      <FilterGroup title="Features"       options={['Deer Resistant','Drought Tolerant','Privacy Screen','Wildlife Habitat']}/>
    </aside>
  );
}

export default CatalogSidebar;
