import React, { useState } from 'react';
import { PageId, ProductCategory } from '../types';
import { PRODUCT_CATEGORIES } from '../data/products';
import { ArrowRight, ArrowUpRight, Check, SlidersHorizontal } from 'lucide-react';
import { ProductIllustration } from '../components/ProductIllustration';

interface ProductCapabilitiesPageProps {
  onNavigate: (page: PageId, categoryId?: string) => void;
  onOpenProduct: (product: ProductCategory) => void;
  initialFilter?: string;
}

export const ProductCapabilitiesPage: React.FC<ProductCapabilitiesPageProps> = ({
  onNavigate,
  onOpenProduct,
  initialFilter = 'all'
}) => {
  const [activeFilter, setActiveFilter] = useState<string>(initialFilter);

  const filteredProducts = activeFilter === 'all'
    ? PRODUCT_CATEGORIES
    : PRODUCT_CATEGORIES.filter(p => p.id === activeFilter);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE]">
              <span className="w-2.5 h-2.5 bg-[#C9F36A] rounded-full"></span>
              <span>SPECIALTY BAKERY CATALOGUE · 7 CORE PLATFORMS</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.08] text-balance">
              A WORLD OF SPECIALTY FOOD POSSIBILITIES.
            </h1>

            <p className="text-xl text-[#334155] leading-relaxed">
              Explore our core commercial manufacturing platforms. Every product is produced in our dedicated 35,000 sq. ft. gluten-free Mississauga facility with customized formats for retail, foodservice, and co-packing brands.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar & Catalogue Grid */}
      <section className="py-16 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Interactive Filter Tabs (Button-based) */}
          <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#CBD5E1] mb-12">
            <span className="text-xs font-mono font-bold text-[#64748B] uppercase mr-2 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>FILTER PLATFORM:</span>
            </span>

            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#2457E7] text-white shadow-sm'
                  : 'bg-white text-[#14223B] border border-[#CBD5E1] hover:border-[#2457E7]'
              }`}
            >
              All Categories ({PRODUCT_CATEGORIES.length})
            </button>

            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer ${
                  activeFilter === cat.id
                    ? 'bg-[#2457E7] text-white shadow-sm'
                    : 'bg-white text-[#14223B] border border-[#CBD5E1] hover:border-[#2457E7]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Responsive Asymmetrical Product Catalogue Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((cat, idx) => (
              <div
                key={cat.id}
                onClick={() => onOpenProduct(cat)}
                className="bg-white border-2 border-[#14223B] p-6 flex flex-col justify-between group hover:border-[#2457E7] hover:shadow-xl transition-all cursor-pointer relative"
              >
                <div>
                  {/* Category illustration frame */}
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 mb-4 relative overflow-hidden">
                    <ProductIllustration type={cat.iconType} className="w-full h-44" accent={cat.colorAccent} />
                    <div className="absolute top-2 right-2 bg-white/90 px-2 py-0.5 font-mono text-[9px] text-[#2457E7] font-bold border border-[#BFDBFE]">
                      GLUTEN-FREE
                    </div>
                  </div>

                  <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
                    PLATFORM 0{idx + 1}
                  </span>

                  <h3 className="font-display font-black text-2xl text-[#14223B] mb-2 group-hover:text-[#2457E7] transition-colors">
                    {cat.name}
                  </h3>

                  <p className="text-xs text-[#475569] leading-relaxed mb-4">
                    {cat.tagline}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 border-t border-[#F1F5F9] pt-3 text-xs text-[#334155]">
                    {cat.capabilities.slice(0, 2).map((item, i) => (
                      <div key={i} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#2457E7] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-[#E2E8F0] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {cat.specialtyAttributes.slice(0, 2).map((attr, i) => (
                      <span key={i} className="text-[10px] font-mono bg-[#EDF3FF] text-[#2457E7] px-2 py-0.5">
                        {attr}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#2457E7] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* End Section: Don't See Your Product? */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-block px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE]">
            CUSTOM & PROPRIETARY FORMULATIONS
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl text-[#14223B] tracking-tight">
            DON'T SEE YOUR PRODUCT?
          </h2>

          <p className="text-lg text-[#334155] max-w-xl mx-auto leading-relaxed">
            “As long as your product is gluten-free, we'd love to hear about it.”
          </p>

          <p className="text-xs text-[#64748B] max-w-lg mx-auto">
            Our flexible segregated lines and continuous mixing assets can be adapted to produce custom extruded, sheeted, griddled, or dry-blended specialty food innovations.
          </p>

          <div className="pt-4">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#2457E7] hover:bg-[#1b45bd] transition-colors rounded-sm shadow-xl inline-flex items-center gap-2 cursor-pointer font-display"
            >
              <span>Talk To Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
