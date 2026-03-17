import gql from 'graphql-tag';

const GET_TERM_FACETS = gql`
  query SearchProducts(
    $storeId: String!
    $currencyCode: String
    $cultureName: String
  ) {
   products(
      storeId: $storeId
      currencyCode: $currencyCode
      cultureName: $cultureName
    ) {
        term_facets {
            name
            label
            facetType
            terms {
                term
                count
                isSelected
                label
            }
        }
}
}
`

export default GET_TERM_FACETS;