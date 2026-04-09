import { CartSummary } from '../../components/organisms/CartSummary';

export default {
  title: '🟠 Organisms/CartSummary',
  component: CartSummary,
  tags: ['autodocs'],
  decorators: [(S) => <div style={{ width: 340 }}><S/></div>],
};

export const BelowThreshold = () => <CartSummary subtotal={45.00}/>;
export const FreeShipping   = () => <CartSummary subtotal={120.00}/>;
export const WithDiscount   = () => <CartSummary subtotal={89.50}/>;
