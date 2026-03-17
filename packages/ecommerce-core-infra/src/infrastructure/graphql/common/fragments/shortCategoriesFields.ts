import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';

export const  shortCategoriesFields = (level: number = 1,descriptionType:string|null=null): DocumentNode => gql`
  fragment shortCategoriesFields on CategoryConnection {
    totalCount
    items {
      id
      imgSrc
      code
      name
      level
      priority
      outline
      slug
      path
      hasParent
      seoInfo {
        id
        name
        semanticUrl
        pageTitle
        metaDescription
        imageAltDescription
        metaKeywords
        isActive
        languageCode
      }
      properties {
        id
        name
        hidden
        multivalue
        displayOrder
        label
        type
        valueType
        value
        valueId
      }
      images {
          id
          name
          group
          url
          relativeUrl
          sortOrder
          cultureName
      }
      description(type: ${descriptionType}) {
          id
          descriptionType
          content
          languageCode
      }
      descriptions(type: ${descriptionType}) {
          id
          descriptionType
          content
          languageCode
      }
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
    }
  }
`;
