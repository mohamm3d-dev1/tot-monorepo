import gql from "graphql-tag";
import type { DocumentNode } from "graphql";

import { Models } from "../../../../g-domain";

import { Utils } from "../../common";

export const rejectGiftItemsMutationDocument = (
  type: Models.CartQueryTypes
): DocumentNode => {
  return gql`
    ${Utils.getCartQueryTypeFragmentDetails(type).fragment}
    mutation RejectGiftItems($command: InputRejectGiftItemsType!) {
      rejectGiftItems(command: $command) {
        ...${Utils.getCartQueryTypeFragmentDetails(type).fieldName}
      }
    }
  `;
};
