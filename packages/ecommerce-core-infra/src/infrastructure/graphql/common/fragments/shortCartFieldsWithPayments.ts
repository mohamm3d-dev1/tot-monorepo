import gql from 'graphql-tag';

import { CART_ADDRESS_FIELDS, MONEY_FIELDS, SHORT_CART_FIELDS } from '.';

export const SHORT_CART_WITH_PAYMENTS_FIELDS = gql`
  ${SHORT_CART_FIELDS}
  ${MONEY_FIELDS}
  ${CART_ADDRESS_FIELDS}
  fragment shortCartFieldsWithPayments on CartType {
    ...shortCartFields
    availablePaymentMethods {
      code
      name
      description
      logoUrl
      paymentMethodType
      paymentMethodGroupType
      isAvailableForPartial
      price {
        ...moneyFields
      }
      priceWithTax {
        ...moneyFields
      }
      total {
        ...moneyFields
      }
      totalWithTax {
        ...moneyFields
      }
    }
    payments {
      id
      paymentGatewayCode
      purpose
      amount {
        ...moneyFields
      }
      price {
        ...moneyFields
      }
      total {
        ...moneyFields
      }
      totalWithTax {
        ...moneyFields
      }
      billingAddress {
        ...cartAddressFields
      }
    }
  }
`;
