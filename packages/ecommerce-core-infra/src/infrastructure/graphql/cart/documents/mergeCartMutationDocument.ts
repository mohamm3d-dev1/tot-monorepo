import gql from 'graphql-tag';
import type { DocumentNode } from 'graphql';

import { Models } from '../../../../g-domain';

import { Utils } from '../../common';

export const mergeCartDocument = (type: Models.CartQueryTypes): DocumentNode => {
  return gql`
    ${Utils.getCartQueryTypeFragmentDetails(type).fragment}
    mutation MergeCart($command: InputMergeCartType!) {
      mergeCart(command: $command) {
        ...${Utils.getCartQueryTypeFragmentDetails(type).fieldName}
      }
    }
  `;
};
