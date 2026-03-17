import gql from 'graphql-tag';

export const COUPON_FIELDS = gql`
  fragment couponFields on CouponType {
    code
    isAppliedSuccessfully
  }
`;
