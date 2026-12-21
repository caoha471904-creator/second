import { BRAND_STORY_IMAGE } from '../data/products';
import { WalletImage } from './WalletImage';

interface BrandStoryProps {
  onShopNow: () => void;
}

export function BrandStory({ onShopNow }: BrandStoryProps) {
  return (
    <section
      id="our-story"
      className="bg-[#F4F1EC] border-y border-[#E7E5E0] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Craftsmanship Photograph */}
          <div className="lg:col-span-6 overflow-hidden rounded-sm bg-[#E7E5E0] min-h-[300px] sm:min-h-[380px]">
            <WalletImage
              src={BRAND_STORY_IMAGE}
              alt="Master artisan saddle-stitching a VÉLO LEATHER wallet by hand"
              className="w-full h-full object-cover lg:h-full"
            />
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[12px] font-medium tracking-[0.16em] text-[#8B5A2B] mb-3">
              Our Craft Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-[1.18] font-medium text-[#1C1917] tracking-[-0.015em] text-balance mb-6">
              Slowly crafted so every wallet grows better with time
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#44403C] mb-4">
              Founded in 2019, VÉLO LEATHER was born from a quiet respect for full-grain
              vegetable-tanned hides and traditional European saddle-stitching. We never rely on
              bonded leather, synthetic coatings, or rushed factory sewing lines.
            </p>
            <p className="text-[15px] leading-[1.75] text-[#44403C] mb-8">
              Every edge is beveled, hand-burnished with natural beeswax, and inspected at the
              bench before resting inside a pine gift box. The longer you carry it, the softer the
              grain becomes—recording a patina unique to you.
            </p>

            {/* Quiet Craft Numbers */}
            <div className="grid grid-cols-3 gap-6 py-6 border-y border-[#D6D3CD] mb-8">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] tabular-nums">
                  14 hrs
                </p>
                <p className="text-[12px] text-[#57534E] mt-1">Hand-crafting per wallet</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] tabular-nums">
                  100%
                </p>
                <p className="text-[12px] text-[#57534E] mt-1">Waxed linen hand-stitch</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] tabular-nums">
                  2 yrs
                </p>
                <p className="text-[12px] text-[#57534E] mt-1">Warranty &amp; care</p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onShopNow}
                className="inline-flex items-center px-6 py-3 border border-[#1C1917] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF9F6] text-sm font-medium rounded-sm transition-colors duration-200"
              >
                Explore the Collection
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
