import { Link } from 'react-router';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Coins,
  Package,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useBuyCreditsCheckout } from '@/features/credits/hooks/useBuyCreditsCheckout';
import { useCreditPacks } from '@/features/credits/hooks/useCreditPacks';
import { Badge, Button, Card, EmptyState, Skeleton } from '@/shared/ui';

function formatINR(amount: number): string {
  return `₹${amount.toFixed(2)}`;
}

export default function BuyCreditsPage() {
  const { packs, selectedPack, setSelectedPackId, isLoading, errorMessage, refetch } =
    useCreditPacks();
  const { startCheckout, isProcessing, checkoutError, clearError } = useBuyCreditsCheckout();

  const handleCheckout = () => {
    if (!selectedPack || isProcessing) return;
    void startCheckout(selectedPack);
  };

  const basePrice = selectedPack ? selectedPack.priceINR / 1.18 : 0;
  const gstAmount = selectedPack ? selectedPack.priceINR - basePrice : 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1.5">
          <Link
            to="/credits"
            className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="size-3.5" strokeWidth={2} />
            Back to Credits
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Discounted Credit Packs</h1>
          <p className="text-sm text-text-secondary">
            Choose a prepaid credit package to power AI quiz generation, vision OCR, and grading.
          </p>
        </div>

        <Badge variant="neutral" className="w-fit gap-1.5 px-3 py-1">
          <ShieldCheck className="size-3.5 text-green-600 dark:text-green-400" strokeWidth={2} />
          No Expiry on Credits
        </Badge>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-md border border-danger-500/30 bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400"
        >
          <span className="flex items-center gap-2">
            <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
            {errorMessage}
          </span>
          <Button variant="secondary" size="sm" onClick={() => void refetch()}>
            Retry
          </Button>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Card key={index} className="flex flex-col gap-4 p-6">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-4 w-44" />
              <Skeleton className="h-9 w-32" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="mt-2 h-10 w-full rounded-md" />
            </Card>
          ))}
        </div>
      ) : packs.length === 0 ? (
        <Card className="p-6">
          <EmptyState
            icon={<Package className="size-6" strokeWidth={2} />}
            title="No credit packs available"
            description="Credit packages are currently unavailable. Please check back later."
          />
        </Card>
      ) : (
        <>
          {/* Credit Packs Row */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {packs.map((pack, index) => {
              const isSelected = selectedPack?.packId === pack.packId;
              const isPopular = packs.length >= 3 && index === 1;
              const perCreditCost = pack.credits > 0 ? pack.priceINR / pack.credits : 0;

              return (
                <Card
                  key={pack.packId}
                  onClick={() => {
                    if (isProcessing) return;
                    setSelectedPackId(pack.packId);
                    clearError();
                  }}
                  className={`relative flex cursor-pointer flex-col justify-between gap-5 p-6 transition-all ${
                    isSelected
                      ? 'border-primary-500 ring-2 ring-primary-500/20'
                      : 'hover:border-border-strong'
                  }`}
                >
                  {isPopular && (
                    <Badge
                      variant="primary"
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 gap-1 px-3 py-0.5 shadow-sm"
                    >
                      <Sparkles className="size-3" strokeWidth={2} />
                      Most Popular
                    </Badge>
                  )}

                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-lg font-semibold text-text-primary">{pack.name}</h2>
                        <p className="mt-0.5 text-xs text-text-secondary">{pack.description}</p>
                      </div>
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-400">
                        <Coins className="size-4" strokeWidth={2} />
                      </div>
                    </div>

                    <div className="flex items-baseline gap-1.5 pt-1">
                      <span className="text-3xl font-bold tracking-tight text-text-primary tabular-nums">
                        {pack.credits.toLocaleString()}
                      </span>
                      <span className="text-sm font-medium text-text-secondary">Credits</span>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-text-primary tabular-nums">
                        {formatINR(pack.priceINR)}
                      </span>
                      <span className="text-xs text-text-muted tabular-nums">
                        ({formatINR(perCreditCost)} / credit)
                      </span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant={isSelected ? 'primary' : 'secondary'}
                    className="w-full"
                    disabled={isProcessing}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPackId(pack.packId);
                      clearError();
                    }}
                    leftIcon={isSelected ? <Check className="size-4" strokeWidth={2} /> : undefined}
                  >
                    {isSelected ? 'Selected' : 'Select Pack'}
                  </Button>
                </Card>
              );
            })}
          </div>

          {/* Order Summary (Below Pack Row) */}
          {selectedPack && (
            <Card className="flex flex-col gap-5 p-6">
              <div className="flex flex-col justify-between gap-2 border-b border-border-default pb-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-semibold text-text-primary">Order Summary</h2>
                  <p className="text-xs text-text-secondary">One-time prepaid credit purchase</p>
                </div>
                <Badge variant="info" className="w-fit">
                  Active Order
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center">
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-text-secondary">Selected Pack</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-text-primary">{selectedPack.name}</span>
                      <Badge variant="neutral">{selectedPack.credits} Cr</Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-text-secondary">Credits Included</span>
                    <span className="font-semibold text-primary-600 dark:text-primary-400">
                      +{selectedPack.credits.toLocaleString()} Credits
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-text-secondary">Base Price</span>
                    <span className="font-medium tabular-nums text-text-primary">
                      {formatINR(basePrice)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-text-secondary">Applicable GST (18%)</span>
                    <span className="font-medium tabular-nums text-text-primary">
                      {formatINR(gstAmount)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-4 rounded-lg border border-border-default bg-bg-subtle/50 p-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                        Total Due
                      </p>
                      <p className="text-xs text-text-muted">Inclusive of all taxes (INR)</p>
                    </div>
                    <span className="text-2xl font-bold tracking-tight tabular-nums text-text-primary">
                      {formatINR(selectedPack.priceINR)}
                    </span>
                  </div>

                  {checkoutError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-md border border-danger-500/30 bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-400"
                    >
                      <AlertCircle className="size-4 shrink-0" strokeWidth={2} />
                      <span>{checkoutError}</span>
                    </div>
                  )}

                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    isLoading={isProcessing}
                    disabled={isProcessing}
                    onClick={handleCheckout}
                    rightIcon={<ArrowRight className="size-4" strokeWidth={2} />}
                  >
                    {isProcessing ? 'Processing Checkout...' : 'Proceed to Razorpay Checkout'}
                  </Button>

                  <div className="flex items-center justify-between gap-2 text-xs text-text-muted">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck
                        className="size-3.5 text-green-600 dark:text-green-400"
                        strokeWidth={2}
                      />
                      Secured by Razorpay
                    </span>
                    <span>UPI · Cards · Netbanking</span>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
