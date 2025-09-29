// @ts-check

/**
 * @typedef {import("../generated/api").Input} Input
 * @typedef {import("../generated/api").CartDeliveryOptionsTransformRunResult} CartDeliveryOptionsTransformRunResult
 * @typedef {import("../generated/api").Operation} Operation
 * @typedef {import("../generated/api").DeliveryOptionHideOperation} DeliveryOptionHideOperation
 * @typedef {import("../generated/api").DeliveryOptionRenameOperation} DeliveryOptionRenameOperation
 */

/**
 * @type {CartDeliveryOptionsTransformRunResult}
 */
const NO_CHANGES = {
  operations: [],
};

/**
 * @param {Input} input
 * @returns {CartDeliveryOptionsTransformRunResult}
 */
export function cartDeliveryOptionsTransformRun(input) {
  // Check if customer is logged in (customer object exists and has an ID)
  const customer = input?.cart?.buyerIdentity?.customer;
  const isLoggedIn = !!(customer && customer.id);

  // Check if customer has wholesale tag
  const hasWholesaleTag = customer?.hasTags?.some(tag => tag.tag === "wholesale" && tag.hasTag) ?? false;

  const operations = [];

  // Process each delivery group
  if (input?.cart?.deliveryGroups) {
    input.cart.deliveryGroups.forEach((group) => {
      if (group.deliveryOptions) {
        group.deliveryOptions.forEach((option) => {
          const optionTitle = option.title?.toLowerCase() || '';
          
          // Determine which customer type this option is for
          let shouldHide = false;
          
          if (optionTitle.includes('not logged in') || optionTitle.includes('(not logged in)')) {
            // Hide "not logged in" options if customer is logged in or has wholesale tag
            shouldHide = isLoggedIn || hasWholesaleTag;
          } else if (optionTitle.includes('logged in') || optionTitle.includes('(logged in)')) {
            // Hide "logged in" options if customer is not logged in or has wholesale tag
            shouldHide = !isLoggedIn || hasWholesaleTag;
          } else if (optionTitle.includes('wholesale') || optionTitle.includes('(wholesale)')) {
            // Hide "wholesale" options if customer doesn't have wholesale tag
            shouldHide = !hasWholesaleTag;
          }
          
          // Hide options that don't match customer type
          if (shouldHide) {
            operations.push({
              deliveryOptionHide: {
                deliveryOptionHandle: option.handle
              }
            });
          }
        });
      }
    });
  }

  return {
    operations
  };
};