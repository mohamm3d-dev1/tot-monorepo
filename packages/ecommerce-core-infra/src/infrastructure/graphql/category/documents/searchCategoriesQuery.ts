import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';
import { Models } from '../../../../g-domain';
import { Utils } from '../../common';

export const searchCategoriesQueryDocument = (type: Models.CategoryQueryTypes, level?: number,descriptionType:string|null=null): DocumentNode => {
  return gql`
      ${Utils.getCategoryQueryTypeFragmentDetails(type, level).fragment}
  query Categories(
    $storeId: String!
    $userId: String
    $currencyCode: String
    $cultureName: String
    $filter: String
    $after: String
    $first: Int
    $sort: String
    $query: String
    $fuzzy: Boolean
    $fuzzyLevel: Int
    $categoryIds: [String]
  ) {
    categories(
      storeId: $storeId
      userId: $userId
      after: $after
      first: $first
      filter: $filter
      sort: $sort
      currencyCode: $currencyCode
      cultureName: $cultureName
      query: $query
      fuzzy: $fuzzy
      fuzzyLevel: $fuzzyLevel
      categoryIds: $categoryIds
    ) {
       ...${Utils.getCategoryQueryTypeFragmentDetails(type, level,descriptionType).fieldName}
    }
  }
`;
};
