import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, Star, Truck, X } from 'lucide-react';
import { formatPrice, type WalletColor, type WalletProduct } from '../data/products';
import { WalletImage } from './WalletImage';

interface QuickViewModalProps {
  product: WalletProduct | null;
  onClose: () => void;
  onAddToCart: (product: WalletProduct, color: WalletColor, quantity: number) => void;
}

export function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColorId(product.defaultColorId);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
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
  }, [product, onClose]);

  if (!product) return null;

  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];

  const handleConfirm = () => {
    onAddToCart(product, activeColor, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1C1917]/55 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FAF9F6] rounded-sm shadow-2xl grid grid-cols-1 md:grid-cols-2 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#FAF9F6]/90 hover:bg-[#1C1917] text-[#1C1917] hover:text-[#FAF9F6] transition-colors shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Product Gallery Preview */}
        <div className="bg-[#F4F1EC] flex flex-col justify-center relative min-h-[260px] sm:min-h-[360px] md:min-h-full overflow-hidden">
          <WalletImage
            src={product.image}
            alt={`${product.name} in ${activeColor.name}`}
            styleFilter={activeColor.filter}
            loading="eager"
            className="w-full h-full object-cover transition-all duration-300"
            imgClassName={product.imageClass}
          />
          <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#FAF9F6]/92 backdrop-blur-sm text-[11px] font-medium text-[#44403C] rounded-xs">
            Selected: {activeColor.name}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col">
          <div className="flex items-center gap-2 text-[12px] text-[#78716C] mb-2">
            <span>{product.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#57534E] tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#8B5A2B] text-[#8B5A2B]" />
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <h2
            id="quick-view-title"
            className="font-serif text-2xl sm:text-[28px] leading-tight font-medium text-[#1C1917] mb-3"
          >
            {product.name}
          </h2>

          <div className="flex items-baseline gap-3 tabular-nums mb-5 pb-5 border-b border-[#E7E5E0]">
            <span className="text-xl sm:text-2xl font-semibold text-[#1C1917]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-[#A8A29E] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="text-[14px] leading-[1.68] text-[#44403C] mb-6">
            {product.description}
          </p>

          {/* Color Swatches */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-[13px] mb-2.5">
              <span className="font-medium text-[#1C1917]">Leather Finish</span>
              <span className="text-[#57534E]">{activeColor.name}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {product.colors.map((color) => {
                const selected = color.id === activeColor.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColorId(color.id)}
                    aria-label={`Select color ${color.name}`}
                    aria-pressed={selected}
                    className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5A2B] ${
                      selected
                        ? 'ring-2 ring-[#8B5A2B] ring-offset-2 ring-offset-[#FAF9F6]'
                        : 'ring-1 ring-black/15 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  >
                    {selected && <Check className="w-4 h-4 text-[#FAF9F6] drop-shadow-sm" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Specifications */}
          <dl className="space-y-2 text-[13px] py-4 mb-6 border-y border-[#E7E5E0]/80">
            <div className="flex justify-between gap-4">
              <dt className="text-[#78716C] shrink-0">Material</dt>
              <dd className="text-[#1C1917] text-right font-medium">{product.material}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#78716C] shrink-0">Dimensions</dt>
              <dd className="text-[#1C1917] text-right tabular-nums">{product.dimensions}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#78716C] shrink-0">Capacity</dt>
              <dd className="text-[#1C1917] text-right">{product.capacity}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#78716C] shrink-0">Craftsmanship</dt>
              <dd className="text-[#1C1917] text-right">{product.craftNote}</dd>
            </div>
          </dl>

          {/* Quantity + Add to Cart */}
          <div className="mt-auto flex items-stretch gap-3">
            <div className="inline-flex items-center border border-[#D6D3CD] rounded-sm bg-white shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-11 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F4F1EC] transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#1C1917]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-11 inline-flex items-center justify-center text-[#1C1917] hover:bg-[#F4F1EC] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="flex-1 h-11 px-5 bg-[#1C1917] hover:bg-[#8B5A2B] text-[#FAF9F6] text-sm font-medium rounded-sm transition-colors duration-200 whitespace-nowrap"
            >
              Add to Cart · {formatPrice(product.price * quantity)}
            </button>
          </div>

          {/* Quiet Reassurance Line */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-[12px] text-[#57534E]">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#8B5A2B]" />
              Free shipping
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8B5A2B]" />
              2-year leather &amp; stitch warranty
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
