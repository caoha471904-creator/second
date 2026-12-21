import { Eye, Plus, SearchX, Star } from 'lucide-react';
import {
  CATEGORIES,
  formatPrice,
  type CategoryKey,
  type WalletColor,
  type WalletProduct,
} from '../data/products';
import { WalletImage } from './WalletImage';

interface ProductGridProps {
  products: WalletProduct[];
  selectedCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
  searchQuery: string;
  onClearSearch: () => void;
  onQuickView: (product: WalletProduct) => void;
  onQuickAdd: (product: WalletProduct, color: WalletColor) => void;
}

export function ProductGrid({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onClearSearch,
  onQuickView,
  onQuickAdd,
}: ProductGridProps) {
  return (
    <section
      id="collection"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 pb-6 border-b border-[#E7E5E0]">
        <div>
          <p className="text-[12px] font-medium tracking-[0.16em] text-[#8B5A2B] mb-2">
            2026 Collection
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] tracking-[-0.015em] text-balance">
            Signature handcrafted pieces
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter wallets by category"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 -mb-1 no-scrollbar"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat.key)}
                className={`px-3.5 sm:px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 rounded-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#8B5A2B] ${
                  active
                    ? 'bg-[#1C1917] text-[#FAF9F6]'
                    : 'text-[#57534E] hover:text-[#1C1917] hover:bg-[#F4F1EC]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Search Banner */}
      {searchQuery.trim() && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 text-sm text-[#57534E]">
          <p>
            Showing <span className="font-semibold text-[#1C1917] tabular-nums">{products.length}</span>{' '}
            {products.length === 1 ? 'result' : 'results'} for{' '}
            <span className="font-medium text-[#1C1917]">“{searchQuery.trim()}”</span>
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="text-[#8B5A2B] hover:text-[#6F451E] font-medium underline underline-offset-4"
          >
            Clear search
          </button>
        </div>
      )}

      {/* Product Grid: 2 cols mobile, 4 cols desktop */}
      {products.length === 0 ? (
        <div className="py-20 text-center flex flex-col items-center justify-center border border-[#E7E5E0] bg-[#F4F1EC]/50 rounded-sm px-6">
          <SearchX className="w-10 h-10 text-[#8B5A2B]/60 stroke-[1.4] mb-4" />
          <h3 className="font-serif text-xl text-[#1C1917] mb-2">
            No matching wallets found
          </h3>
          <p className="text-sm text-[#57534E] max-w-sm mb-6">
            Try searching for “Siena”, “Bifold”, “Women’s”, or “Cardholder”, or view the full collection.
          </p>
          <button
            type="button"
            onClick={() => {
              onClearSearch();
              onSelectCategory('all');
            }}
            className="px-6 py-2.5 bg-[#1C1917] text-[#FAF9F6] text-sm font-medium rounded-sm hover:bg-[#8B5A2B] transition-colors"
          >
            View All Wallets
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12">
          {products.map((product) => {
            const defaultColor =
              product.colors.find((c) => c.id === product.defaultColorId) ?? product.colors[0];

            return (
              <article
                key={product.id}
                className="group flex flex-col h-full transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Product Visual */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F1EC] rounded-sm mb-3.5 sm:mb-4">
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    aria-label={`Quick view ${product.name}`}
                    className="w-full h-full block focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#8B5A2B]"
                  >
                    <WalletImage
                      src={product.image}
                      alt={`${product.name} in ${defaultColor.name}`}
                      styleFilter={defaultColor.filter}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      imgClassName={product.imageClass}
                    />
                  </button>

                  {/* Single Quiet Text Tag (optional) */}
                  {product.tag && (
                    <span className="pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] sm:text-[11px] font-medium tracking-wide text-[#FAF9F6] bg-[#1C1917]/82 backdrop-blur-[2px] rounded-xs">
                      {product.tag}
                    </span>
                  )}

                  {/* Subtle Desktop Hover Action Bar */}
                  <div className="hidden sm:flex items-center gap-2 absolute inset-x-3 bottom-3 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 bg-[#FAF9F6]/95 hover:bg-white text-[#1C1917] text-[12px] font-medium rounded-sm shadow-sm backdrop-blur-sm transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product, defaultColor)}
                      aria-label={`Add ${product.name} to cart`}
                      className="inline-flex items-center justify-center w-9 h-[34px] bg-[#1C1917] hover:bg-[#8B5A2B] text-[#FAF9F6] rounded-sm shadow-sm transition-colors shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Metadata Line (Zero-Pill) */}
                <div className="flex items-center justify-between gap-2 text-[11px] sm:text-[12px] text-[#78716C] mb-1">
                  <span className="truncate">{product.categoryLabel}</span>
                  <span className="inline-flex items-center gap-1 shrink-0 tabular-nums text-[#57534E]">
                    <Star className="w-3 h-3 fill-[#8B5A2B] text-[#8B5A2B]" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="hidden sm:inline text-[#A8A29E]">({product.reviewCount})</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-[14px] sm:text-[16px] font-medium text-[#1C1917] leading-snug mb-1.5">
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="text-left hover:text-[#8B5A2B] transition-colors line-clamp-1"
                  >
                    {product.name}
                  </button>
                </h3>

                {/* Quiet Short Description (Desktop) */}
                <p className="hidden sm:block text-[12.5px] text-[#57534E] leading-relaxed line-clamp-1 mb-3">
                  {product.shortDesc}
                </p>

                {/* Color Dots + Aligned Price Baseline */}
                <div className="mt-auto pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#E7E5E0]/70">
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-[14px] sm:text-[15px] font-semibold text-[#1C1917]">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-[11px] sm:text-[12px] text-[#A8A29E] line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  {/* Subtle Color Swatch Indicators */}
                  <div
                    className="flex items-center gap-1.5"
                    aria-label={`${product.colors.length} color options`}
                  >
                    {product.colors.map((c) => (
                      <span
                        key={c.id}
                        title={c.name}
                        style={{ backgroundColor: c.hex }}
                        className="w-2.5 h-2.5 rounded-full ring-1 ring-black/15"
                      />
                    ))}
                  </div>
                </div>

                {/* Mobile Quick Add Action */}
                <button
                  type="button"
                  onClick={() => onQuickAdd(product, defaultColor)}
                  className="sm:hidden mt-3 w-full py-2 text-[12px] font-medium text-[#1C1917] bg-[#F4F1EC] hover:bg-[#1C1917] hover:text-[#FAF9F6] rounded-sm transition-colors"
                >
                  Add to Cart
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
