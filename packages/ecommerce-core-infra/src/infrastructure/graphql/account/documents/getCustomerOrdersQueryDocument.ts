import gql from 'graphql-tag';
import { MONEY_FIELDS } from '../../common/fragments';

export const GET_ORDERS = gql`
  ${MONEY_FIELDS}
  query GetOrders($filter: String, $sort: String, $cultureName: String, $userId: String, $after: String, $first: Int) {
    orders(filter: $filter, sort: $sort, cultureName: $cultureName, userId: $userId, after: $after, first: $first) {
      totalCount
      items {
        id
        createdDate
        createdBy
        modifiedDate
        modifiedBy
        comment
        status
        currency {
          code
        }
        shipments {
        deliveryAddress {
          name
          firstName
          lastName
          line1
          line2
          city
          countryName
          regionName
          phone
          email
        }
      }
        items {
          id
          imageUrl
          name
          status
          quantity
          categoryId
          catalogId
          productId
          placedPrice {
            ...moneyFields
          }
          product {
            slug
            description {
              id
              reviewType
              content
              languageCode
            }
          }
        }
        total {
          ...moneyFields
        }
        inPayments {
          number
          gatewayCode
        }
        number
        customerId
        purchaseOrderNumber
      }
    }
  }
`;
