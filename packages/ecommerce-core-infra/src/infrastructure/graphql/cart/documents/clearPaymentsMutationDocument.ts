import gql from 'graphql-tag';
import type { DocumentNode } from 'graphql';

import { Models } from '../../../../g-domain';

import { Utils } from '../../common';

export const clearPaymentsDocument = (type: Models.CartQueryTypes): DocumentNode => {
  return gql`
    ${Utils.getCartQueryTypeFragmentDetails(type).fragment}
    mutation ClearPayments($command: InputClearPaymentsType!) {
      clearPayments(command: $command) {
        ...${Utils.getCartQueryTypeFragmentDetails(type).fieldName}
      }
    }
  `;
};
