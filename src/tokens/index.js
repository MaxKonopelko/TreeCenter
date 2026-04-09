/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║  TREE CENTER — DESIGN TOKENS  v2                         ║
 * ║  Single source of truth. Import { tokens as t } in       ║
 * ║  every component. Never hardcode values.                 ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * Color reference from thetreecenter.com:
 *   Navy  #1c2b3a  — header/nav/footer background
 *   Red   #e8472a  — CTAs, sale badges, live-chat
 *   Teal  #4a9a8c  — active breadcrumb underline, zone buttons
 *   Orange #d4611a — text links ("Change Location ›")
 */

export const tokens = {
  // ── Colors ────────────────────────────────────────────────
  color: {
    // Brand
    navy:       '#1c2b3a',
    red:        '#e8472a',
    teal:       '#4a9a8c',
    orange:     '#d4611a',

    // Text
    dark:       '#1a1a1a',
    gray:       '#555555',
    muted:      '#888888',
    light:      '#bbbbbb',

    // UI
    border:     '#e2e2e0',
    bg:         '#f7f7f5',
    bgAlt:      '#efefec',   // image placeholder, card bg
    white:      '#ffffff',

    // Semantic
    success:    '#2d8653',
    warning:    '#f5a623',
    error:      '#e8472a',

    // Footer specific
    footerBg:   '#1c2b3a',
    footerText: '#a0adb8',
    footerLink: '#cdd5dc',
  },

  // ── Typography ────────────────────────────────────────────
  font: {
    serif: "Georgia, 'Times New Roman', serif",
    sans:  "'Helvetica Neue', Arial, sans-serif",
  },

  fontSize: {
    xs:   11,
    sm:   12,
    base: 13,
    md:   14,
    lg:   16,
    xl:   18,
    '2xl': 22,
    '3xl': 28,
    '4xl': 32,
    '5xl': 44,
  },

  fontWeight: {
    regular:  400,
    medium:   500,
    semibold: 600,
    bold:     700,
    black:    800,
  },

  lineHeight: {
    tight:  1.2,
    normal: 1.5,
    relaxed:1.7,
  },

  // ── Spacing (4px base grid) ───────────────────────────────
  space: {
    1:  4,
    2:  8,
    3:  12,
    4:  16,
    5:  20,
    6:  24,
    7:  28,
    8:  32,
    9:  36,
    10: 40,
    12: 48,
    14: 56,
    16: 64,
  },

  // ── Border Radius ─────────────────────────────────────────
  radius: {
    sm:   4,
    md:   6,
    lg:   8,
    xl:   10,
    '2xl':12,
    pill: 20,
    full: 9999,
  },

  // ── Shadows ───────────────────────────────────────────────
  shadow: {
    xs:  '0 1px 2px rgba(0,0,0,0.05)',
    sm:  '0 1px 4px rgba(0,0,0,0.08)',
    md:  '0 4px 12px rgba(0,0,0,0.10)',
    lg:  '0 8px 24px rgba(0,0,0,0.14)',
    xl:  '0 16px 40px rgba(0,0,0,0.16)',
  },

  // ── Transitions ───────────────────────────────────────────
  transition: {
    fast:   '0.15s ease',
    normal: '0.25s ease',
    slow:   '0.4s ease',
  },

  // ── Layout ────────────────────────────────────────────────
  layout: {
    maxWidth:      1280,
    sidebarWidth:  230,
    headerHeight:  74,
    navHeight:     44,
    footerTop:     80,
  },

  // ── Z-index ───────────────────────────────────────────────
  z: {
    base:    1,
    card:    10,
    sticky:  100,
    overlay: 200,
    modal:   300,
    toast:   400,
  },
};

export default tokens;
