import { useState } from 'react';
import { Banknote, CheckCircle2, Minus, Plus, ShoppingBag, Smartphone, Trash2, X } from 'lucide-react';
import { ShopProduct, SITE_INFO } from '../data/siteData';

export interface CartItem {
  product: ShopProduct;
  quantity: number;
}

type PaymentMethod = 'bkash' | 'nagad' | 'cod';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethod;
  name: string;
  subtitle: string;
  brandColor: string;
  badgeText: string;
}> = [
  {
    id: 'bkash',
    name: 'bKash',
    subtitle: 'Send Money / Pay',
    brandColor: '#E2136E',
    badgeText: 'bK',
  },
  {
    id: 'nagad',
    name: 'Nagad',
    subtitle: 'Send Money / Pay',
    brandColor: '#F26522',
    badgeText: 'NG',
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    subtitle: 'Khulna & Courier',
    brandColor: '#3F5B47',
    badgeText: 'COD',
  },
];

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('Sonadanga, Khulna');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bkash');
  const [walletNumber, setWalletNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [confirmedSummary, setConfirmedSummary] = useState<{
    name: string;
    method: PaymentMethod;
    trxId: string;
    total: number;
  } | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const activePayment = PAYMENT_OPTIONS.find((p) => p.id === paymentMethod) ?? PAYMENT_OPTIONS[0];
  const isMfs = paymentMethod === 'bkash' || paymentMethod === 'nagad';

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || items.length === 0) return;
    if (isMfs && (!walletNumber.trim() || !transactionId.trim())) return;
    setConfirmedSummary({
      name: customerName.trim(),
      method: paymentMethod,
      trxId: transactionId.trim(),
      total: subtotal,
    });
    onClearCart();
  };

  const resetAndClose = () => {
    setConfirmedSummary(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div
        className="flex h-full w-full max-w-md flex-col border-l shadow-2xl"
        style={{
          backgroundColor: 'var(--theme-bg)',
          borderColor: 'var(--theme-border)',
          color: 'var(--theme-ink)',
        }}
      >
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          <div className="flex items-center gap-3">
            <img
              src={SITE_INFO.shopLogo}
              alt="Hennaly Bridal Logo"
              className="h-9 w-9 rounded-full bg-white object-contain p-0.5"
            />
            <div>
              <h2 className="font-editorial-display text-base font-bold">Your Hennaly Cart</h2>
              <p className="text-xs" style={{ color: 'var(--theme-muted)' }}>
                {items.reduce((acc, i) => acc + i.quantity, 0)} item(s) selected
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ borderColor: 'var(--theme-border)' }}
            aria-label="Close cart"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {confirmedSummary ? (
            <div
              className="rounded-2xl border p-6 text-center"
              style={{
                backgroundColor: 'var(--theme-card)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <CheckCircle2
                className="mx-auto h-10 w-10"
                style={{ color: 'var(--theme-accent)' }}
              />
              <h3 className="mt-3 text-lg font-bold">Order Request Confirmed</h3>
              <p className="mt-2 text-sm" style={{ color: 'var(--theme-muted)' }}>
                Thank you, {confirmedSummary.name}. Your Hennaly order (৳
                {confirmedSummary.total.toLocaleString()}) via{' '}
                <span className="font-semibold" style={{ color: 'var(--theme-ink)' }}>
                  {confirmedSummary.method === 'bkash'
                    ? 'bKash'
                    : confirmedSummary.method === 'nagad'
                      ? 'Nagad'
                      : 'Cash on Delivery'}
                </span>
                {confirmedSummary.trxId ? (
                  <>
                    {' '}
                    with TrxID{' '}
                    <span className="font-editorial-mono font-semibold" style={{ color: 'var(--theme-ink)' }}>
                      {confirmedSummary.trxId}
                    </span>
                  </>
                ) : null}{' '}
                has been prepared for{' '}
                <span className="font-medium" style={{ color: 'var(--theme-ink)' }}>
                  {SITE_INFO.email}
                </span>
                .
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-5 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase"
                style={{ backgroundColor: 'var(--theme-accent)' }}
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 opacity-40" />
              <p className="mt-3 text-base font-semibold">Your cart is empty</p>
              <p className="mt-1 max-w-xs text-sm" style={{ color: 'var(--theme-muted)' }}>
                Browse organic bridal henna cones, aftercare kits, and bridal booking packages in the Hennaly Shop.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-xl border p-3"
                  style={{
                    backgroundColor: 'var(--theme-card)',
                    borderColor: 'var(--theme-border)',
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold leading-snug">{product.name}</h3>
                        <p className="text-xs" style={{ color: 'var(--theme-muted)' }}>
                          {product.unit}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        className="p-1 opacity-60 hover:opacity-100"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div
                        className="inline-flex items-center gap-2 rounded-full border px-2 py-1"
                        style={{ borderColor: 'var(--theme-border)' }}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="p-0.5"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-editorial-mono min-w-4 text-center text-xs font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="p-0.5"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-editorial-mono text-sm font-bold">
                        ৳{(product.price * quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <form
                onSubmit={handleCheckout}
                className="space-y-3 border-t pt-4"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <p className="text-xs font-bold tracking-wider uppercase" style={{ color: 'var(--theme-muted)' }}>
                  Quick Order &amp; Booking Details
                </p>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--theme-card)',
                    borderColor: 'var(--theme-border)',
                  }}
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--theme-card)',
                    borderColor: 'var(--theme-border)',
                  }}
                />
                <input
                  type="text"
                  required
                  placeholder="Delivery address (e.g. Sonadanga, Khulna)"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--theme-card)',
                    borderColor: 'var(--theme-border)',
                  }}
                />

                {/* Payment Method: bKash, Nagad & Cash on Delivery */}
                <div className="space-y-2 pt-2">
                  <p
                    className="text-xs font-bold tracking-wider uppercase"
                    style={{ color: 'var(--theme-muted)' }}
                  >
                    Payment Method (bKash / Nagad)
                  </p>
                  <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Payment method">
                    {PAYMENT_OPTIONS.map((option) => {
                      const selected = paymentMethod === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setPaymentMethod(option.id)}
                          className="flex flex-col items-start rounded-xl border p-2.5 text-left transition-all"
                          style={{
                            backgroundColor: selected ? 'var(--theme-surface)' : 'var(--theme-card)',
                            borderColor: selected ? option.brandColor : 'var(--theme-border)',
                            boxShadow: selected ? `inset 0 0 0 1px ${option.brandColor}` : undefined,
                          }}
                        >
                          <div className="flex w-full items-center justify-between gap-1">
                            <span
                              className="inline-flex h-6 min-w-7 items-center justify-center rounded-md px-1.5 text-[10px] font-extrabold text-white"
                              style={{ backgroundColor: option.brandColor }}
                            >
                              {option.badgeText}
                            </span>
                            {option.id === 'cod' ? (
                              <Banknote className="h-3.5 w-3.5 opacity-60" />
                            ) : (
                              <Smartphone className="h-3.5 w-3.5 opacity-60" />
                            )}
                          </div>
                          <span className="mt-2 text-xs font-bold leading-tight">{option.name}</span>
                          <span
                            className="mt-0.5 text-[10px] leading-tight"
                            style={{ color: 'var(--theme-muted)' }}
                          >
                            {option.subtitle}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {isMfs ? (
                    <div
                      className="space-y-2 rounded-xl border p-3"
                      style={{
                        backgroundColor: 'var(--theme-card)',
                        borderColor: activePayment.brandColor,
                      }}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold" style={{ color: activePayment.brandColor }}>
                          {activePayment.name} Payment Instructions
                        </span>
                        <span className="font-editorial-mono font-bold">
                          ৳{subtotal.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
                        Send Money ৳{subtotal.toLocaleString()} via {activePayment.name} App or dial{' '}
                        <span className="font-editorial-mono font-semibold" style={{ color: 'var(--theme-ink)' }}>
                          {paymentMethod === 'bkash' ? '*247#' : '*167#'}
                        </span>{' '}
                        with reference <strong>HENNALY</strong>, then enter your sender number and TrxID below.
                      </p>
                      <input
                        type="tel"
                        required={isMfs}
                        placeholder={`Your ${activePayment.name} account number (01XXXXXXXXX)`}
                        value={walletNumber}
                        onChange={(e) => setWalletNumber(e.target.value)}
                        className="w-full rounded-lg border px-3 py-2 text-xs outline-none"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                        }}
                      />
                      <input
                        type="text"
                        required={isMfs}
                        placeholder={`${activePayment.name} Transaction ID (e.g. 9A7B2K8M)`}
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value.toUpperCase())}
                        className="font-editorial-mono w-full rounded-lg border px-3 py-2 text-xs uppercase outline-none"
                        style={{
                          backgroundColor: 'var(--theme-bg)',
                          borderColor: 'var(--theme-border)',
                        }}
                      />
                    </div>
                  ) : (
                    <p className="text-[11px]" style={{ color: 'var(--theme-muted)' }}>
                      Pay ৳{subtotal.toLocaleString()} upon delivery in Sonadanga, Khulna or courier doorstep.
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 text-sm font-bold">
                  <span>Subtotal</span>
                  <span className="font-editorial-mono text-base">৳{subtotal.toLocaleString()}</span>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full py-3 text-xs font-bold tracking-widest text-white uppercase transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: isMfs ? activePayment.brandColor : 'var(--theme-accent)',
                  }}
                >
                  {isMfs ? `Confirm Order with ${activePayment.name}` : 'Confirm Hennaly Order'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
