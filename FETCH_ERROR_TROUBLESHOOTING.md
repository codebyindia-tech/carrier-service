# TypeError: Failed to fetch - Troubleshooting Guide

## 🚨 **Error Description**
```
TypeError: Failed to fetch
    at https://cdn.shopify.com/shopifycloud/app-bridge.js:1:12115
    at async fetchAndDecodeViaTurboStream
```

This error indicates a network connectivity issue between your Shopify app and the Shopify servers.

## 🔍 **Root Causes & Solutions**

### **1. Ngrok Tunnel Issues** ⚠️ **MOST COMMON**
**Problem**: The ngrok tunnel is not accessible or has expired.

**Solutions**:
```bash
# Check if ngrok is running
ps aux | grep ngrok

# Restart ngrok if needed
pkill ngrok
ngrok http 3000

# Or restart the entire Shopify app dev
shopify app dev
```

### **2. App Server Not Running**
**Problem**: The React Router dev server is not running properly.

**Solutions**:
```bash
# Check if the app server is running
ps aux | grep "react-router dev"

# Restart the app
cd /Users/manu/carrier-service/carrier-service
shopify app dev
```

### **3. Network Connectivity Issues**
**Problem**: Internet connection or firewall blocking requests.

**Solutions**:
- Check your internet connection
- Try accessing the ngrok URL directly in browser
- Disable VPN if using one
- Check firewall settings

### **4. Shopify App Configuration Issues**
**Problem**: App configuration or authentication problems.

**Solutions**:
- Verify app is properly installed in Shopify admin
- Check if the app URL is correct in Shopify admin
- Reinstall the app if needed

## 🚀 **Quick Fix Steps**

### **Step 1: Restart Everything**
```bash
# Kill all processes
pkill -f "shopify app dev"
pkill -f "react-router dev"
pkill ngrok

# Restart from scratch
cd /Users/manu/carrier-service/carrier-service
shopify app dev
```

### **Step 2: Check Ngrok Status**
```bash
# Test ngrok tunnel
curl -I https://scottie-uncontroverted-tanna.ngrok-free.dev

# If it fails, restart ngrok
ngrok http 3000
```

### **Step 3: Verify App Server**
```bash
# Check if local server is running
curl -I http://localhost:3000

# Should return 200 OK
```

### **Step 4: Check Shopify Admin**
1. Go to **Apps** in your Shopify admin
2. Find your app and click **Settings**
3. Verify the **App URL** matches your ngrok URL
4. If not, update it to: `https://scottie-uncontroverted-tanna.ngrok-free.dev`

## 🔧 **Advanced Troubleshooting**

### **Check App Logs**
```bash
# Look for errors in the terminal where shopify app dev is running
# Common errors to look for:
# - "Tunnel not found"
# - "Connection refused"
# - "Authentication failed"
```

### **Verify Environment Variables**
```bash
# Check if environment variables are set correctly
echo $SHOPIFY_APP_URL
echo $SHOPIFY_API_KEY
echo $SHOPIFY_API_SECRET
```

### **Test Individual Components**
```bash
# Test carrier service endpoint
curl -X POST https://scottie-uncontroverted-tanna.ngrok-free.dev/carrier-service/rates \
  -H "Content-Type: application/json" \
  -d '{"rate":{"origin":{"country":"US"},"destination":{"country":"US"},"items":[],"currency":"USD"}}'

# Test app setup page
curl -I https://scottie-uncontroverted-tanna.ngrok-free.dev/app/setup
```

## 📋 **Verification Checklist**

- [ ] Ngrok tunnel is running and accessible
- [ ] React Router dev server is running on port 3000
- [ ] Shopify app dev process is running
- [ ] App URL in Shopify admin matches ngrok URL
- [ ] Internet connection is stable
- [ ] No firewall blocking requests
- [ ] App is properly installed in Shopify admin

## 🎯 **Expected Working State**

When everything is working correctly:
- ✅ Ngrok tunnel accessible: `https://scottie-uncontroverted-tanna.ngrok-free.dev`
- ✅ Local server running: `http://localhost:3000`
- ✅ App loads without fetch errors
- ✅ Can access `/app/setup` page
- ✅ Carrier service endpoint responds correctly

## 🚨 **Emergency Recovery**

If nothing works, try this complete reset:

```bash
# 1. Kill all processes
pkill -f "shopify"
pkill -f "react-router"
pkill ngrok

# 2. Clear any cached data
rm -rf node_modules/.cache
rm -rf .shopify

# 3. Restart everything
cd /Users/manu/carrier-service/carrier-service
shopify app dev
```

## 📞 **Next Steps**

1. **Try the quick fix steps** above
2. **Check the verification checklist**
3. **If still failing**, try the emergency recovery
4. **Test the app** by accessing the setup page
5. **Configure shipping zones** once the app is working

The fetch error is usually a connectivity issue that can be resolved by restarting the development environment!
