import gql from 'graphql-tag';

export const VALIDATE_COUPON_DOCUMENT = gql`
  mutation ValidateCoupon($command: InputValidateCouponType!) {
    validateCoupon(command: $command)
  }
`;
