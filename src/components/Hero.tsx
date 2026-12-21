import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface HeroProps {
  onShopNow: () => void;
  onExploreStory: () => void;
}

export function Hero({ onShopNow, onExploreStory }: HeroProps) {
  return (
    <section
      id="top"
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#1C1917]"
    >
      {/* Background Photography */}
      <img
        src={HERO_IMAGE}
        alt="VÉLO LEATHER handcrafted full-grain leather wallets"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center lg:object-[62%_center]"
      />

      {/* Measured Contrast Scrim for Crisp Text Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#141210]/92 via-[#141210]/68 to-[#141210]/20 sm:from-[#141210]/88 sm:via-[#141210]/58 sm:to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#141210]/65 via-transparent to-[#141210]/20"
      />

      {/* Editorial Copy */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        <div className="max-w-xl">
          <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.18em] text-[#E6D5C3] mb-5">
            Handcrafted · Full-Grain Leather
          </p>

          <h1 className="font-serif text-[clamp(2.35rem,4.8vw,3.9rem)] leading-[1.12] font-medium text-[#FAF9F6] tracking-[-0.015em] text-balance mb-6">
            Timeless craft in every single stitch
          </h1>

          <p className="text-[15px] sm:text-base leading-[1.7] text-[#E7E5E0]/90 max-w-md mb-9">
            Every VÉLO LEATHER wallet is hand-cut and saddle-stitched from selected vegetable-tanned
            hides, built to endure and develop a richer patina with every passing year.
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onShopNow}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#8B5A2B] hover:bg-[#6F451E] text-[#FAF9F6] text-sm font-medium tracking-wide rounded-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6] whitespace-nowrap shrink-0"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={onExploreStory}
              className="inline-flex items-center text-sm font-medium text-[#FAF9F6]/90 hover:text-white border-b border-[#FAF9F6]/45 hover:border-[#FAF9F6] pb-1 transition-colors whitespace-nowrap shrink-0"
            >
              Read Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
