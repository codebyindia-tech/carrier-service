# "Shipping Not Available" Error Troubleshooting Guide

## 🚨 **Error Message**
```
Shipping not available
Your order cannot be shipped to the selected address. Review your address to ensure it's correct and try again, or select a different address.
```

## 🔍 **Root Causes & Solutions**

### **1. Carrier Service Not Added to Shipping Zones** ⚠️ **MOST COMMON ISSUE**
**Problem**: The carrier service exists but isn't added to any shipping zones.

**Solution**:
1. Go to **Settings** > **Shipping and delivery** in Shopify admin
2. Click on existing shipping zones or create new ones
3. In the **Carrier calculated shipping rates** section, add your carrier service
4. Create a "Rest of World" zone if you want to ship globally

### **2. No Shipping Zones Configured**
**Problem**: The store doesn't have any shipping zones set up.

**Solution**:
1. Go to **Settings** > **Shipping and delivery** in Shopify admin
2. Create shipping zones for countries you want to ship to
3. Add your carrier service to these zones

### **3. Carrier Service Not Created**
**Problem**: The carrier service hasn't been created in Shopify admin.

**Solution**:
1. Go to `/app/setup` in your app
2. Click "Create Carrier Service"
3. Verify it appears in **Settings** > **Shipping and delivery** > **Carrier services**

### **4. Carrier Service Not Active**
**Problem**: The carrier service exists but is disabled.

**Solution**:
1. Go to **Settings** > **Shipping and delivery** in Shopify admin
2. Find your carrier service
3. Make sure it's **enabled/active**

### **3. Incorrect Callback URL**
**Problem**: The callback URL is wrong or not accessible.

**Solution**:
1. Check the callback URL in the setup page: `/carrier-service/rates`
2. Make sure the development server is running: `shopify app dev`
3. Verify the URL is accessible from Shopify's servers

### **4. Carrier Service Response Format Issues**
**Problem**: The carrier service is returning invalid data.

**Solution**:
1. Check the terminal logs where `shopify app dev` is running
2. Look for "Carrier service request received" logs
3. Verify the response format matches Shopify's requirements

### **5. No Shipping Zones Configured**
**Problem**: The store doesn't have shipping zones set up.

**Solution**:
1. Go to **Settings** > **Shipping and delivery** in Shopify admin
2. Create shipping zones for the countries you want to ship to
3. Add shipping rates or carrier services to the zones

### **6. Address Validation Issues**
**Problem**: The shipping address doesn't match any configured shipping zones.

**Solution**:
1. Check if the destination country is included in your shipping zones
2. Verify the address format is correct
3. Test with different addresses

## 🛠️ **Debugging Steps**

### **Step 1: Check Carrier Service Status**
```bash
# In your terminal where shopify app dev is running
# Look for these logs:
# - "Carrier service request received"
# - "Returning rates:"
# - Any error messages
```

### **Step 2: Test the Carrier Service Endpoint**
```bash
# Test the endpoint directly
curl -X POST https://your-app-url.ngrok-free.dev/carrier-service/rates \
  -H "Content-Type: application/json" \
  -d '{
    "rate": {
      "origin": {
        "country": "US",
        "postal_code": "10001",
        "province": "NY",
        "city": "New York",
        "address1": "123 Main St"
      },
      "destination": {
        "country": "US",
        "postal_code": "90210",
        "province": "CA",
        "city": "Beverly Hills",
        "address1": "456 Oak Ave"
      },
      "currency": "USD"
    }
  }'
```

### **Step 3: Check Shopify Admin**
1. Go to **Settings** > **Shipping and delivery**
2. Verify:
   - Carrier service exists and is active
   - Shipping zones are configured
   - Destination countries are included

### **Step 4: Check Function Logs**
```bash
# Look for function execution logs
shopify app function replay
```

## 📋 **Expected Response Format**

The carrier service should return:
```json
{
  "rates": [
    {
      "service_name": "Welcome1 Shipping",
      "service_code": "WELCOME1",
      "total_price": "700",
      "description": "Standard shipping option",
      "currency": "USD",
      "min_delivery_date": "2024-01-15T00:00:00.000Z",
      "max_delivery_date": "2024-01-17T00:00:00.000Z"
    }
  ]
}
```

## ⚠️ **Common Issues**

### **Issue 1: Empty Rates Array**
**Cause**: Carrier service returns `{ "rates": [] }`
**Solution**: Check if the pricing logic is working correctly

### **Issue 2: Invalid JSON Response**
**Cause**: Malformed JSON or missing required fields
**Solution**: Verify all required fields are present

### **Issue 3: Timeout Errors**
**Cause**: Carrier service takes too long to respond
**Solution**: Optimize the response time (should be under 10 seconds)

### **Issue 4: Currency Mismatch**
**Cause**: Currency in response doesn't match request
**Solution**: Use the same currency from the request

## 🔧 **Quick Fixes**

### **Fix 1: Restart Development Server**
```bash
# Stop the current server (Ctrl+C)
shopify app dev
```

### **Fix 2: Redeploy the App**
```bash
shopify app deploy
```

### **Fix 3: Check Network Connectivity**
- Ensure ngrok tunnel is active
- Verify the callback URL is accessible
- Check for firewall issues

### **Fix 4: Verify App Installation**
- Reinstall the app on your development store
- Check that all required scopes are granted

## 📞 **Getting Help**

If the issue persists:

1. **Check the logs** in the terminal where `shopify app dev` is running
2. **Test the endpoint** directly with curl
3. **Verify the setup** in Shopify admin
4. **Check the network** connectivity

## 🎯 **Success Indicators**

You'll know it's working when:
- ✅ Carrier service appears in Shopify admin
- ✅ Shipping options show at checkout
- ✅ Different prices appear for different customer types
- ✅ No "Shipping not available" error

## 📝 **Testing Checklist**

- [ ] Carrier service created and active
- [ ] Shipping zones configured
- [ ] Development server running
- [ ] Callback URL accessible
- [ ] Response format correct
- [ ] No errors in logs
- [ ] App properly installed
- [ ] Required scopes granted
