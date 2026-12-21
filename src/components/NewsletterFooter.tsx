import { useState, type FormEvent } from 'react';
import { Check, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import type { CategoryKey } from '../data/products';

interface NewsletterFooterProps {
  onNavigateCategory: (category: CategoryKey) => void;
}

export function NewsletterFooter({ onNavigateCategory }: NewsletterFooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#1C1917] text-[#E7E5E0]">
      {/* Newsletter Band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[12px] tracking-[0.16em] text-[#D6B08C] font-medium mb-3">
              The VÉLO Journal
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#FAF9F6] text-balance mb-3">
              Enjoy 10% off your first handcrafted wallet
            </h2>
            <p className="text-sm text-[#A8A29E] mb-7">
              Early access to small-batch hides, seasonal editions, and leather care guides.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-5 py-3 bg-[#8B5A2B]/25 border border-[#8B5A2B]/50 text-[#FAF9F6] text-sm rounded-sm">
                <Check className="w-4 h-4 text-[#D6B08C]" />
                <span>Thank you for subscribing. Your welcome code is on its way.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 px-4 py-3 text-sm bg-white/8 text-[#FAF9F6] placeholder:text-[#A8A29E] border border-white/15 focus:border-[#D6B08C] rounded-sm outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#8B5A2B] hover:bg-[#A66C3E] text-[#FAF9F6] text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div>
            <p className="font-serif text-xl font-semibold tracking-[0.14em] text-[#FAF9F6] mb-3">
              VÉLO LEATHER
            </p>
            <p className="text-[13px] leading-relaxed text-[#A8A29E] max-w-xs mb-5">
              Independent leather goods atelier crafting understated, enduring wallets built for
              daily carry.
            </p>
            <div className="flex items-center gap-3 text-[#A8A29E]">
              <a
                href="#top"
                aria-label="VÉLO LEATHER on Instagram"
                className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-white/15 hover:border-[#D6B08C] hover:text-[#FAF9F6] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:care@veloleather.com"
                aria-label="Email VÉLO LEATHER"
                className="w-9 h-9 inline-flex items-center justify-center rounded-sm border border-white/15 hover:border-[#D6B08C] hover:text-[#FAF9F6] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Collection Links */}
          <div>
            <h3 className="text-[13px] font-semibold tracking-wide text-[#FAF9F6] mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#A8A29E]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('bifold')}
                  className="hover:text-[#FAF9F6] transition-colors"
                >
                  Classic Bifolds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('vertical')}
                  className="hover:text-[#FAF9F6] transition-colors"
                >
                  Vertical Wallets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('womens')}
                  className="hover:text-[#FAF9F6] transition-colors"
                >
                  Women’s Wallets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('cardholder')}
                  className="hover:text-[#FAF9F6] transition-colors"
                >
                  Slim Cardholders
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-[13px] font-semibold tracking-wide text-[#FAF9F6] mb-4">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#A8A29E]">
              <li>2-Year Craft Warranty</li>
              <li>30-Day Free Returns</li>
              <li>Free Worldwide Shipping</li>
              <li>Leather Care Guide</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[13px] font-semibold tracking-wide text-[#FAF9F6] mb-4">
              Atelier &amp; Showroom
            </h3>
            <ul className="space-y-3 text-[13px] text-[#A8A29E]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6B08C] shrink-0 mt-0.5" />
                <span>42 Le Loi Street, District 1, Ho Chi Minh City</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D6B08C] shrink-0" />
                <span className="tabular-nums">+84 908 624 888 (9:00 – 21:00)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D6B08C] shrink-0" />
                <span>care@veloleather.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#78716C]">
          <p>© 2026 VÉLO LEATHER. All rights reserved.</p>
          <p>Handcrafted full-grain leather goods</p>
        </div>
      </div>
    </footer>
  );
}
