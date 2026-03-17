import { GDTO } from '@tot/core';
import { ICommonProps } from '../common';

export interface IAddressOptionItemProps extends ICommonProps {
  addresses: Array<GDTO.IMemberAddressDTO>;
  className?: string;
  cartData: GDTO.ICartDTO;
  userAddress: GDTO.IMemberAddressDTO;
  memberId: string;
}

export interface IAddressOptionProps extends IAddressOptionItemProps {
  option: string;
  type: 'form' | 'list';
}
