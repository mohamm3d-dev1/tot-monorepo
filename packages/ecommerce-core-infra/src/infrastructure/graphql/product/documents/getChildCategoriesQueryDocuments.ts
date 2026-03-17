export function getChildCategoriesTreeString(level: number): string {
  return level > 0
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
        description {
            id
            descriptionType
            content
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
        ${getChildCategoriesTreeString(level - 1)}
      }
    `
    : '';
}
