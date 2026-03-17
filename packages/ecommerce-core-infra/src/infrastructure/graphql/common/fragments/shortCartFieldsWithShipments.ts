import gql from 'graphql-tag';

import { CART_ADDRESS_FIELDS, MONEY_FIELDS, SHORT_CART_FIELDS } from '.';

export const SHORT_CART_WITH_SHIPMENTS_FIELDS = gql`
  ${SHORT_CART_FIELDS}
  ${MONEY_FIELDS}
  ${CART_ADDRESS_FIELDS}
  fragment shortCartFieldsWithShipments on CartType {
    ...shortCartFields
    availableShippingMethods {
      id
      code
      logoUrl
      optionName
      optionDescription
      price {
        ...moneyFields
      }
    }
    shipments {
      id
      shipmentMethodCode
      shipmentMethodOption
      fulfillmentCenterId
      volumetricWeight
      weightUnit
      weight
      measureUnit
      height
      length
      width
      taxPercentRate
      taxType
      comment
      deliveryAddress {
        ...cartAddressFields
      }
      price {
        ...moneyFields
      }
      priceWithTax {
        ...moneyFields
      }
      total {
        ...moneyFields
      }
    }
  }
`;
