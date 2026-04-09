import { tokens as t } from '../../tokens';

const variants = {
  primary:   { bg: t.color.red,        color: '#fff', border: 'none',                          hoverBg: '#d43d22' },
  secondary: { bg: '#fff',             color: t.color.navy, border: `1px solid ${t.color.border}`, hoverBg: '#f5f5f3' },
  navy:      { bg: t.color.navy,       color: '#fff', border: 'none',                          hoverBg: '#253446' },
  teal:      { bg: t.color.teal,       color: '#fff', border: 'none',                          hoverBg: '#3d8a7d' },
  ghost:     { bg: 'transparent',      color: t.color.navy, border: `1px solid ${t.color.navy}`, hoverBg: 'rgba(28,43,58,0.06)' },
  link:      { bg: 'transparent',      color: t.color.orange, border: 'none',                  hoverBg: 'transparent' },
};

const sizes = {
  xs: { padding: '4px 10px',  fontSize: t.fontSize.xs,   height: 26 },
  sm: { padding: '6px 14px',  fontSize: t.fontSize.sm,   height: 32 },
  md: { padding: '9px 20px',  fontSize: t.fontSize.base, height: 38 },
  lg: { padding: '12px 28px', fontSize: t.fontSize.md,   height: 46 },
  xl: { padding: '14px 36px', fontSize: t.fontSize.lg,   height: 52 },
};

/**
 * Button — primary interactive element.
 * variant × size × loading × disabled × fullWidth × icon × type
 */
export function Button({
  children,
  variant   = 'primary',
  size      = 'md',
  type      = 'button',
  fullWidth = false,
  loading   = false,
  disabled  = false,
  icon,
  iconRight,
  onClick,
  style: extra = {},
}) {
  const v = variants[variant] || variants.primary;
  const s = sizes[size]       || sizes.md;
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={isDisabled ? undefined : onClick}
      style={{
        display:        'inline-flex',
        alignItems:     'center',
        justifyContent: 'center',
        gap:            6,
        width:          fullWidth ? '100%' : 'auto',
        height:         s.height,
        padding:        s.padding,
        fontSize:       s.fontSize,
        fontWeight:     t.fontWeight.bold,
        fontFamily:     t.font.sans,
        letterSpacing:  '0.02em',
        borderRadius:   t.radius.md,
        cursor:         isDisabled ? 'not-allowed' : 'pointer',
        opacity:        isDisabled ? 0.55 : 1,
        transition:     `background ${t.transition.fast}, box-shadow ${t.transition.fast}`,
        background:     v.bg,
        color:          v.color,
        border:         v.border || 'none',
        whiteSpace:     'nowrap',
        textDecoration: 'none',
        lineHeight:     1,
        ...extra,
      }}
      onMouseEnter={e => { if (!isDisabled) e.currentTarget.style.background = v.hoverBg; }}
      onMouseLeave={e => { e.currentTarget.style.background = v.bg; }}
    >
      {loading ? (
        <>
          <span style={{ animation: 'spin 0.8s linear infinite', display: 'inline-block' }}>⏳</span>
          Loading…
        </>
      ) : (
        <>
          {icon && <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span>}
          {children}
          {iconRight && <span style={{ display: 'flex', alignItems: 'center' }}>{iconRight}</span>}
        </>
      )}
    </button>
  );
}

export default Button;
