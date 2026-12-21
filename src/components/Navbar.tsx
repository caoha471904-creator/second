import { useEffect, useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import type { CategoryKey } from '../data/products';

interface NavbarProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
  onNavigateCategory: (category: CategoryKey) => void;
}

export function Navbar({
  cartCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onNavigateCategory,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategoryLink = (category: CategoryKey) => {
    setMobileMenuOpen(false);
    onNavigateCategory(category);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-[#E7E5E0] shadow-[0_1px_12px_rgba(28,25,23,0.04)]'
          : 'bg-[#FAF9F6] border-[#E7E5E0]/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Left: Brand Wordmark + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 text-[#1C1917] hover:text-[#8B5A2B] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-[#8B5A2B]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#1C1917] whitespace-nowrap shrink-0 hover:text-[#8B5A2B] transition-colors"
          >
            VÉLO LEATHER
          </a>
        </div>

        {/* Center: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-[#44403C]"
        >
          <button
            type="button"
            onClick={() => handleCategoryLink('all')}
            className="whitespace-nowrap shrink-0 hover:text-[#1C1917] relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#8B5A2B] after:transition-all after:duration-200 hover:after:w-full"
          >
            Collection
          </button>
          <button
            type="button"
            onClick={() => handleCategoryLink('bifold')}
            className="whitespace-nowrap shrink-0 hover:text-[#1C1917] relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#8B5A2B] after:transition-all after:duration-200 hover:after:w-full"
          >
            Bifold
          </button>
          <button
            type="button"
            onClick={() => handleCategoryLink('womens')}
            className="whitespace-nowrap shrink-0 hover:text-[#1C1917] relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#8B5A2B] after:transition-all after:duration-200 hover:after:w-full"
          >
            Women’s
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('our-story')}
            className="whitespace-nowrap shrink-0 hover:text-[#1C1917] relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#8B5A2B] after:transition-all after:duration-200 hover:after:w-full"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('reviews')}
            className="whitespace-nowrap shrink-0 hover:text-[#1C1917] relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#8B5A2B] after:transition-all after:duration-200 hover:after:w-full"
          >
            Reviews
          </button>
        </nav>

        {/* Right: Search & Cart */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Desktop Inline Search */}
          <div className="hidden md:flex items-center relative">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (e.target.value.length === 1) {
                  const el = document.getElementById('collection');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              placeholder="Search wallets..."
              aria-label="Search wallets"
              className="w-40 xl:w-52 pl-9 pr-7 py-1.5 text-[13px] bg-[#F4F1EC] text-[#1C1917] placeholder:text-[#78716C] border border-transparent focus:border-[#8B5A2B]/50 focus:bg-white rounded-sm outline-none transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 text-[#78716C] hover:text-[#1C1917] p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1C1917] hover:text-[#8B5A2B] transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-[#8B5A2B]"
          >
            {searchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
          </button>

          {/* Cart Button with Live Badge */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative inline-flex items-center gap-2 px-2.5 sm:px-3.5 h-10 text-[13px] font-medium text-[#1C1917] hover:text-[#8B5A2B] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8B5A2B]"
          >
            <ShoppingBag className="w-[19px] h-[19px] stroke-[1.6]" />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`min-w-[20px] h-5 px-1.5 inline-flex items-center justify-center text-[11px] font-semibold tabular-nums rounded-full transition-colors ${
                cartCount > 0
                  ? 'bg-[#8B5A2B] text-[#FAF9F6]'
                  : 'bg-[#E7E5E0] text-[#57534E]'
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar Dropdown */}
      {searchOpen && (
        <div className="md:hidden border-t border-[#E7E5E0] bg-[#FAF9F6] px-4 py-3 animate-fade-in">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (e.target.value.trim().length === 1) {
                  const el = document.getElementById('collection');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              placeholder="Search bifold, women’s, cardholder..."
              aria-label="Search wallets"
              className="w-full pl-9 pr-9 py-2.5 text-sm bg-[#F4F1EC] text-[#1C1917] placeholder:text-[#78716C] rounded-sm border border-[#E7E5E0] focus:border-[#8B5A2B] focus:bg-white outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 text-[#78716C] hover:text-[#1C1917]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile menu"
          className="lg:hidden border-t border-[#E7E5E0] bg-[#FAF9F6] px-4 py-4 animate-fade-in"
        >
          <div className="flex flex-col divide-y divide-[#E7E5E0]/70 text-sm font-medium text-[#1C1917]">
            <button
              type="button"
              onClick={() => handleCategoryLink('all')}
              className="py-3.5 text-left hover:text-[#8B5A2B] transition-colors"
            >
              All Collections
            </button>
            <button
              type="button"
              onClick={() => handleCategoryLink('bifold')}
              className="py-3.5 text-left hover:text-[#8B5A2B] transition-colors"
            >
              Bifold Wallets
            </button>
            <button
              type="button"
              onClick={() => handleCategoryLink('vertical')}
              className="py-3.5 text-left hover:text-[#8B5A2B] transition-colors"
            >
              Vertical Wallets
            </button>
            <button
              type="button"
              onClick={() => handleCategoryLink('womens')}
              className="py-3.5 text-left hover:text-[#8B5A2B] transition-colors"
            >
              Women’s Wallets
            </button>
            <button
              type="button"
              onClick={() => handleCategoryLink('cardholder')}
              className="py-3.5 text-left hover:text-[#8B5A2B] transition-colors"
            >
              Cardholders
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('our-story')}
              className="py-3.5 text-left hover:text-[#8B5A2B] transition-colors"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('reviews')}
              className="py-3.5 text-left hover:text-[#8B5A2B] transition-colors"
            >
              Customer Reviews
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
