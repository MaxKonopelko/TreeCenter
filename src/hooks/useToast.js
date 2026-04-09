import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export function useToast() {
  const { addToast } = useContext(AppContext);
  return {
    success: (msg) => addToast({ type: 'success', message: msg }),
    error:   (msg) => addToast({ type: 'error',   message: msg }),
    info:    (msg) => addToast({ type: 'info',     message: msg }),
  };
}
