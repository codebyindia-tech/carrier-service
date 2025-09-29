import { useState } from "react";
import { useLoaderData, useActionData, useSubmit } from "react-router";
import { authenticate } from "../shopify.server";
import { 
  CREATE_CARRIER_SERVICE, 
  GET_CARRIER_SERVICES,
  CREATE_DELIVERY_CUSTOMIZATION,
  GET_DELIVERY_CUSTOMIZATIONS,
  GET_SHOPIFY_FUNCTIONS
} from "../utils/graphql-operations";

export async function loader({ request }) {
  const { admin } = await authenticate.admin(request);
  
  try {
    // Get existing carrier services
    const carrierServicesResponse = await admin.graphql(GET_CARRIER_SERVICES);
    const carrierServices = await carrierServicesResponse.json();
    
    // Get existing delivery customizations
    const deliveryCustomizationsResponse = await admin.graphql(GET_DELIVERY_CUSTOMIZATIONS);
    const deliveryCustomizations = await deliveryCustomizationsResponse.json();
    
    // Get available Shopify functions
    const functionsResponse = await admin.graphql(GET_SHOPIFY_FUNCTIONS);
    const functions = await functionsResponse.json();
    
    return new Response(JSON.stringify({
      carrierServices: carrierServices.data.carrierServices.edges.map(edge => edge.node),
      deliveryCustomizations: deliveryCustomizations.data.deliveryCustomizations.edges.map(edge => edge.node),
      functions: functions.data.shopifyFunctions.edges.map(edge => edge.node)
    }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error fetching data:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch data" }), { 
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function action({ request }) {
  const { admin } = await authenticate.admin(request);
  const formData = await request.formData();
  const action = formData.get("action");
  
  try {
    if (action === "create-carrier-service") {
      const carrierServiceInput = {
        name: "Dynamic Shipping Rates",
        callbackUrl: `${process.env.SHOPIFY_APP_URL || "https://scottie-uncontroverted-tanna.ngrok-free.dev"}/carrier-service/rates`,
        active: true,
        supportsServiceDiscovery: true
      };
      
      const response = await admin.graphql(CREATE_CARRIER_SERVICE, {
        variables: { input: carrierServiceInput }
      });
      
      const result = await response.json();
      
      if (result.data.carrierServiceCreate.userErrors.length > 0) {
        return new Response(JSON.stringify({ 
          error: "Failed to create carrier service", 
          details: result.data.carrierServiceCreate.userErrors 
        }), { 
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }
      
      return new Response(JSON.stringify({ 
        success: true, 
        carrierService: result.data.carrierServiceCreate.carrierService 
      }), {
        headers: { "Content-Type": "application/json" }
      });
    }
    
    if (action === "create-delivery-customization") {
      // Get the actual function ID from the deployed functions
      const functionsResponse = await admin.graphql(GET_SHOPIFY_FUNCTIONS);
      const functions = await functionsResponse.json();
      
      console.log("Available functions:", JSON.stringify(functions, null, 2));
      
      // Find our delivery customization function
      const deliveryCustomizationFunction = functions.data.shopifyFunctions.edges
        .map(edge => edge.node)
        .find(func => func.apiType === "delivery_customization");
      
      if (!deliveryCustomizationFunction) {
        return new Response(JSON.stringify({ 
          error: "Delivery customization function not found. Make sure the function is deployed.",
          availableFunctions: functions.data.shopifyFunctions.edges.map(edge => ({
            id: edge.node.id,
            title: edge.node.title,
            apiType: edge.node.apiType
          }))
        }), { 
          status: 404,
          headers: { "Content-Type": "application/json" }
        });
      }
      
      console.log("Found delivery customization function:", deliveryCustomizationFunction);
      
      const deliveryCustomizationInput = {
        title: "Customer-Based Shipping Visibility",
        enabled: true,
        functionId: deliveryCustomizationFunction.id
      };
      
      const response = await admin.graphql(CREATE_DELIVERY_CUSTOMIZATION, {
        variables: { deliveryCustomization: deliveryCustomizationInput }
      });
      
      const result = await response.json();
      
      console.log("Delivery customization creation result:", JSON.stringify(result, null, 2));
      
      if (result.data.deliveryCustomizationCreate.userErrors.length > 0) {
        return new Response(JSON.stringify({ 
          error: "Failed to create delivery customization", 
          details: result.data.deliveryCustomizationCreate.userErrors 
        }), { 
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }
      
      return new Response(JSON.stringify({ 
        success: true, 
        deliveryCustomization: result.data.deliveryCustomizationCreate.deliveryCustomization 
      }), {
        headers: { "Content-Type": "application/json" }
      });
    }
    
    return new Response(JSON.stringify({ error: "Invalid action" }), { 
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Error in action:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), { 
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

export default function Setup() {
  const { carrierServices, deliveryCustomizations, functions } = useLoaderData();
  const actionData = useActionData();
  const submit = useSubmit();
  const [loading, setLoading] = useState(false);

  const handleCreateCarrierService = () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("action", "create-carrier-service");
    submit(formData, { method: "post" });
  };

  const handleCreateDeliveryCustomization = () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("action", "create-delivery-customization");
    submit(formData, { method: "post" });
  };

  return (
    <s-page>
      <ui-title-bar title="Carrier Service Setup" />
      
      {actionData?.error && (
        <s-banner status="critical" title="Error">
          <s-text>{actionData.error}</s-text>
          {actionData.details && (
            <s-unordered-list>
              {actionData.details.map((detail, index) => (
                <s-list-item key={index}>{detail.message}</s-list-item>
              ))}
            </s-unordered-list>
          )}
        </s-banner>
      )}
      
      {actionData?.success && (
        <s-banner status="success" title="Success">
          <s-text>Operation completed successfully!</s-text>
        </s-banner>
      )}

      <s-section heading="Carrier Service Configuration">
        <s-paragraph>
          <s-text variant="headingMd">Current Carrier Services</s-text>
        </s-paragraph>
        {carrierServices.length > 0 ? (
          <s-unordered-list>
            {carrierServices.map((service) => (
              <s-list-item key={service.id}>
                {service.name} - {service.active ? "Active" : "Inactive"}
              </s-list-item>
            ))}
          </s-unordered-list>
        ) : (
          <s-paragraph>No carrier services found.</s-paragraph>
        )}
        
        <s-stack direction="inline" gap="base">
          <s-button 
            variant="primary" 
            onClick={handleCreateCarrierService}
            loading={loading}
            disabled={loading}
          >
            Create Dynamic Shipping Carrier Service
          </s-button>
        </s-stack>
      </s-section>

      <s-section heading="Delivery Customization Configuration">
        <s-paragraph>
          <s-text variant="headingMd">Current Delivery Customizations</s-text>
        </s-paragraph>
        {deliveryCustomizations.length > 0 ? (
          <s-unordered-list>
            {deliveryCustomizations.map((customization) => (
              <s-list-item key={customization.id}>
                {customization.title} - {customization.enabled ? "Enabled" : "Disabled"}
              </s-list-item>
            ))}
          </s-unordered-list>
        ) : (
          <s-paragraph>No delivery customizations found.</s-paragraph>
        )}
        
        <s-stack direction="inline" gap="base">
          <s-button 
            variant="primary" 
            onClick={handleCreateDeliveryCustomization}
            loading={loading}
            disabled={loading}
          >
            Create Customer-Based Delivery Customization
          </s-button>
        </s-stack>
      </s-section>

      <s-section heading="Pricing Configuration">
        <s-paragraph>
          <s-text variant="headingMd">Shipping Rate Tiers</s-text>
        </s-paragraph>
        
        <s-paragraph>
          <s-text variant="headingSm">Logged In Customers:</s-text>
        </s-paragraph>
        <s-unordered-list>
          <s-list-item>Welcome1: $5.00</s-list-item>
          <s-list-item>Dream2: $6.00</s-list-item>
          <s-list-item>Welcome3: $7.00</s-list-item>
        </s-unordered-list>
        
        <s-paragraph>
          <s-text variant="headingSm">Not Logged In Customers:</s-text>
        </s-paragraph>
        <s-unordered-list>
          <s-list-item>Welcome1: $7.00</s-list-item>
          <s-list-item>Dream2: $8.00</s-list-item>
          <s-list-item>Welcome3: $9.00</s-list-item>
        </s-unordered-list>
        
        <s-paragraph>
          <s-text variant="headingSm">Wholesale Customers (with "wholesale" tag):</s-text>
        </s-paragraph>
        <s-unordered-list>
          <s-list-item>Welcome1: $6.00</s-list-item>
          <s-list-item>Dream2: $5.00</s-list-item>
          <s-list-item>Welcome3: $2.00</s-list-item>
        </s-unordered-list>
      </s-section>

      <s-section heading="How It Works">
        <s-paragraph>
          <s-text variant="headingMd">System Overview</s-text>
        </s-paragraph>
        <s-unordered-list>
          <s-list-item>
            <s-text variant="headingSm">Carrier Service:</s-text> Provides dynamic shipping rates based on customer status
          </s-list-item>
          <s-list-item>
            <s-text variant="headingSm">Delivery Customization:</s-text> Hides/shows shipping options based on customer type
          </s-list-item>
          <s-list-item>
            <s-text variant="headingSm">Customer Detection:</s-text> Automatically detects logged-in status and wholesale tags
          </s-list-item>
          <s-list-item>
            <s-text variant="headingSm">Pricing Logic:</s-text> Applies different pricing tiers based on customer status
          </s-list-item>
        </s-unordered-list>
      </s-section>
    </s-page>
  );
}