import { NavBar } from '../../components/organisms/NavBar';

export default {
  title: '🟠 Organisms/NavBar',
  component: NavBar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};

export const Default     = () => <NavBar/>;
export const ActiveTrees = () => <NavBar activeKey="trees"/>;
export const ActiveSale  = () => <NavBar activeKey="sale"/>;
