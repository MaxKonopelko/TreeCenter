import { tokens as t } from '../../tokens';
export function Divider({ spacing = t.space[4] }) {
  return <hr style={{ border:'none', borderTop:`1px solid ${t.color.border}`, margin:`${spacing}px 0` }}/>;
}
export default Divider;
