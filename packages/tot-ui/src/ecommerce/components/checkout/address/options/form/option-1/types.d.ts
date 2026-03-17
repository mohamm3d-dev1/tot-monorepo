import { GDTO } from '@tot/core';
import { ICommonProps } from '../../../../common/types';

export interface IAddressOffCanvasProps extends ICommonProps {
  memberId?: string; // Optional memberId
  cartData: GDTO.ICartDTO; // Required cart property
  addressData?: GDTO.IMemberAddressDTO;
  isLoading?: boolean;
  setIsLoading?: React.Dispatch<SetStateAction<boolean>>;
}
