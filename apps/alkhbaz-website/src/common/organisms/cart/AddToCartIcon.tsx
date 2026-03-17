import { Button } from '@tot/ui';
import { ShoppingCart } from 'lucide-react';

export type TAddToCartWithIcon = { className: string; handleAddToCart: () => Promise<void> };

export const AddToCartIcon = ({ className, handleAddToCart }: TAddToCartWithIcon) => {
  return (
    <Button
      aria-label='add to Cart'
      className={`bg-primary hover:bg-primary/90 text-white p-2 rounded-lg text-sm font-medium transition-colors ${className}`}
      onClick={handleAddToCart}
    >
      <ShoppingCart />
    </Button>
  );
};
