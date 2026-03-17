import gql from 'graphql-tag';

export const MINIMAL_CATEGORIES_FIELDS = gql`
  fragment minimalCategoriesFields on CategoryConnection {
    totalCount
    items {
      id
      imgSrc
      code
      name
      level
      slug
      hasParent
      seoInfo {
        id
        name
        pageTitle
      }
    }
  }
`;
