import gql from 'graphql-tag';

export const GET_VENDOR = gql`
  query Vendor($id: String!) {
    vendor(id: $id) {
      id
      outerId
      memberType
      name
      status
      phones
      emails
      groups
      seoObjectType
      about
      iconUrl
      siteUrl
      defaultBillingAddress {
        id
        key
        isDefault
        city
        countryCode
        countryName
        email
        firstName
        middleName
        lastName
        line1
        line2
        name
        organization
        phone
        postalCode
        regionId
        regionName
        zip
        outerId
        description
        addressType
      }
      defaultShippingAddress {
        id
        key
        isDefault
        city
        countryCode
        countryName
        email
        firstName
        middleName
        lastName
        line1
        line2
        name
        organization
        phone
        postalCode
        regionId
        regionName
        zip
        outerId
        description
        addressType
      }
      addresses {
        totalCount
      }
      dynamicProperties {
        name
        valueType
        value
      }
      rating {
        value
        reviewCount
      }
    }
  }
`;
