// GraphQL operations for carrier service management

export const CREATE_CARRIER_SERVICE = `
  mutation carrierServiceCreate($input: DeliveryCarrierServiceCreateInput!) {
    carrierServiceCreate(input: $input) {
      carrierService {
        id
        name
        callbackUrl
        active
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const DELETE_CARRIER_SERVICE = `
  mutation carrierServiceDelete($id: ID!) {
    carrierServiceDelete(id: $id) {
      deletedCarrierServiceId
      userErrors {
        field
        message
      }
    }
  }
`;

export const GET_CARRIER_SERVICES = `
  query carrierServices {
    carrierServices(first: 10) {
      edges {
        node {
          id
          name
          callbackUrl
          active
        }
      }
    }
  }
`;

export const CREATE_DELIVERY_CUSTOMIZATION = `
  mutation deliveryCustomizationCreate($deliveryCustomization: DeliveryCustomizationInput!) {
    deliveryCustomizationCreate(deliveryCustomization: $deliveryCustomization) {
      deliveryCustomization {
        id
        title
        enabled
        functionId
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const GET_DELIVERY_CUSTOMIZATIONS = `
  query deliveryCustomizations {
    deliveryCustomizations(first: 10) {
      edges {
        node {
          id
          title
          enabled
          functionId
        }
      }
    }
  }
`;

export const GET_SHOPIFY_FUNCTIONS = `
  query shopifyFunctions {
    shopifyFunctions(first: 25) {
      edges {
        node {
          id
          title
          apiType
        }
      }
    }
  }
`;
