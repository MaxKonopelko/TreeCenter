import { tokens as t } from '../../tokens';

export function TopBanner({ text }) {
  return (
    <div style={{
      background: t.color.navy, color:'#fff',
      textAlign:'center', padding:`${t.space[2] + 1}px ${t.space[4]}px`,
      fontSize: t.fontSize.sm, letterSpacing:'0.04em', fontWeight: t.fontWeight.medium,
      fontFamily: t.font.sans,
    }}>
      {text || <>🚚 NOW SHIPPING! 10% OFF SPRING ORDER! CODE: <strong>SPRING10</strong></>}
    </div>
  );
}
export default TopBanner;
