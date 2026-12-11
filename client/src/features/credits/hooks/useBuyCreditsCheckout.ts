import { useState } from 'react';
import { useNavigate } from 'react-router';
import { authApi } from '@/features/auth/api/authApi';
import { creditApi } from '@/features/credits/api/creditApi';
import type { CreditPackConfig } from '@/features/credits/types/credit.types';
import { loadRazorpayScript } from '@/features/credits/utils/loadRazorpay';
import { ApiClientError } from '@/shared/api/apiError';
import { useAuth } from '@/shared/hooks/useAuth';

export function useBuyCreditsCheckout() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const clearError = () => {
    setCheckoutError(null);
  };

  const startCheckout = async (pack: CreditPackConfig) => {
    if (isProcessing) return;

    setIsProcessing(true);
    setCheckoutError(null);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        setCheckoutError('Unable to load Razorpay checkout. Please check your connection.');
        setIsProcessing(false);
        return;
      }

      const orderResponse = await creditApi.createOrder({ packId: pack.packId });
      const { razorpayOrderId, amountPaise, currency, keyId } = orderResponse.data;

      const razorpay = new window.Razorpay({
        key: keyId,
        amount: amountPaise,
        currency,
        name: 'Qwizo',
        description: `${pack.name} (${pack.credits} AI Credits)`,
        order_id: razorpayOrderId,
        prefill: {
          ...(user?.name ? { name: user.name } : {}),
          ...(user?.email ? { email: user.email } : {}),
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
          },
        },
        handler: async (paymentResponse) => {
          setCheckoutError(null);
          try {
            const verifyResponse = await creditApi.verifyPayment({
              razorpayOrderId: paymentResponse.razorpay_order_id,
              razorpayPaymentId: paymentResponse.razorpay_payment_id,
              razorpaySignature: paymentResponse.razorpay_signature,
            });

            const meResponse = await authApi.getCurrentUser();
            updateUser(meResponse.data.user);
            void navigate('/credits', {
              state: {
                purchasedCredits: verifyResponse.data.creditsAdded,
                packName: pack.name,
              },
            });
          } catch (verifyError: unknown) {
            if (verifyError instanceof ApiClientError) {
              setCheckoutError(verifyError.message);
            } else {
              setCheckoutError('Payment verification failed. Please contact support.');
            }
          } finally {
            setIsProcessing(false);
          }
        },
      });

      razorpay.on('payment.failed', (failureResponse) => {
        console.error('Razorpay payment failed:', failureResponse.error);
        const message =
          failureResponse.error?.description ??
          failureResponse.error?.reason ??
          'Payment failed. Please try again.';
        setCheckoutError(message);
        setIsProcessing(false);
      });

      razorpay.open();
    } catch (error: unknown) {
      if (error instanceof ApiClientError) {
        setCheckoutError(error.message);
      } else {
        setCheckoutError('Failed to initiate checkout. Please try again.');
      }
      setIsProcessing(false);
    }
  };

  return {
    startCheckout,
    isProcessing,
    checkoutError,
    clearError,
  };
}
