import gql from 'graphql-tag';
import type { DocumentNode } from 'graphql';

import { Models } from '../../../../g-domain';

import { Utils } from '../../common';

export const addOrUpdateCartComment = (type: Models.CartQueryTypes): DocumentNode => {
  return gql`
    ${Utils.getCartQueryTypeFragmentDetails(type).fragment}
    mutation ChangeComment($command: InputChangeCommentType!) {
      changeComment(command: $command) {
        ...${Utils.getCartQueryTypeFragmentDetails(type).fieldName}
      }
    }
  `;
};
