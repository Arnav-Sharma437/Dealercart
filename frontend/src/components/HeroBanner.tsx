import { ArrowRight, ShieldCheck, Truck, FileSpreadsheet } from 'lucide-react';

interface HeroBannerProps {
  onExploreProducts: () => void;
  onBrowseBrands: () => void;
}

export function HeroBanner({ onExploreProducts, onBrowseBrands }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] text-white">
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#1D4ED8]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-blue-200 tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Trusted by 1,200+ Authorized Dealers & Retailers
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] tracking-tight text-white">
              Your Trusted Partner in Wholesale Shopping
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Source genuine electronics, power tools, appliances, and accessories directly at
              MOQ-aware wholesale pricing. Built for dealers who value speed, reliability, and
              streamlined bulk ordering.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreProducts}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1D4ED8] hover:bg-blue-600 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Explore Products
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onBrowseBrands}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/25 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Browse Brands
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-lg">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-white">2,100+</p>
                <p className="text-xs text-slate-300 mt-0.5">Active SKUs</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-white">12+</p>
                <p className="text-xs text-slate-300 mt-0.5">Leading Brands</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-white">24h</p>
                <p className="text-xs text-slate-300 mt-0.5">Avg. Dispatch</p>
              </div>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#132C52]">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"
                alt="Wholesale warehouse fulfillment"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="p-5 bg-[#0F2647] border-t border-white/10 grid grid-cols-3 gap-3 text-center">
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span className="text-[11px] font-medium text-slate-200">100% Genuine</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-5 h-5 text-blue-300" />
                  <span className="text-[11px] font-medium text-slate-200">Bulk Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <FileSpreadsheet className="w-5 h-5 text-amber-300" />
                  <span className="text-[11px] font-medium text-slate-200">GST Invoices</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
