# Carrier Service Shipping Zone Configuration Guide

## 🚨 **Root Cause of "Shipping Not Available" Error**

The error occurs because **carrier services must be added to shipping zones** to work properly. Carrier services don't work globally by default - they need to be explicitly configured in Shopify's shipping zones.

## 🔧 **Solution: Configure Shipping Zones**

### **Step 1: Check Current Shipping Zones**

1. Go to **Settings** > **Shipping and delivery** in your Shopify admin
2. Look for existing shipping zones
3. Check if your carrier service is added to any zones

### **Step 2: Create or Update Shipping Zones**

You need to ensure your carrier service is available in shipping zones that cover the addresses you want to ship to.

#### **Option A: Add to Existing Zones**
1. Click on an existing shipping zone
2. In the **Carrier calculated shipping rates** section
3. Add your carrier service: "Dynamic Shipping Rates"

#### **Option B: Create New Zone for All Countries**
1. Click **Create shipping zone**
2. Name: "All Countries"
3. Add countries: Select "Rest of world" or specific countries
4. Add your carrier service to this zone

### **Step 3: Verify Carrier Service Configuration**

Make sure your carrier service is:
- ✅ **Active** (enabled)
- ✅ **Added to shipping zones**
- ✅ **Callback URL is correct** (`/carrier-service/rates`)

## 📋 **Manual Setup Instructions**

### **In Shopify Admin:**

1. **Go to Settings** > **Shipping and delivery**

2. **Check Shipping Zones:**
   - Look for zones that cover your target countries
   - If no zones exist, create one

3. **Add Carrier Service to Zones:**
   - Click on a shipping zone
   - Scroll to "Carrier calculated shipping rates"
   - Add "Dynamic Shipping Rates" (your carrier service)

4. **Create "Rest of World" Zone (if needed):**
   - Create new shipping zone
   - Name: "Rest of World"
   - Countries: Select "Rest of world"
   - Add your carrier service

## 🔍 **Troubleshooting Steps**

### **Step 1: Verify Carrier Service Status**
```bash
# Check if carrier service is created and active
# Look in Shopify admin: Settings > Shipping and delivery > Carrier services
```

### **Step 2: Check Shipping Zones**
```bash
# Verify shipping zones exist and include your carrier service
# Look in Shopify admin: Settings > Shipping and delivery
```

### **Step 3: Test Different Addresses**
- Try addresses in different countries
- Check if the error occurs for all addresses or specific ones
- This helps identify which zones are missing

### **Step 4: Check Carrier Service Logs**
```bash
# Look for carrier service requests in your terminal
# Should see: "Carrier service request received"
```

## 🎯 **Expected Configuration**

### **Shipping Zone Setup:**
```
Zone 1: "North America"
- Countries: Canada, United States, Mexico
- Carrier Service: Dynamic Shipping Rates ✅

Zone 2: "Rest of World" 
- Countries: Rest of world
- Carrier Service: Dynamic Shipping Rates ✅
```

### **Carrier Service Status:**
```
Name: Dynamic Shipping Rates
Status: Active ✅
Callback URL: https://your-app-url.ngrok-free.dev/carrier-service/rates
Service Discovery: Enabled ✅
```

## 🚀 **Quick Fix Commands**

### **1. Start Development Server**
```bash
cd /Users/manu/carrier-service/carrier-service
shopify app dev
```

### **2. Access Setup Page**
- Go to `/app/setup` in your app
- Create carrier service if not already created

### **3. Configure in Shopify Admin**
- Go to **Settings** > **Shipping and delivery**
- Add carrier service to shipping zones
- Create "Rest of World" zone if needed

## ⚠️ **Common Issues**

### **Issue 1: No Shipping Zones**
**Problem**: Store has no shipping zones configured
**Solution**: Create shipping zones with your carrier service

### **Issue 2: Carrier Service Not in Zones**
**Problem**: Carrier service exists but isn't added to zones
**Solution**: Add carrier service to appropriate shipping zones

### **Issue 3: Limited Country Coverage**
**Problem**: Zones only cover specific countries
**Solution**: Create "Rest of World" zone or add more countries

### **Issue 4: Carrier Service Inactive**
**Problem**: Carrier service is disabled
**Solution**: Enable the carrier service in Shopify admin

## 📝 **Verification Checklist**

- [ ] Carrier service is created and active
- [ ] Carrier service is added to shipping zones
- [ ] Shipping zones cover target countries
- [ ] Callback URL is correct and accessible
- [ ] Development server is running
- [ ] App is properly installed

## 🎉 **Success Indicators**

You'll know it's working when:
- ✅ No "Shipping not available" error
- ✅ Shipping options appear at checkout
- ✅ Different prices show for different customer types
- ✅ Works for addresses in configured zones

## 📞 **Next Steps**

1. **Configure shipping zones** in Shopify admin
2. **Add carrier service** to the zones
3. **Test with different addresses**
4. **Verify carrier service logs** in terminal

The key is ensuring your carrier service is properly configured in Shopify's shipping zones system!
