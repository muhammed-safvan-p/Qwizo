export const CREDIT_ROUTES = {
  TRANSACTIONS: '/transactions',
  PACKS: '/packs',
  ORDERS: '/orders',
  VERIFY_ORDER: '/orders/verify',
  WEBHOOK: '/webhook',
  WEBHOOK_ROOT: '/',
} as const;

export const ADMIN_CREDIT_ROUTES = {
  CREDIT_CONFIG: '/credit-config',
  SIGNUP_BONUS: '/credit-config/signup-bonus',
  CREDIT_PACKS: '/credit-config/credit-packs',
  CREDIT_RULES: '/credit-config/credit-rules',
  CREDIT_TRANSACTIONS: '/credit-transactions',
} as const;
