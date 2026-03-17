import gql from 'graphql-tag';
import type { DocumentNode } from 'graphql';

import { Models } from '../../../../g-domain';

import { Utils } from '../../common';

export const getOrCreateCartDocument = (type: Models.CartQueryTypes): DocumentNode => {
  return gql`
    ${Utils.getCartQueryTypeFragmentDetails(type).fragment}
    query Cart($storeId: String!, $userId: String!, $currencyCode: String!, $cultureName: String, $cartName: String, $cartType: String, $fulfillmentCenterId: String) {
      cart(storeId: $storeId, userId: $userId, currencyCode: $currencyCode, cultureName: $cultureName, cartName: $cartName, cartType: $cartType, fulfillmentCenterId: $fulfillmentCenterId) {
        ...${Utils.getCartQueryTypeFragmentDetails(type).fieldName}
      }
    }
  `;
};
