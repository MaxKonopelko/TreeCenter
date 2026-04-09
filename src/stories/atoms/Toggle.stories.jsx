import { useState } from 'react';
import { Toggle } from '../../components/atoms/Toggle';

export default {
  title: '🔵 Atoms/Toggle',
  component: Toggle,
  tags: ['autodocs'],
};

export const Default = () => {
  const [on, setOn] = useState(false);
  return <Toggle on={on} onToggle={() => setOn(v => !v)} label="Location Filter"/>;
};

export const On  = () => <Toggle on={true}  onToggle={() => {}}/>;
export const Off = () => <Toggle on={false} onToggle={() => {}}/>;
