import gql from 'graphql-tag';
import { DocumentNode } from 'graphql';
import { Fragments } from '../../common/index';

export const removeCouponDocument = (type: 'short' | 'full'): DocumentNode => {
  return gql`
     ${type === 'short' ? Fragments.SHORT_CART_FIELDS : Fragments.FULL_CART_FIELDS}
    mutation RemoveCoupon($command: InputRemoveCouponType!) {
      removeCoupon(command: $command) {
        ...${type === 'short' ? 'shortCartFields' : 'fullCartFields'}
      }
    }
    `;
};
