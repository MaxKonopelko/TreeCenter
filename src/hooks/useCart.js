import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export function useCart() {
  const { cart, setCart } = useContext(AppContext);

  const addToCart = (plant) => {
    setCart(prev => {
      const key = `${plant.id}__${plant.selectedSize}`;
      const exists = prev.find(i => `${i.id}__${i.selectedSize}` === key);
      if (exists) {
        return prev.map(i =>
          `${i.id}__${i.selectedSize}` === key
            ? { ...i, qty: i.qty + (plant.qty || 1) }
            : i
        );
      }
      return [...prev, { ...plant, qty: plant.qty || 1 }];
    });
  };

  const removeFromCart = (id, size) =>
    setCart(prev => prev.filter(i => !(i.id === id && i.selectedSize === size)));

  const updateQty = (id, size, delta) =>
    setCart(prev =>
      prev.map(i =>
        i.id === id && i.selectedSize === size
          ? { ...i, qty: Math.max(1, i.qty + delta) }
          : i
      )
    );

  const clearCart = () => setCart([]);

  const count    = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return { cart, addToCart, removeFromCart, updateQty, clearCart, count, subtotal };
}
