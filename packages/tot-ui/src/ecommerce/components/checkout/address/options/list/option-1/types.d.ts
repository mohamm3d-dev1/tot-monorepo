import { GDTO } from '@tot/core';
import { ICommonProps } from '../../../../common/types';

export interface IAddressListProps extends ICommonProps {
  cartData: GDTO.ICartDTO; // Required cart property
  addresses: Array<GDTO.IMemberAddressDTO>;
  memberId: string;
}
