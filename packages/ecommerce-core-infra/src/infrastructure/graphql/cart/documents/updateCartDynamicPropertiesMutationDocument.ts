import { gql } from '@apollo/client';

export const UPDATE_CART_DYNAMIC_PROPERTIES = gql`
  mutation UpdateCartDynamicProperties($command: InputUpdateCartDynamicPropertiesType!) {
    updateCartDynamicProperties(command: $command) {
      name
      id
      dynamicProperties {
        name
        valueType
        value
      }
    }
  }
`;
