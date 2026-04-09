import { tokens as t } from '../../tokens';
import { useNavigate } from 'react-router-dom';
import { useState }    from 'react';

const FOOTER_LINKS = {
  Trees: [
    ['Thuja / Arborvitae', '/category/thuja'],
    ['Evergreen Trees',    '/category/evergreen'],
    ['Shade Trees',        '/category/shade'],
    ['Flowering Trees',    '/category/flowering'],
    ['Fruit Trees',        '/category/fruit'],
    ['Privacy Trees',      '/category/thuja'],
    ['Fast Growing Trees', '/category/evergreen'],
  ],
  'Customer Service': [
    ['Track My Order',     '#'],
    ['Shipping Info',      '#'],
    ['Returns & Refunds',  '#'],
    ['Plant Care Guides',  '#'],
    ['FAQ',                '#'],
    ['Contact Us',         '#'],
    ['Live Chat',          '#'],
  ],
  'About Us': [
    ['Our Story',          '#'],
    ['Our Nurseries',      '#'],
    ['Arrive & Thrive™',   '#'],
    ['Blog',               '#'],
    ['Press',              '#'],
    ['Careers',            '#'],
    ['Wholesale',          '#'],
  ],
};

const TRUST_BADGES = [
  { icon: '🌱', label: 'Arrive & Thrive™',    sub: 'Healthy plants guaranteed' },
  { icon: '🚚', label: 'Free Shipping',         sub: 'On orders over $99' },
  { icon: '⭐', label: '2M+ Happy Customers',   sub: 'Since 2012' },
  { icon: '📞', label: '24/7 Expert Support',   sub: 'Talk to a plant expert' },
];

