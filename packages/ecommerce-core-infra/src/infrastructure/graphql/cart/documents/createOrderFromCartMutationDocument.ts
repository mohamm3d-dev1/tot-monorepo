import gql from 'graphql-tag';

import { MONEY_FIELDS } from '../../common/fragments';

export const CREATE_ORDER_FROM_CART = gql`
  ${MONEY_FIELDS}
  mutation CreateOrderFromCart($command: InputCreateOrderFromCartType!) {
    createOrderFromCart(command: $command) {
      id
      number
      createdDate
      items {
        name
        quantity
        imageUrl
        product {
          id
          slug
        }
        placedPrice {
          ...moneyFields
        }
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
      inPayments {
        id
        organizationId
        organizationName
        customerName
        customerId
        purpose
        gatewayCode
        incomingDate
        outerId
        operationType
        number
        isApproved
        status
        comment
        isCancelled
        cancelledDate
        cancelReason
        parentOperationId
        objectType
        createdDate
        modifiedDate
        createdBy
        modifiedBy
        authorizedDate
        capturedDate
        voidedDate
        orderId
        paymentMethod {
          taxPercentRate
          taxType
          typeName
          storeId
          isAvailableForPartial
          priority
          isActive
          logoUrl
          code
          description
          paymentMethodType
          paymentMethodGroupType
        }
      }
      discountTotalWithTax {
        ...moneyFields
      }
      shippingTotal {
        ...moneyFields
      }
      taxTotal {
        ...moneyFields
      }
      subTotal {
        ...moneyFields
      }
      total {
        ...moneyFields
      }
    }
  }
`;
