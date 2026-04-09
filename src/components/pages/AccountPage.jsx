import { useState }    from 'react';
import { useNavigate } from 'react-router-dom';
import { tokens as t } from '../../tokens';
import { Button }      from '../atoms/Button';
import { Input }       from '../atoms/Input';
import { Breadcrumb }  from '../molecules/Breadcrumb';
import { useToast }    from '../../hooks/useToast';

export function AccountPage() {
  const navigate = useNavigate();
  const toast    = useToast();
  const [tab,  setTab]  = useState('login');
  const [form, setForm] = useState({ email:'', pass:'', name:'', confirm:'' });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleLogin = e => {
    e.preventDefault();
    toast.success('Welcome back! 🌿');
  };

  const handleRegister = e => {
    e.preventDefault();
    if (form.pass !== form.confirm) { toast.error('Passwords do not match'); return; }
    toast.success('Account created! Welcome to The Tree Center 🌲');
  };

  return (
    <div>
      <div style={{ maxWidth: t.layout.maxWidth, margin:'0 auto', padding:`${t.space[4] - 2}px ${t.space[8]}px` }}>
        <Breadcrumb items={[{ label:'Home', onClick: () => navigate('/') }, { label:'My Account' }]}/>
      </div>

      <div style={{ maxWidth:480, margin:'0 auto', padding:`${t.space[5]}px ${t.space[8]}px ${t.space[16]}px` }}>
        <h1 style={{ fontFamily: t.font.serif, fontSize: t.fontSize['4xl'], fontWeight: t.fontWeight.bold, textAlign:'center', marginBottom: t.space[7], color: t.color.dark }}>
          My Account
        </h1>

        <div style={{ background: t.color.white, borderRadius: t.radius.xl, border:`1px solid ${t.color.border}`, overflow:'hidden', boxShadow: t.shadow.sm }}>
          {/* Tabs */}
          <div style={{ display:'flex', borderBottom:`1px solid ${t.color.border}` }}>
            {[['login','Sign In'],['register','Create Account']].map(([id, l]) => (
              <button key={id} onClick={() => setTab(id)} style={{
                flex:1, padding: t.space[4], background:'none', border:'none',
                cursor:'pointer', fontSize: t.fontSize.base, fontWeight: t.fontWeight.bold,
                fontFamily: t.font.sans, color: tab === id ? t.color.navy : t.color.muted,
                borderBottom:`2px solid ${tab === id ? t.color.navy : 'transparent'}`,
                marginBottom:-1, transition:`color ${t.transition.fast}`,
              }}>{l}</button>
            ))}
          </div>

          <div style={{ padding: t.space[8] }}>
            {tab === 'login' ? (
              <form onSubmit={handleLogin} style={{ display:'flex', flexDirection:'column', gap: t.space[4] }}>
                <Input label="Email Address" type="email"    placeholder="you@example.com" value={form.email} onChange={set('email')}/>
                <Input label="Password"      type="password" placeholder="••••••••"        value={form.pass}  onChange={set('pass')}/>
                <Button type="submit" variant="primary" fullWidth size="lg">Sign In</Button>
                <button type="button" style={{ background:'none', border:'none', color: t.color.orange, fontSize: t.fontSize.sm, cursor:'pointer', fontFamily: t.font.sans, fontWeight: t.fontWeight.semibold }}>
                  Forgot Password?
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} style={{ display:'flex', flexDirection:'column', gap: t.space[4] }}>
                <Input label="Full Name"        placeholder="Jane Smith"        value={form.name}    onChange={set('name')}/>
                <Input label="Email Address" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')}/>
                <Input label="Password"      type="password" placeholder="Min. 8 characters" value={form.pass} onChange={set('pass')}/>
                <Input label="Confirm Password" type="password" placeholder="••••••••" value={form.confirm} onChange={set('confirm')}/>
                <Button type="submit" variant="primary" fullWidth size="lg">Create Account</Button>
              </form>
            )}
          </div>
        </div>

        <div style={{ marginTop: t.space[6], background:'#eef7f5', borderRadius: t.radius.lg, padding:`${t.space[4]}px ${t.space[5]}px`, border:`1px solid #c8e8e4` }}>
          <div style={{ fontSize: t.fontSize.base, fontWeight: t.fontWeight.bold, color: t.color.navy, marginBottom: t.space[3] }}>Why create an account?</div>
          {['Track orders and shipping status','Save your wishlist & favorite plants','Faster checkout every time','Exclusive member discounts'].map(b => (
            <div key={b} style={{ fontSize: t.fontSize.sm, color: t.color.gray, marginBottom: t.space[2], display:'flex', gap: t.space[2] }}>
              <span style={{ color: t.color.teal, fontWeight: t.fontWeight.bold }}>✓</span>{b}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AccountPage;
