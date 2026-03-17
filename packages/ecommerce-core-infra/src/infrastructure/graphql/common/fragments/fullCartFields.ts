import { CART_ADDRESS_FIELDS } from "./cartAddressFields";
import { LINE_ITEM_FIELDS } from "./lineItemFields";
import { MONEY_FIELDS } from "./moneyFields";
import { CURRENCY_FIELDS } from "./currencyFields";
import { VALIDATION_ERROR_FIELDS } from "./validationErrorFields";
import { COUPON_FIELDS } from "./couponFields";
import gql from "graphql-tag";

export const FULL_CART_FIELDS = gql`
  ${CART_ADDRESS_FIELDS}
  ${LINE_ITEM_FIELDS}
  ${MONEY_FIELDS}
  ${CURRENCY_FIELDS}
  ${VALIDATION_ERROR_FIELDS}
  ${COUPON_FIELDS}
  fragment fullCartFields on CartType {
    id
    itemsQuantity
    purchaseOrderNumber
    comment
    fulfillmentCenterId
    itemsCount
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
    items {
      ...lineItemFields
    }
    gifts {
      id
      imageUrl
      name
      lineItemId
      quantity
    }
    coupons {
      ...couponFields
    }
    discounts {
      description
      amount
      coupon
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
    warnings {
      ...validationErrorFields
    }
    validationErrors(ruleSet: "items,shipments,payments") {
      ...validationErrorFields
    }
  }
`;
