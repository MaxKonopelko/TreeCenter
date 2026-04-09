import { tokens as t } from '../../tokens';

/**
 * Skeleton — animated loading placeholder.
 * Use width/height/radius to match the element it replaces.
 */
export function Skeleton({ width = '100%', height = 16, radius, style: extra = {} }) {
  return (
    <div style={{
      width,
      height,
      borderRadius: radius ?? t.radius.md,
      background:   'linear-gradient(90deg, #e8e8e6 25%, #f0f0ee 50%, #e8e8e6 75%)',
      backgroundSize: '200% 100%',
      animation:    'shimmer 1.4s infinite',
      ...extra,
    }}/>
  );
}

// Inject keyframe once
if (typeof document !== 'undefined' && !document.getElementById('tc-skeleton-style')) {
  const style = document.createElement('style');
  style.id = 'tc-skeleton-style';
  style.textContent = `
    @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes slideIn { from{transform:translateX(110%);opacity:0} to{transform:translateX(0);opacity:1} }
    @keyframes fadeOut { from{opacity:1} to{opacity:0} }
  `;
  document.head.appendChild(style);
}

export default Skeleton;
