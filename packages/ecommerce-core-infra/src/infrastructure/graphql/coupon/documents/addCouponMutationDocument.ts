import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';
import { Fragments } from '../../common/index';

export const addCouponDocument = (type: 'short' | 'full'): DocumentNode => {
  return gql`
    ${type === 'short' ? Fragments.SHORT_CART_FIELDS : Fragments.FULL_CART_FIELDS}
    mutation AddCoupon($command: InputAddCouponType!) {
      addCoupon(command: $command) {
        ...${type === 'short' ? 'shortCartFields' : 'fullCartFields'}
      }
    }
    `;
};
