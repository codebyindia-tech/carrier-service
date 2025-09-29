# Customer Authentication Issue in Carrier Service

## Problem

The shipping prices are not changing when customers log in during checkout because **carrier service requests don't include customer authentication information by default**.

## Why This Happens

1. **Carrier Service Independence**: Carrier services are called independently of the customer's login state during checkout
2. **Limited Customer Data**: The carrier service request payload only includes basic destination information
3. **Email Field Often Null**: For API-created carrier services, the `email` field in the destination is often `null`
4. **No Session Context**: Carrier service requests don't include session tokens or customer authentication headers

## Current Implementation

The current carrier service implementation tries to detect customer status using:
- `rate.destination?.email` - Often null for API-created services
- Shop headers (`X-Shopify-Shop-Domain`, `X-Shopify-Shop-Id`) - Available but don't include customer info

## Solutions

### 1. ✅ Delivery Customization Functions (Recommended)

**Already implemented** - This is the correct approach for hiding/showing shipping options based on customer status.

The delivery customization function (`extensions/delivery-customization/src/cart_delivery_options_transform_run.js`) properly:
- Receives customer authentication context
- Can access customer tags and login status
- Hides shipping options that don't match the customer's pricing tier

### 2. Customer Session Storage

Store customer session data and query by email/shop:

```javascript
// In your carrier service
const customerEmail = rate.destination?.email;
if (customerEmail) {
  // Query your database for customer session data
  const customerSession = await getCustomerSession(shopDomain, customerEmail);
  const isLoggedIn = !!customerSession;
  const hasWholesaleTag = customerSession?.tags?.includes('wholesale');
}
```

### 3. Checkout Extensions

Use checkout extensions to pass customer context to your carrier service:

```javascript
// In a checkout extension
const customerContext = {
  isLoggedIn: !!customer,
  hasWholesaleTag: customer?.tags?.includes('wholesale')
};

// Pass this context to your carrier service
```

### 4. Hybrid Approach (Current Implementation)

The current implementation uses a hybrid approach:
- **Carrier Service**: Provides all pricing tiers
- **Delivery Customization**: Hides inappropriate options based on customer status

This works because:
1. Carrier service returns all possible rates
2. Delivery customization function hides rates that don't match the customer's tier
3. Customer sees only the appropriate shipping options

## Testing the Solution

To test if the delivery customization is working:

1. **Check the logs** in your carrier service to see the pricing tier being used
2. **Test different customer states**:
   - Guest checkout (should see notLoggedIn prices)
   - Logged-in customer (should see loggedIn prices)
   - Customer with "wholesale" tag (should see wholesale prices)
3. **Verify delivery customization** is active in your Shopify admin

## Debugging Steps

1. **Check carrier service logs**:
   ```bash
   # Look for these log messages
   "Customer status - Email: ..."
   "IMPORTANT: Carrier service requests don't include customer authentication by default"
   ```

2. **Verify delivery customization**:
   - Go to Shopify Admin → Settings → Shipping and delivery
   - Check if "Customer-Based Shipping Visibility" is active

3. **Test with different customer types**:
   - Create a customer with "wholesale" tag
   - Test guest checkout vs logged-in checkout

## Conclusion

The issue is not with the carrier service implementation but with the fundamental limitation that carrier services don't receive customer authentication context. The solution is to use **delivery customization functions** (which are already implemented) to hide/show appropriate shipping options based on customer status.

The carrier service should return all possible rates, and the delivery customization function should filter them based on the customer's authentication state and tags.
