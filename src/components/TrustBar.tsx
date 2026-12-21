import { Award, RefreshCw, ShieldCheck, Truck } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: '100% Genuine Leather',
    desc: 'Full-grain cowhide & calfskin, selected by hand',
  },
  {
    icon: Award,
    title: '2-Year Warranty',
    desc: 'Complimentary stitching & hardware repair',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    desc: 'Complimentary tracked delivery on every order',
  },
  {
    icon: RefreshCw,
    title: '30-Day Returns',
    desc: 'Simple exchanges or full refunds, no hassle',
  },
];

export function TrustBar() {
  return (
    <section
      aria-label="Our guarantees"
      className="bg-[#F4F1EC]/75 border-b border-[#E7E5E0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-9">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 lg:gap-8">
          {TRUST_ITEMS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3.5">
              <div className="mt-0.5 text-[#8B5A2B] shrink-0">
                <Icon className="w-5 h-5 stroke-[1.6]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-[13px] sm:text-sm font-semibold text-[#1C1917] leading-snug">
                  {title}
                </h2>
                <p className="text-[12px] text-[#57534E] leading-relaxed mt-0.5">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
