import gql from 'graphql-tag';

export const VENDOR_USER_FIELDS = gql`
  fragment vendorUserFields on UserType {
    id
    memberId
    userName
    email
    emailConfirmed
    photoUrl
    phoneNumber
    permissions
    isAdministrator
    passwordExpired
    forcePasswordChange
    lockedState
    normalizedUserName
    accessFailedCount
    createdBy
    lockoutEnabled
    modifiedBy
    normalizedEmail
    phoneNumberConfirmed
    roles {
      description
      id
      name
      normalizedName
      permissions
    }
    securityStamp
    storeId
    twoFactorEnabled
    userType
  }
`;
