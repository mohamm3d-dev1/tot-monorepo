import gql from 'graphql-tag';
import type { DocumentNode } from 'graphql';

import { Models } from '../../../../g-domain';

import { Utils } from '../../common';

export const addBulkItemsCartDocument = (type: Models.CartQueryTypes): DocumentNode => {
  return gql`
    ${Utils.getCartQueryTypeFragmentDetails(type).fragment}
    mutation AddBulkItemsCart($command: InputAddBulkItemsType!) {
      addBulkItemsCart(command: $command) {
        cart {
          ...${Utils.getCartQueryTypeFragmentDetails(type).fieldName}
        }
        errors {
            errorCode
            errorMessage
            objectId
            objectType
            errorParameters {
                key
                value
            }
        }
      }
    }
  `;
};
