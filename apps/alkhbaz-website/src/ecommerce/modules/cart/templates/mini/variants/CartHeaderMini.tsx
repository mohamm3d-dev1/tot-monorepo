import { CartTrigger } from '@/common/organisms/cart/CartTrigger';
import { CartComponentProps } from '../../../lib/types/types';
import { CartHeaderMiniSkeleton } from '@/common';
import { GetComponentProps } from '@/helpers';

type ICartHeaderMiniProps = CartComponentProps & {
  setOpen: (open: boolean) => void;
  blocks?: {
    cartTriggerProps?: GetComponentProps<typeof CartTrigger>;
  };
};
export const CartHeaderMini = ({ cart, setOpen, isLoading, blocks }: ICartHeaderMiniProps) => {
  if (isLoading) {
    return <CartHeaderMiniSkeleton />;
  }
  return (
    <CartTrigger itemsCount={cart?.itemsCount} setOpen={setOpen} {...blocks?.cartTriggerProps} />
  );
};
