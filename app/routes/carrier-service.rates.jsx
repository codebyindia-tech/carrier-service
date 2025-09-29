export async function action({ request }) {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { 
      status: 405,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const body = await request.json();
    const { rate } = body;

    // Extract shop information from headers
    const shopDomain = request.headers.get('X-Shopify-Shop-Domain');
    const shopId = request.headers.get('X-Shopify-Shop-Id');
    

    // IMPORTANT: Carrier service requests don't include customer authentication by default
    // The delivery customization function will handle customer-specific pricing
    // We'll return ALL possible pricing options and let the function filter them
    
    // Define all pricing tiers (in cents)
    const pricingTiers = {
      notLoggedIn: {
        welcome1: 700,
        dream2: 800,
        welcome3: 900
      },
      loggedIn: {
        welcome1: 500,
        dream2: 600,
        welcome3: 700
      },
      wholesale: {
        welcome1: 600,
        dream2: 500,
        welcome3: 200
      }
    };

    // Return the highest prices (not logged in) as default
    // The delivery customization function will hide options that don't match customer status
    const currentTier = pricingTiers.notLoggedIn;


    // Generate ALL pricing options - the delivery function will hide the wrong ones
    const rates = [
      // Not logged in prices
      {
        service_name: "Welcome1 Shipping (Not Logged In)",
        service_code: "WELCOME1_NOT_LOGGED_IN",
        total_price: pricingTiers.notLoggedIn.welcome1.toString(),
        description: "Standard shipping option - Not logged in price",
        currency: rate.currency || "USD",
        min_delivery_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        max_delivery_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        service_name: "Dream2 Express (Not Logged In)",
        service_code: "DREAM2_NOT_LOGGED_IN",
        total_price: pricingTiers.notLoggedIn.dream2.toString(),
        description: "Express shipping option - Not logged in price",
        currency: rate.currency || "USD",
        min_delivery_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        max_delivery_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        service_name: "Welcome3 Premium (Not Logged In)",
        service_code: "WELCOME3_NOT_LOGGED_IN",
        total_price: pricingTiers.notLoggedIn.welcome3.toString(),
        description: "Premium shipping option - Not logged in price",
        currency: rate.currency || "USD",
        min_delivery_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        max_delivery_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      // Logged in prices
      {
        service_name: "Welcome1 Shipping (Logged In)",
        service_code: "WELCOME1_LOGGED_IN",
        total_price: pricingTiers.loggedIn.welcome1.toString(),
        description: "Standard shipping option - Logged in price",
        currency: rate.currency || "USD",
        min_delivery_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        max_delivery_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        service_name: "Dream2 Express (Logged In)",
        service_code: "DREAM2_LOGGED_IN",
        total_price: pricingTiers.loggedIn.dream2.toString(),
        description: "Express shipping option - Logged in price",
        currency: rate.currency || "USD",
        min_delivery_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        max_delivery_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        service_name: "Welcome3 Premium (Logged In)",
        service_code: "WELCOME3_LOGGED_IN",
        total_price: pricingTiers.loggedIn.welcome3.toString(),
        description: "Premium shipping option - Logged in price",
        currency: rate.currency || "USD",
        min_delivery_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        max_delivery_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString()
      },
      // Wholesale prices
      {
        service_name: "Welcome1 Shipping (Wholesale)",
        service_code: "WELCOME1_WHOLESALE",
        total_price: pricingTiers.wholesale.welcome1.toString(),
        description: "Standard shipping option - Wholesale price",
        currency: rate.currency || "USD",
        min_delivery_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        max_delivery_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        service_name: "Dream2 Express (Wholesale)",
        service_code: "DREAM2_WHOLESALE",
        total_price: pricingTiers.wholesale.dream2.toString(),
        description: "Express shipping option - Wholesale price",
        currency: rate.currency || "USD",
        min_delivery_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        max_delivery_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        service_name: "Welcome3 Premium (Wholesale)",
        service_code: "WELCOME3_WHOLESALE",
        total_price: pricingTiers.wholesale.welcome3.toString(),
        description: "Premium shipping option - Wholesale price",
        currency: rate.currency || "USD",
        min_delivery_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        max_delivery_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];


    return new Response(JSON.stringify({ rates }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    
    // Return empty rates array instead of error to avoid "Shipping not available"
    return new Response(JSON.stringify({ 
      rates: [],
      errors: [{
        code: "CARRIER_SERVICE_ERROR",
        message: "Carrier service encountered an error",
        details: error.message
      }]
    }), { 
      status: 200, // Return 200 with empty rates instead of error
      headers: { "Content-Type": "application/json" }
    });
  }
}

export async function loader() {
  return new Response(JSON.stringify({ message: "Carrier service rates endpoint" }), {
    headers: { "Content-Type": "application/json" }
  });
}
