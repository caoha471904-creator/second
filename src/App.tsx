import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import {
  PRODUCTS,
  type CartItem,
  type CategoryKey,
  type WalletColor,
  type WalletProduct,
} from './data/products';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { ProductGrid } from './components/ProductGrid';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { BrandStory } from './components/BrandStory';
import { ReviewsSection } from './components/ReviewsSection';
import { NewsletterFooter } from './components/NewsletterFooter';

const CART_STORAGE_KEY = 'velo_leather_cart_en_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<WalletProduct | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage access errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const scrollToCatalog = () => {
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToStory = () => {
    const el = document.getElementById('our-story');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavigateCategory = (category: CategoryKey) => {
    setSelectedCategory(category);
    scrollToCatalog();
  };

  const handleAddToCart = (
    product: WalletProduct,
    color: WalletColor,
    quantity = 1
  ) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.productId === product.id && i.colorId === color.id
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: Math.min(20, next[existingIdx].quantity + quantity),
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          colorId: color.id,
          colorName: color.name,
          colorHex: color.hex,
          colorFilter: color.filter,
          name: product.name,
          categoryLabel: product.categoryLabel,
          image: product.image,
          imageClass: product.imageClass,
          price: product.price,
          quantity,
        },
      ];
    });

    setToastMessage(`Added ${product.name} (${color.name}) to cart`);
  };

  const handleUpdateQuantity = (
    productId: string,
    colorId: string,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.colorId === colorId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, colorId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.productId === productId && item.colorId === colorId))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1C1917]">
      <Navbar
        cartCount={totalCartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setCartOpen(true)}
        onNavigateCategory={handleNavigateCategory}
      />

      <main className="flex-1">
        <Hero onShopNow={scrollToCatalog} onExploreStory={scrollToStory} />

        <TrustBar />

        <ProductGrid
          products={filteredProducts}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onQuickView={setQuickViewProduct}
          onQuickAdd={(product, color) => handleAddToCart(product, color, 1)}
        />

        <BrandStory onShopNow={scrollToCatalog} />

        <ReviewsSection />
      </main>

      <NewsletterFooter onNavigateCategory={handleNavigateCategory} />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-3 bg-[#1C1917] text-[#FAF9F6] text-[13px] font-medium rounded-sm shadow-xl flex items-center gap-3 animate-toast-enter"
        >
          <Check className="w-4 h-4 text-[#D6B08C] shrink-0" />
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-[#D6B08C] hover:text-[#FAF9F6] underline underline-offset-2 whitespace-nowrap shrink-0 ml-1"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
