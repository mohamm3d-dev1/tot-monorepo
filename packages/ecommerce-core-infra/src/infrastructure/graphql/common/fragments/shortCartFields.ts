import gql from "graphql-tag";

import { CURRENCY_FIELDS, AVAILABILITY_DATA_FIELDS, MONEY_FIELDS } from ".";

export const SHORT_CART_FIELDS = gql`
  ${AVAILABILITY_DATA_FIELDS}
  ${CURRENCY_FIELDS}
  ${MONEY_FIELDS}
  fragment shortCartFields on CartType {
    id
    itemsCount
    status
    purchaseOrderNumber
    fulfillmentCenterId
    dynamicProperties {
      name
      valueType
      value
    }
    taxTotal {
      formattedAmount
    }
    currency {
      ...currencyFields
    }
    total {
      ...moneyFields
    }
    discountTotal {
      ...moneyFields
    }
    discountTotalWithTax {
      ...moneyFields
    }
    subTotal {
      ...moneyFields
    }
    shippingTotal {
      ...moneyFields
    }
    taxTotal {
      ...moneyFields
    }
    discounts {
      description
      amount
      coupon
    }
    gifts {
      quantity
      productId
      categoryId
      imageUrl
      name
      measureUnit
      lineItemId
      id
    }
    availableGifts {
      quantity
      productId
      categoryId
      imageUrl
      name
      measureUnit
      lineItemId
      id
    }
    items {
      id
      imageUrl
      quantity
      extendedPrice {
        formattedAmount
      }
      placedPrice {
        formattedAmount
      }
      product {
        id
        name
        maxQuantity
        minQuantity
        slug
        availabilityData {
          ...availabilityDataFields
        }
      }
      dynamicProperties {
        name
        valueType
        value
      }
    }
  }
`;
