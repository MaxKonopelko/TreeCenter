import { FilterGroup } from '../../components/molecules/FilterGroup';

export default {
  title: '🟡 Molecules/FilterGroup',
  component: FilterGroup,
  tags: ['autodocs'],
};

export const Height   = () => <div style={{ width: 230 }}><FilterGroup title="Mature Height" options={['Under 3 ft','3–6 ft','6–15 ft','15–30 ft','30+ ft']} defaultOpen/></div>;
export const GrowthRate = () => <div style={{ width: 230 }}><FilterGroup title="Growth Rate" options={['Slow','Medium','Fast']} defaultOpen/></div>;
export const Collapsed = () => <div style={{ width: 230 }}><FilterGroup title="Sun Exposure" options={['Full Sun','Part Shade','Full Shade']}/></div>;
