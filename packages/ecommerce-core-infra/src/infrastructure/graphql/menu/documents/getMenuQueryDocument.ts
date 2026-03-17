import gql from 'graphql-tag';

const GET_MENU = gql`
  query Menus($storeId: String!, $cultureName: String, $keyword: String) {
    menus(storeId: $storeId, keyword: $keyword, cultureName: $cultureName) {
      name
      outerId
      items {
        title
        url
        priority
        associatedObjectId
        associatedObjectName
        associatedObjectType
        outerId
      }
    }
  }
`;

export default GET_MENU;
