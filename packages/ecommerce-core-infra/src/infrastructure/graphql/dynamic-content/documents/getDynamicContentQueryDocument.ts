import gql from 'graphql-tag';

export const GET_DYNAMIC_CONTENT = gql`
  query EvaluateDynamicContent(
    $placeName: String
    $cultureName: String
    $storeId: String
    $categoryId: String
    $productId: String
  ) {
    evaluateDynamicContent(
      placeName: $placeName
      cultureName: $cultureName
      storeId: $storeId
      categoryId: $categoryId
      productId: $productId
    ) {
      totalCount
      items {
        id
        name
        description
        priority
        dynamicProperties(cultureName: $cultureName) {
          name
          valueType
          value
        }
      }
    }
  }
`;
