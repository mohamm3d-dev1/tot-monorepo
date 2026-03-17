import { GDTO } from '@tot/core';
import { ICommonProps } from '../../../../common/types';
import { SetStateAction } from 'react';

export interface IAddressOffCanvasProps extends ICommonProps {
  memberId?: string; // Optional memberId
  cartData: GDTO.ICartDTO; // Required cart property
  addressData?: GDTO.IMemberAddressDTO;
  children?: React.ReactNode;
  setOpenModal?: React.Dispatch<SetStateAction<boolean>>;
  setIsLoading?: React.Dispatch<SetStateAction<boolean>>;
  isLoading?: boolean;
}
