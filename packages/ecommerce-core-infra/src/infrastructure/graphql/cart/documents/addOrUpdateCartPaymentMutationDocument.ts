import gql from 'graphql-tag';
import type { DocumentNode } from 'graphql';

import { Models } from '../../../../g-domain';

import { Utils } from '../../common';

export const addOrUpdateCartPaymentDocument = (type: Models.CartQueryTypes): DocumentNode => {
  return gql`
    ${Utils.getCartQueryTypeFragmentDetails(type).fragment}
    mutation AddOrUpdateCartPayment($command: InputAddOrUpdateCartPaymentType!) {
      addOrUpdateCartPayment(command: $command) {
        ...${Utils.getCartQueryTypeFragmentDetails(type).fieldName}
      }
    }
  `;
};
