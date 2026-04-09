import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider }   from './context/AppContext';
import { Layout }        from './components/pages/Layout';
import { HomePage }      from './components/pages/HomePage';
import { CategoryPage }  from './components/pages/CategoryPage';
import { ProductPage }   from './components/pages/ProductPage';
import { CartPage }      from './components/pages/CartPage';
import { AccountPage }   from './components/pages/AccountPage';

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/"                  element={<HomePage/>}/>
        <Route path="/category/:catId"   element={<CategoryPage/>}/>
        <Route path="/product/:id"       element={<ProductPage/>}/>
        <Route path="/cart"              element={<CartPage/>}/>
        <Route path="/account"           element={<AccountPage/>}/>
        <Route path="*"                  element={<Navigate to="/" replace/>}/>
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes/>
      </AppProvider>
    </BrowserRouter>
  );
}
