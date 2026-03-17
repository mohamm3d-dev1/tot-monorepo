import gql from "graphql-tag";

import {
  COUPON_FIELDS,
  CURRENCY_FIELDS,
  LINE_ITEM_FIELDS,
  MONEY_FIELDS,
  VALIDATION_ERROR_FIELDS,
} from ".";

export const SHORT_CART_WITH_LINE_ITEMS_FIELDS = gql`
  ${LINE_ITEM_FIELDS}
  ${COUPON_FIELDS}
  ${MONEY_FIELDS}
  ${CURRENCY_FIELDS}
  fragment shortCartFieldsWithLineItems on CartType {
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
    itemsQuantity
    items {
      ...lineItemFields
    }
    coupons {
      ...couponFields
    }
  }
`;
