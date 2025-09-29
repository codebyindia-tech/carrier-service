# Testing Guide for Carrier Service and Delivery Customization

## 🚀 **Step-by-Step Testing Instructions**

### **Step 1: Deploy the Function**
```bash
cd /Users/manu/carrier-service/carrier-service
shopify app deploy
```

### **Step 2: Start the Development Server**
```bash
shopify app dev
```

### **Step 3: Access the Setup Page**
1. Open the app URL that appears in the terminal (usually something like `https://your-app-url.ngrok-free.dev`)
2. Navigate to `/app/setup` in your browser
3. You should see the setup page with buttons to create:
   - Carrier Service
   - Delivery Customization

### **Step 3: Create the Carrier Service**
1. Click "Create Carrier Service" button
2. This will create the carrier service in your Shopify store
3. You should see a success message

### **Step 4: Create the Delivery Customization**
1. Click "Create Delivery Customization" button
2. This will create the delivery customization using the function ID from your extension
3. You should see a success message

### **Step 5: Verify in Shopify Admin**
1. Go to **Settings** > **Shipping and delivery** in your Shopify admin
2. Under **Delivery customizations**, you should see "Customer-Based Shipping Visibility"
3. Make sure it's **enabled**

### **Step 6: Test the Functions**

#### **Test 1: Carrier Service (Dynamic Pricing)**
1. Go to your development store
2. Add products to cart
3. Proceed to checkout
4. You should see shipping options with different prices:
   - Welcome1 Shipping: $7.00 (not logged in)
   - Dream2 Express: $8.00 (not logged in)  
   - Welcome3 Premium: $9.00 (not logged in)

#### **Test 2: Delivery Customization (Hide/Show Options)**
1. **As Guest User**: You should see all shipping options
2. **As Logged-in User**: 
   - Log in with a customer account
   - You should see different pricing:
     - Welcome1: $5.00
     - Dream2: $6.00
     - Welcome3: $7.00
3. **As Wholesale Customer**:
   - Create a customer with "wholesale" tag
   - Log in with that account
   - You should see wholesale pricing:
     - Welcome1: $6.00
     - Dream2: $5.00
     - Welcome3: $2.00

## 🔧 **Troubleshooting**

### **Issue: "No delivery customizations found"**
**Solution**: 
1. Make sure you've clicked "Create Delivery Customization" in the setup page
2. Check the browser console for any error messages
3. Verify the function is deployed: `shopify app deploy`

### **Issue: Shipping prices don't change when logging in**
**Expected Behavior**: This is actually correct! The carrier service doesn't have access to customer login status. The delivery customization function handles the hiding/showing of options based on customer status.

### **Issue: Function not working**
**Solution**:
1. Check that the app is properly installed on your development store
2. Verify the function is deployed: `shopify app deploy`
3. Check the terminal where `shopify app dev` is running for function execution logs

## 📊 **How It Works**

### **Carrier Service**
- Provides dynamic shipping rates
- Called by Shopify during checkout
- Returns different prices based on basic customer detection

### **Delivery Customization Function**
- Runs during checkout to customize delivery options
- Has access to customer information (login status, tags)
- Hides/shows shipping options based on customer status
- Works in conjunction with the carrier service

## 🎯 **Expected Results**

1. **Guest Users**: See all shipping options with higher prices
2. **Logged-in Users**: See all shipping options with lower prices
3. **Wholesale Customers**: See all shipping options with wholesale prices
4. **Delivery Customization**: Properly hides options that don't match the customer's pricing tier

## 📝 **Debugging Tips**

1. **Check Function Logs**: Look at the terminal where `shopify app dev` is running
2. **Browser Console**: Check for any JavaScript errors
3. **Network Tab**: Verify API calls are successful
4. **Shopify Admin**: Check that both carrier service and delivery customization are created and enabled

## 🚨 **Important Notes**

- The carrier service and delivery customization work together
- Customer login detection happens in the delivery customization function
- The carrier service provides the base pricing
- Both must be created and enabled for full functionality
