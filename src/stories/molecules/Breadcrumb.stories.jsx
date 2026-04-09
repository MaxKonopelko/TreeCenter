import { Breadcrumb } from '../../components/molecules/Breadcrumb';

export default {
  title: '🟡 Molecules/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
};

export const Default = () => (
  <Breadcrumb items={[
    { label: 'Home',           onClick: () => {} },
    { label: 'Evergreen Trees',onClick: () => {} },
    { label: 'Thuja Trees' },
  ]}/>
);

export const TwoLevels = () => (
  <Breadcrumb items={[
    { label: 'Home',            onClick: () => {} },
    { label: 'Shopping Cart' },
  ]}/>
);
