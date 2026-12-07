export const CREDIT_MESSAGES = {
  // Errors
  CONFIG_NOT_FOUND: 'Credit configuration not found',
  CONFIG_SAVE_FAILED: 'Failed to persist credit configuration',
  PACK_NOT_FOUND: 'Credit pack not found or inactive',
  PAYMENT_ORDER_NOT_FOUND: 'Payment order not found',
  INVALID_PAYMENT_SIGNATURE: 'Invalid payment signature',
  ORDER_NOT_CAPTURABLE: 'Payment order cannot be captured in its current state',
  INVALID_WEBHOOK_SIGNATURE: 'Invalid webhook signature',
  INVALID_WEBHOOK_PAYLOAD: 'Invalid webhook JSON payload',
  SIGNUP_BONUS_INVALID: 'Signup bonus credits must be a non-negative integer',
  CREDIT_PACK_ID_REQUIRED: 'Credit packId is required',
  CREDIT_RULE_KEY_REQUIRED: 'Credit rule activity key cannot be empty',
  RAZORPAY_KEY_ID_MISSING: 'Razorpay key ID is not configured',
  RAZORPAY_CREDENTIALS_MISSING: 'Razorpay credentials are not configured',
  RAZORPAY_ORDER_CREATE_FAILED: 'Failed to create Razorpay order',
  PAYMENT_FAILED_DEFAULT: 'Payment failed',
  duplicatePackId: (packId: string) => `Duplicate credit packId: ${packId}`,
  packNameRequired: (packId: string) => `Credit pack "${packId}" must have a name`,
  packCreditsInvalid: (packId: string) =>
    `Credit pack "${packId}" credits must be a positive integer`,
  packPriceInvalid: (packId: string) => `Credit pack "${packId}" priceINR must be greater than 0`,
  ruleCostInvalid: (key: string) => `Credit rule "${key}" cost must be a non-negative integer`,

  // Successes
  CONFIG_RETRIEVED: 'Credit configuration retrieved successfully',
  SIGNUP_BONUS_UPDATED: 'Signup bonus credits updated successfully',
  CREDIT_PACKS_UPDATED: 'Credit packs updated successfully',
  CREDIT_RULES_UPDATED: 'Credit rules updated successfully',
  TRANSACTIONS_RETRIEVED: 'Credit transactions retrieved successfully',
  PACKS_RETRIEVED: 'Credit packs retrieved successfully',
  ORDER_CREATED: 'Payment order created successfully',
  PAYMENT_VERIFIED: 'Payment verified and credits added successfully',
  WEBHOOK_PROCESSED: 'Webhook processed successfully',

  // Descriptions
  signupBonusDescription: (credits: number) => `Signup bonus of ${credits} credits`,
  purchaseDescription: (credits: number, packId: string) =>
    `Purchased ${credits} credits (${packId})`,
} as const;
