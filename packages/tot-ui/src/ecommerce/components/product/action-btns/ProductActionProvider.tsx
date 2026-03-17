import { GDTO } from '@tot/core';
import { Option1 } from './add-to-cart-with-counter';
import { PreOrderAddToCart } from './PreOrderAddToCart';
import React from 'react';

export const ProductActionProvider = ({
  btnComponent,
  product,
  className,
  dpDeliveryDateName,
  showAddToCart = true,
  showPreOrder = true,
}: {
  btnComponent?: React.ReactNode;
  product: GDTO.IProductDTO;
  className?: string;
  showAddToCart?: boolean;
  showPreOrder?: boolean;
  dpDeliveryDateName?: string;
}) => {
  return (
    <React.Fragment>
      {showAddToCart && (
        <Option1
          btnComponent={btnComponent}
          className={className}
          product={product}
          dpDeliveryDateName={dpDeliveryDateName}
        />
      )}
      {showPreOrder && (
        <PreOrderAddToCart dpDeliveryDateName={dpDeliveryDateName} className={className} product={product} />
      )}
    </React.Fragment>
  );
};
