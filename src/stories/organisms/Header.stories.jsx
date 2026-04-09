import { Header } from '../../components/organisms/Header';

export default {
  title: '🟠 Organisms/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [(S) => <div style={{ background: '#f7f7f5' }}><S/></div>],
};

export const Default   = () => <Header cartCount={0}/>;
export const WithItems = () => <Header cartCount={3}/>;
