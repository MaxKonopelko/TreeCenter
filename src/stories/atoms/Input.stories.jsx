import { Input } from '../../components/atoms/Input';

export default {
  title: '🔵 Atoms/Input',
  component: Input,
  tags: ['autodocs'],
};

export const Text     = () => <Input label="Email Address" type="email" placeholder="you@example.com"/>;
export const Password = () => <Input label="Password" type="password" placeholder="••••••••"/>;
export const Search   = () => <Input placeholder="Search trees..." fullWidth={false}/>;
