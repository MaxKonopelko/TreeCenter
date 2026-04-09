import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export function useWishlist() {
  const { wishlist, setWishlist } = useContext(AppContext);

  const toggle = (plantId) =>
    setWishlist(prev =>
      prev.includes(plantId)
        ? prev.filter(id => id !== plantId)
        : [...prev, plantId]
    );

  const isWished = (plantId) => wishlist.includes(plantId);

  return { wishlist, toggle, isWished };
}
