# Carrier Service with Dynamic Pricing

This Shopify app provides a carrier service with dynamic shipping rates based on customer status and a delivery customization function to hide/show shipping options accordingly.

## Features

- **Dynamic Shipping Rates**: Different pricing tiers based on customer status
- **Customer-Based Visibility**: Hide/show shipping options based on customer type
- **Three Pricing Tiers**:
  - Logged-in customers
  - Not logged-in customers  
  - Wholesale customers (with "wholesale" tag)

## Pricing Structure

### Logged In Customers
- Welcome1: $5.00
- Dream2: $6.00
- Welcome3: $7.00

### Not Logged In Customers
- Welcome1: $7.00
- Dream2: $8.00
- Welcome3: $9.00

### Wholesale Customers (with "wholesale" tag)
- Welcome1: $6.00
- Dream2: $5.00
- Welcome3: $2.00

## Setup Instructions

1. **Install the app** on your Shopify store
2. **Navigate to the Setup page** in the app
3. **Create Carrier Service**: Click "Create Dynamic Shipping Carrier Service"
4. **Create Delivery Customization**: Click "Create Customer-Based Delivery Customization"

## How It Works

### Carrier Service
- Provides dynamic shipping rates via POST endpoint `/carrier-service`
- Automatically detects customer status (logged in, wholesale tag)
- Returns appropriate pricing tier based on customer type

### Delivery Customization Function
- Hides shipping options that don't match the current customer's pricing tier
- Uses Shopify Functions to customize delivery options at checkout
- Automatically detects customer tags and login status

## Technical Implementation

### Files Structure
```
app/
├── routes/
│   ├── app.setup.jsx          # Setup UI and GraphQL operations
│   └── carrier-service.jsx    # Carrier service endpoint
├── utils/
│   └── graphql-operations.js  # GraphQL queries and mutations
extensions/
└── delivery-customization/    # Shopify Function for delivery customization
    ├── src/
    │   ├── cart_delivery_options_transform_run.graphql
    │   └── cart_delivery_options_transform_run.js
    └── shopify.extension.toml
```

### Required Scopes
- `write_products`
- `write_shipping`
- `read_customers`

## Testing

1. **Development Store**: Use `shopify app dev` to test locally
2. **Create Test Customers**: 
   - Regular logged-in customer
   - Customer with "wholesale" tag
   - Guest checkout (not logged in)
3. **Test Checkout Flow**: Verify different pricing tiers are shown based on customer status

## API Endpoints

### Carrier Service Endpoint
- **URL**: `/carrier-service`
- **Method**: POST
- **Purpose**: Returns shipping rates based on customer status

### Setup Endpoint
- **URL**: `/app/setup`
- **Method**: GET/POST
- **Purpose**: Manage carrier service and delivery customization setup

## Troubleshooting

1. **Carrier Service Not Working**: Check if the callback URL is accessible
2. **Delivery Customization Not Applied**: Verify the function is enabled in Shopify admin
3. **Pricing Not Correct**: Check customer tags and login status detection

## Support

For issues or questions, please check the Shopify Functions documentation or contact support.
