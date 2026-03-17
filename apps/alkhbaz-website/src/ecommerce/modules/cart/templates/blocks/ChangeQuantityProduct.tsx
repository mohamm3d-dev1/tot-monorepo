'use client';

import { ButtonProps } from '@tot/ui';
import { Counter, CounterProps } from '@/common/molecules/Counter';
import { CartComponentProps } from '../../lib/types/types';
import { GetComponentProps } from '@/helpers';

type IChangeQuantityBtnProps = CartComponentProps<
  Omit<ButtonProps, 'onClick'> & {
    handleChangeCount: (count: number) => void;
    blocks?: {
      counterProps?: GetComponentProps<typeof Counter>;
    };
  } & Omit<CounterProps, 'onValueChange'>
>;

export const ChangeQuantityProduct = ({
  count,
  icons,
  buttons,
  handleChangeCount,
  isLoading,
  blocks,
}: IChangeQuantityBtnProps) => {
  return (
    <Counter
      isLoading={isLoading}
      buttons={buttons}
      count={count}
      icons={icons}
      onValueChange={handleChangeCount}
      {...blocks?.counterProps}
    />
  );
};
