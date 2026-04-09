import { tokens as t } from '../../tokens';

export function LiveChat() {
  return (
    <div
      style={{
        position:'fixed', right:0, top:'50%',
        background: t.color.red, color:'#fff',
        padding:`${t.space[4] - 2}px ${t.space[2] - 1}px`,
        fontSize: t.fontSize.xs, fontWeight: t.fontWeight.black,
        letterSpacing:'0.1em', cursor:'pointer',
        borderRadius:`${t.radius.md}px 0 0 ${t.radius.md}px`,
        zIndex: t.z.sticky + 10,
        writingMode:'vertical-lr',
        transform:'translateY(-50%) rotate(180deg)',
        boxShadow:'-2px 2px 10px rgba(0,0,0,0.22)',
        userSelect:'none',
        transition:`opacity ${t.transition.fast}`,
      }}
      onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
    >
      💬 24/7 LIVE
    </div>
  );
}

export default LiveChat;
