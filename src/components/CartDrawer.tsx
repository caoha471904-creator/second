import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { formatPrice, type CartItem } from '../data/products';
import { WalletImage } from './WalletImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, colorId: string, delta: number) => void;
  onRemoveItem: (productId: string, colorId: string) => void;
  onClearCart: () => void;
}

type DrawerView = 'cart' | 'checkout' | 'success';

interface OrderReceipt {
  code: string;
  customerName: string;
  phone: string;
  address: string;
  total: number;
  itemCount: number;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [view, setView] = useState<DrawerView>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(() => {
        if (view === 'success') setView('cart');
        setFormError('');
      }, 260);
      return () => clearTimeout(timer);
    }
  }, [open, view]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please enter your full name, phone number, and shipping address.');
      return;
    }
    setFormError('');
    const orderCode = `VL-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceipt({
      code: orderCode,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      total: subtotal,
      itemCount: totalCount,
    });
    onClearCart();
    setCustomerName('');
    setPhone('');
    setAddress('');
    setNote('');
    setView('success');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="VÉLO LEATHER Shopping Cart"
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/50 backdrop-blur-[1.5px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FAF9F6] shadow-2xl flex flex-col animate-drawer-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4.5 border-b border-[#E7E5E0] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            {view === 'checkout' && (
              <button
                type="button"
                onClick={() => setView('cart')}
                aria-label="Back to cart"
                className="p-1 -ml-1 text-[#57534E] hover:text-[#1C1917]"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-serif text-xl font-medium text-[#1C1917]">
              {view === 'cart' && `Shopping Cart (${totalCount})`}
              {view === 'checkout' && 'Shipping Details'}
              {view === 'success' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-[#F4F1EC] text-[#44403C] hover:text-[#1C1917] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {view === 'success' && receipt ? (
          <div className="flex-1 overflow-y-auto px-6 py-12 flex flex-col items-center justify-center text-center">
            <CheckCircle2 className="w-12 h-12 text-[#8B5A2B] stroke-[1.4] mb-5" />
            <p className="text-[12px] tracking-[0.16em] text-[#8B5A2B] font-medium mb-2">
              Order Received
            </p>
            <h3 className="font-serif text-2xl text-[#1C1917] mb-3">
              Thank you, {receipt.customerName}
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed max-w-xs mb-6">
              Order <span className="font-semibold text-[#1C1917] tabular-nums">#{receipt.code}</span>{' '}
              is now being prepared in our atelier. We will confirm delivery via{' '}
              <span className="font-medium text-[#1C1917] tabular-nums">{receipt.phone}</span>.
            </p>

            <div className="w-full bg-[#F4F1EC] rounded-sm p-5 text-left text-[13px] space-y-2.5 mb-8">
              <div className="flex justify-between gap-4">
                <span className="text-[#78716C]">Items</span>
                <span className="font-medium text-[#1C1917] tabular-nums">{receipt.itemCount}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#78716C]">Payment method</span>
                <span className="font-medium text-[#1C1917]">Cash on Delivery (COD)</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#78716C]">Ship to</span>
                <span className="text-[#1C1917] text-right max-w-[190px]">{receipt.address}</span>
              </div>
              <div className="flex justify-between gap-4 pt-2.5 border-t border-[#E7E5E0] font-semibold text-[#1C1917]">
                <span>Total</span>
                <span className="tabular-nums">{formatPrice(receipt.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-3.5 bg-[#1C1917] hover:bg-[#8B5A2B] text-[#FAF9F6] text-sm font-medium rounded-sm transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : view === 'checkout' ? (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
              <p className="text-[13px] text-[#57534E] leading-relaxed">
                Pay on delivery with complimentary tracked shipping. Inspect your wallet before payment.
              </p>

              {formError && (
                <div className="p-3 bg-[#7F1D1D]/8 text-[#7F1D1D] text-[13px] rounded-sm">
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-[13px] font-medium text-[#1C1917] mb-1.5">
                  Full Name <span className="text-[#8B5A2B]">*</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D3CD] focus:border-[#8B5A2B] rounded-sm outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-[13px] font-medium text-[#1C1917] mb-1.5">
                  Phone Number <span className="text-[#8B5A2B]">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (415) 555-0192"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D3CD] focus:border-[#8B5A2B] rounded-sm outline-none transition-colors tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-[13px] font-medium text-[#1C1917] mb-1.5">
                  Shipping Address <span className="text-[#8B5A2B]">*</span>
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street address, apartment, city, postal code"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D3CD] focus:border-[#8B5A2B] rounded-sm outline-none transition-colors resize-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-note" className="block text-[13px] font-medium text-[#1C1917] mb-1.5">
                  Gift Note or Engraving Request
                </label>
                <input
                  id="checkout-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g., Wrap with a handwritten card"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D3CD] focus:border-[#8B5A2B] rounded-sm outline-none transition-colors"
                />
              </div>

              <div className="pt-4 border-t border-[#E7E5E0] text-[13px] space-y-2">
                <div className="flex justify-between text-[#57534E]">
                  <span>Subtotal ({totalCount} {totalCount === 1 ? 'item' : 'items'})</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <span>Shipping</span>
                  <span className="text-[#8B5A2B] font-medium">Free</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E7E5E0] text-[15px] font-semibold text-[#1C1917]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-[#E7E5E0] bg-[#FAF9F6] shrink-0">
              <button
                type="submit"
                className="w-full py-3.5 bg-[#8B5A2B] hover:bg-[#6F451E] text-[#FAF9F6] text-sm font-medium rounded-sm transition-colors"
              >
                Place Order · {formatPrice(subtotal)}
              </button>
            </div>
          </form>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
            <ShoppingBag className="w-11 h-11 text-[#D6D3CD] stroke-[1.3] mb-4" />
            <h3 className="font-serif text-xl text-[#1C1917] mb-2">Your cart is empty</h3>
            <p className="text-sm text-[#57534E] max-w-xs mb-7">
              Explore our handcrafted full-grain leather wallets to find your everyday companion.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-7 py-3 bg-[#1C1917] hover:bg-[#8B5A2B] text-[#FAF9F6] text-sm font-medium rounded-sm transition-colors"
            >
              Browse Collection
            </button>
          </div>
        ) : (
          <>
            {/* Free Shipping Note */}
            <div className="px-6 py-2.5 bg-[#F4F1EC] border-b border-[#E7E5E0] flex items-center gap-2 text-[12px] text-[#57534E]">
              <Truck className="w-3.5 h-3.5 text-[#8B5A2B] shrink-0" />
              <span>
                Your order qualifies for <strong className="text-[#1C1917] font-medium">Free Shipping</strong>
              </span>
            </div>

            {/* Itemized List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E7E5E0]">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.colorId}`}
                  className="py-4 flex gap-4 items-start"
                >
                  <div className="w-20 h-20 bg-[#F4F1EC] rounded-sm overflow-hidden shrink-0">
                    <WalletImage
                      src={item.image}
                      alt={`${item.name} in ${item.colorName}`}
                      styleFilter={item.colorFilter}
                      className="w-full h-full object-cover"
                      imgClassName={item.imageClass}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[14px] font-medium text-[#1C1917] leading-snug line-clamp-1">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.colorId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#A8A29E] hover:text-[#7F1D1D] transition-colors p-0.5 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 text-[12px] text-[#78716C] mt-1">
                      <span
                        className="w-2.5 h-2.5 rounded-full ring-1 ring-black/15 inline-block shrink-0"
                        style={{ backgroundColor: item.colorHex }}
                      />
                      <span>{item.colorName}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 mt-3">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center border border-[#D6D3CD] rounded-sm bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.colorId, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F4F1EC] transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-[12px] font-semibold tabular-nums text-[#1C1917]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.colorId, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F4F1EC] transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-[14px] font-semibold text-[#1C1917] tabular-nums">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Totals & Checkout */}
            <div className="px-6 py-5 border-t border-[#E7E5E0] bg-[#FAF9F6] shrink-0 space-y-3">
              <div className="space-y-1.5 text-[13px]">
                <div className="flex justify-between text-[#57534E]">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-[#1C1917]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#57534E]">
                  <span>Shipping</span>
                  <span className="text-[#8B5A2B] font-medium">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-2.5 border-t border-[#E7E5E0]">
                <span className="text-[14px] font-semibold text-[#1C1917]">Total</span>
                <span className="text-lg font-semibold text-[#1C1917] tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setView('checkout')}
                className="w-full py-3.5 bg-[#1C1917] hover:bg-[#8B5A2B] text-[#FAF9F6] text-sm font-medium rounded-sm transition-colors duration-200"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
