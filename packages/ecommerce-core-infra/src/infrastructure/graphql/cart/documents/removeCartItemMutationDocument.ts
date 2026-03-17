import gql from 'graphql-tag';
import type { DocumentNode } from 'graphql';

import { Models } from '../../../../g-domain';

import { Utils } from '../../common';

export const removeCartItemDocument = (type: Models.CartQueryTypes): DocumentNode => {
  return gql`
    ${Utils.getCartQueryTypeFragmentDetails(type).fragment}
    mutation RemoveCartItem($command: InputRemoveItemType!) {
      removeCartItem(command: $command) {
        ...${Utils.getCartQueryTypeFragmentDetails(type).fieldName}
      }
    }
  `;
};
