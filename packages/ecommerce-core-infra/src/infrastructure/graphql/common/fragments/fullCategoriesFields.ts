import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';

export const fullCategoriesFields = (level: number = 1,descriptionType:string|null=null): DocumentNode => {
  const generateFragment = (currentLevel: number): string => {
    const childFragment =
      currentLevel < level
        ? `
        childCategories {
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
          ${generateFragment(currentLevel + 1)}
        }`
        : '';

    return childFragment;
  };

  return gql`
    fragment fullCategoriesFields on CategoryConnection {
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
      parent {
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
      }
      ${generateFragment(1)}
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
    }
  }
  `;
};
