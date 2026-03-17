import { GDTO } from '@tot/core';

export interface IProductprops {
  btnComponent?: React.ReactNode;
  data: GDTO.IProductDTO;
  option?: string;
  className?: string;
  badge?: string;
  badge2?: string;
  dpDeliveryDateName?: string;
  showAddToCart?: boolean;
  showPreOrder?: boolean;
  urlBuilder?: (product: GDTO.IProductDTO) => string;
}
