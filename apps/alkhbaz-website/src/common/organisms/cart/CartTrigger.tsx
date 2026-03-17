import { Activity } from 'react';
import { Image } from '@tot/ui';

type ICartTriggerProps = {
  setOpen: (open: boolean) => void;
  itemsCount?: number;
};
export const CartTrigger = ({ setOpen, itemsCount = 0 }: ICartTriggerProps) => {
  return (
    <div className='relative cursor-pointer' onClick={() => setOpen(true)}>
      <Image width={24} height={24} src={'/images/navbar/icons/cart.svg'} alt={'Cart'} />
      <Activity mode={itemsCount > 0 ? 'visible' : 'hidden'}>
        <span className='absolute -top-2 -right-2 size-5 bg-danger text-white rounded-full flex items-center justify-center text-sm font-bold'>
          {itemsCount}
        </span>
      </Activity>
    </div>
  );
};
