import { tokens as t }      from '../../tokens';
import { TopBanner }        from '../molecules/TopBanner';
import { Header }           from '../organisms/Header';
import { NavBar }           from '../organisms/NavBar';
import { Footer }           from '../organisms/Footer';
import { LiveChat }         from '../organisms/LiveChat';
import { ToastContainer }   from '../atoms/Toast';

/**
 * Layout — wraps every page. Sticky header + nav, full footer, toasts, live-chat.
 */
export function Layout({ children }) {
  return (
    <div style={{ fontFamily: t.font.sans, background: t.color.bg, minHeight:'100vh', color: t.color.dark, display:'flex', flexDirection:'column' }}>
      <TopBanner/>
      <Header/>
      <NavBar/>
      <main style={{ flex: 1 }}>
        {children}
      </main>
      <Footer/>
      <LiveChat/>
      <ToastContainer/>
    </div>
  );
}

export default Layout;