const SOCIAL = [
  { name: 'Facebook', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
  { name: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
  { name: 'Pinterest', path: 'M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z' },
  { name: 'YouTube', path: 'M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z' },
];

/**
 * Footer — full site footer matching thetreecenter.com.
 * Newsletter · 4 link columns · Trust badges · Social · Legal
 */
export function Footer() {
  const navigate  = useNavigate();
  const [email, setEmail]   = useState('');
  const [subbed, setSubbed] = useState(false);

  const handleSubscribe = e => {
    e.preventDefault();
    if (email.trim()) { setSubbed(true); setEmail(''); }
  };

  const link = (path) => {
    if (path.startsWith('/')) navigate(path);
  };

  return (
    <footer style={{ background: t.color.footerBg, color: t.color.footerText, fontFamily: t.font.sans }}>

      {/* ── Trust Badges Strip ───────────────────────────────── */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: t.layout.maxWidth, margin: '0 auto', padding: `${t.space[8]}px ${t.space[8]}px` }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: t.space[6] }}>
            {TRUST_BADGES.map(({ icon, label, sub }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: t.space[4] }}>
                <span style={{ fontSize: 32, flexShrink: 0 }}>{icon}</span>
                <div>
                  <div style={{ color: '#fff', fontSize: t.fontSize.md, fontWeight: t.fontWeight.bold, marginBottom: 2 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: t.fontSize.sm, color: t.color.footerText }}>
                    {sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Footer Body ─────────────────────────────────── */}
      <div style={{ maxWidth: t.layout.maxWidth, margin: '0 auto', padding: `${t.space[12]}px ${t.space[8]}px` }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: t.space[8] }}>

          {/* Brand + Newsletter */}
          <div>
            {/* Logo */}
            <div style={{ marginBottom: t.space[6] }}>
              <div style={{ fontFamily: t.font.serif, fontSize: 10, fontStyle: 'italic', color: t.color.footerLink }}>the</div>
              <div style={{ fontFamily: t.font.serif, fontSize: 20, fontWeight: t.fontWeight.black, color: '#fff', letterSpacing: '0.12em', lineHeight: 1 }}>
                TREE CENTER
              </div>
              <div style={{ fontSize: 8, letterSpacing: '0.2em', color: t.color.footerText, fontWeight: t.fontWeight.semibold }}>
                PLANT SUPPLY CO.
              </div>
            </div>

            <p style={{ fontSize: t.fontSize.sm, lineHeight: t.lineHeight.relaxed, marginBottom: t.space[6], maxWidth: 280 }}>
              We ship healthy, beautiful trees directly to your door — backed by our Arrive &amp; Thrive™ guarantee. Trusted by over 2 million gardeners since 2012.
            </p>

            {/* Newsletter */}
            <div style={{ marginBottom: t.space[6] }}>
              <div style={{ fontSize: t.fontSize.base, fontWeight: t.fontWeight.bold, color: '#fff', marginBottom: t.space[3] }}>
                Get gardening tips &amp; exclusive deals
              </div>
              {subbed ? (
                <div style={{ fontSize: t.fontSize.base, color: t.color.teal, fontWeight: t.fontWeight.semibold }}>
                  ✓ You're subscribed! 🌿
                </div>
              ) : (
                <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: 0 }}>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    style={{
                      flex:         1,
                      border:       '1px solid rgba(255,255,255,0.15)',
                      borderRight:  'none',
                      borderRadius: `${t.radius.md}px 0 0 ${t.radius.md}px`,
                      padding:      '9px 12px',
                      fontSize:     t.fontSize.base,
                      background:   'rgba(255,255,255,0.08)',
                      color:        '#fff',
                      outline:      'none',
                      fontFamily:   t.font.sans,
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      background:   t.color.red,
                      color:        '#fff',
                      border:       'none',
                      borderRadius: `0 ${t.radius.md}px ${t.radius.md}px 0`,
                      padding:      '9px 16px',
                      fontSize:     t.fontSize.base,
                      fontWeight:   t.fontWeight.bold,
                      cursor:       'pointer',
                      whiteSpace:   'nowrap',
                      fontFamily:   t.font.sans,
                    }}
                  >
                    Subscribe
                  </button>
                </form>
              )}
              <div style={{ fontSize: t.fontSize.xs, color: t.color.muted, marginTop: t.space[2] }}>
                No spam, unsubscribe anytime.
              </div>
            </div>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: t.space[3] }}>
              {SOCIAL.map(({ name, path }) => (
                <a key={name} href="#" aria-label={name} style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: `background ${t.transition.fast}`,
                  flexShrink: 0,
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill={t.color.footerLink}>
                    <path d={path}/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <div style={{
                fontSize:      t.fontSize.xs,
                fontWeight:    t.fontWeight.bold,
                color:         '#fff',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom:  t.space[5],
              }}>
                {heading}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: t.space[3] }}>
                {links.map(([label, path]) => (
                  <li key={label}>
                    <span
                      onClick={() => link(path)}
                      style={{
                        color:          t.color.footerLink,
                        fontSize:       t.fontSize.sm,
                        cursor:         'pointer',
                        transition:     `color ${t.transition.fast}`,
                        textDecoration: 'none',
                        lineHeight:     1.4,
                      }}
                      onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                      onMouseLeave={e => e.currentTarget.style.color = t.color.footerLink}
                    >
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────── */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{
          maxWidth: t.layout.maxWidth, margin: '0 auto',
          padding:  `${t.space[5]}px ${t.space[8]}px`,
          display:  'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: t.space[4],
        }}>
          <div style={{ fontSize: t.fontSize.xs, color: t.color.muted }}>
            © {new Date().getFullYear()} The Tree Center, Inc. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: t.space[6] }}>
            {['Privacy Policy', 'Terms of Service', 'Accessibility', 'Sitemap'].map(l => (
              <span key={l} style={{ fontSize: t.fontSize.xs, color: t.color.muted, cursor: 'pointer', transition: `color ${t.transition.fast}` }}
                onMouseEnter={e => e.currentTarget.style.color = t.color.footerLink}
                onMouseLeave={e => e.currentTarget.style.color = t.color.muted}
              >{l}</span>
            ))}
          </div>
          {/* Payment icons */}
          <div style={{ display: 'flex', gap: t.space[2], alignItems: 'center' }}>
            {['Visa', 'MC', 'Amex', 'PayPal', 'Apple Pay'].map(p => (
              <div key={p} style={{
                background: 'rgba(255,255,255,0.12)', borderRadius: t.radius.sm,
                padding: '3px 7px', fontSize: 9, color: t.color.footerLink,
                fontWeight: t.fontWeight.bold, letterSpacing: '0.03em',
              }}>{p}</div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
