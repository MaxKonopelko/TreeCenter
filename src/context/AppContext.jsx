import { createContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const AppContext = createContext(null);

let toastId = 0;

/**
 * AppProvider — wraps the entire app.
 * Provides: cart, wishlist, toasts — all persisted to localStorage where appropriate.
 */
export function AppProvider({ children }) {
  const [cart,     setCart]     = useLocalStorage('tc_cart',     []);
  const [wishlist, setWishlist] = useLocalStorage('tc_wishlist', []);
  const [toasts,   setToasts]   = useState([]);

  const addToast = useCallback(({ type, message }) => {
    const id = ++toastId;
    setToasts(t => [...t, { id, type, message }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(t => t.filter(x => x.id !== id));
  }, []);

  return (
    <AppContext.Provider value={{ cart, setCart, wishlist, setWishlist, toasts, addToast, removeToast }}>
      {children}
    </AppContext.Provider>
  );
}
