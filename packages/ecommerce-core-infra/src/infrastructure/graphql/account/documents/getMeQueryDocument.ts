import gql from 'graphql-tag';
import { Fragments } from '../../common/index';

export const getMeQueryDocument = (type: 'vendor' | 'customer') => gql`
  ${type === 'vendor' ? Fragments.VENDOR_USER_FIELDS : Fragments.CUSTOMER_USER_FIELDS}
  query GetMe {
    me {
        ...${type === 'vendor' ? 'vendorUserFields' : 'customerUserFields'}
    }
  }
`;
