import React, { useState } from 'react';
import { PageId, ProductCategory } from '../types';
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, Factory, Award, Sparkles, ChevronRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/products';
import { SPECIALTY_DIETS } from '../data/specialties';
import { QUALITY_CERTIFICATIONS } from '../data/certifications';
import { ProductIllustration } from '../components/ProductIllustration';

interface HomePageProps {
  onNavigate: (page: PageId, categoryId?: string) => void;
  onOpenProduct: (product: ProductCategory) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenProduct }) => {
  const [selectedSpecialtyIndex, setSelectedSpecialtyIndex] = useState(0);

  return (
    <div className="bg-white">
      {/* SECTION 1: HERO — Product-First Composition */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] border border-[#BFDBFE] text-xs font-mono font-bold tracking-wider text-[#2457E7] uppercase">
                <span className="w-2 h-2 bg-[#2457E7] rounded-full"></span>
                <span>CANBRANDS SPECIALTY FOODS · MISSISSAUGA, CANADA</span>
              </div>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.05] text-balance">
                GREAT FOOD.<br />
                STRONGER BRANDS.<br />
                <span className="text-[#2457E7]">BUILT TOGETHER.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl">
                Dedicated gluten-free manufacturing, product development, and turnkey support to help specialty food brands move from idea to their next stage of growth.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#2457E7] hover:bg-[#1b45bd] transition-all rounded-sm shadow-sm flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Let's Talk About Your Product</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => onNavigate('capabilities')}
                  className="px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#14223B] bg-[#F4F5F7] hover:bg-[#EDF3FF] hover:text-[#2457E7] border border-[#CBD5E1] transition-all rounded-sm flex items-center justify-center cursor-pointer"
                >
                  <span>Explore Our Capabilities</span>
                </button>
              </div>

              {/* Core Facility Proof Anchor */}
              <div className="pt-6 border-t border-[#E2E8F0] grid grid-cols-3 gap-4 text-xs">
                <div>
                  <div className="font-display font-black text-xl text-[#14223B]">35,000</div>
                  <div className="text-[#64748B] font-mono text-[11px] uppercase">SQ. FT. FACILITY</div>
                </div>
                <div>
                  <div className="font-display font-black text-xl text-[#2457E7]">100%</div>
                  <div className="text-[#64748B] font-mono text-[11px] uppercase">ZERO GLUTEN</div>
                </div>
                <div>
                  <div className="font-display font-black text-xl text-[#14223B]">BRCGS</div>
                  <div className="text-[#64748B] font-mono text-[11px] uppercase">GFSI BENCHMARKED</div>
                </div>
              </div>
            </div>

            {/* Right Hero Product Composition */}
            <div className="lg:col-span-6 relative">
              {/* Lime accent geometric shape behind the product array */}
              <div className="absolute -top-4 -right-4 w-56 h-56 bg-[#C9F36A] rounded-2xl -z-10 transform rotate-3"></div>
              
              <div className="grid grid-cols-2 gap-4">
                {/* Large Featured Loaf / Bread Card */}
                <div 
                  onClick={() => onOpenProduct(PRODUCT_CATEGORIES[0])}
                  className="col-span-2 bg-[#F8FAFC] border-2 border-[#14223B] p-5 shadow-lg relative group cursor-pointer hover:border-[#2457E7] transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] font-bold text-[#2457E7] tracking-wider uppercase">
                      ARTISANAL BAKERY LINE
                    </span>
                    <span className="text-xs text-[#64748B] group-hover:text-[#2457E7] flex items-center gap-1">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <ProductIllustration type="bread" className="w-full h-44 sm:h-52" accent="#C9F36A" />
                  <div className="mt-2 flex items-baseline justify-between">
                    <h3 className="font-display font-black text-lg text-[#14223B]">
                      Gluten-Free Sandwich Breads & Buns
                    </h3>
                    <span className="text-xs font-mono text-[#64748B]">Sliced & Packed</span>
                  </div>
                </div>

                {/* Sub-card 1: Tortillas & Wraps */}
                <div 
                  onClick={() => onOpenProduct(PRODUCT_CATEGORIES[1])}
                  className="bg-[#EDF3FF] border border-[#BFDBFE] p-4 group cursor-pointer hover:border-[#2457E7] transition-all"
                >
                  <ProductIllustration type="tortilla" className="w-full h-28" accent="#C9F36A" />
                  <div className="mt-2">
                    <span className="font-mono text-[10px] text-[#2457E7] uppercase font-bold block">Pliable Formulation</span>
                    <h4 className="font-display font-bold text-sm text-[#14223B]">Tortillas & Wraps</h4>
                  </div>
                </div>

                {/* Sub-card 2: Pizza Crusts */}
                <div 
                  onClick={() => onOpenProduct(PRODUCT_CATEGORIES[3])}
                  className="bg-white border border-[#CBD5E1] p-4 group cursor-pointer hover:border-[#2457E7] transition-all"
                >
                  <ProductIllustration type="pizza" className="w-full h-28" accent="#2457E7" />
                  <div className="mt-2">
                    <span className="font-mono text-[10px] text-[#2457E7] uppercase font-bold block">Pizzeria Rise</span>
                    <h4 className="font-display font-bold text-sm text-[#14223B]">Pizza Crusts & Flatbread</h4>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT WE DO — Three-Column Modular Composition */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
                02 · CORE CAPABILITIES
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
                THE RIGHT SUPPORT. AT EVERY STAGE.
              </h2>
            </div>
            <p className="mt-4 md:mt-0 text-sm text-[#475569] max-w-md">
              From culinary formulation in our Mississauga test lab to high-throughput commercial co-packing and turnkey logistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Module 1: Contract Manufacturing */}
            <div className="bg-white border-2 border-[#14223B] flex flex-col justify-between p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div>
                <div className="bg-[#EDF3FF] p-4 mb-6 border border-[#BFDBFE]">
                  <ProductIllustration type="facility" className="w-full h-36" />
                </div>
                <div className="font-mono text-xs text-[#2457E7] font-bold uppercase mb-1">
                  MODULE 01
                </div>
                <h3 className="font-display font-black text-2xl text-[#14223B] mb-3">
                  Contract Manufacturing
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  Creative, cost-efficient production for specialty food products. We adapt commercial baking equipment to overcome the unique physical challenges of gluten-free doughs.
                </p>
              </div>
              <button
                onClick={() => onNavigate('contract-manufacturing')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2457E7] group-hover:text-[#1b45bd] transition-colors pt-4 border-t border-[#F1F5F9] cursor-pointer"
              >
                <span>Explore Manufacturing</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Module 2: Product Development */}
            <div className="bg-white border-2 border-[#14223B] flex flex-col justify-between p-6 shadow-sm hover:shadow-md transition-shadow group relative">
              {/* Highlight bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#C9F36A]"></div>
              <div>
                <div className="bg-[#EDF3FF] p-4 mb-6 border border-[#BFDBFE]">
                  <ProductIllustration type="lab" className="w-full h-36" />
                </div>
                <div className="font-mono text-xs text-[#2457E7] font-bold uppercase mb-1">
                  MODULE 02
                </div>
                <h3 className="font-display font-black text-2xl text-[#14223B] mb-3">
                  Product Development
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  In-house expertise to develop new ideas or commercialize existing recipes. We balance starches, binders, and fibers to achieve authentic taste and resilient crumb structure.
                </p>
              </div>
              <button
                onClick={() => onNavigate('product-development')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2457E7] group-hover:text-[#1b45bd] transition-colors pt-4 border-t border-[#F1F5F9] cursor-pointer"
              >
                <span>Develop Your Product</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Module 3: Turnkey Solutions */}
            <div className="bg-white border-2 border-[#14223B] flex flex-col justify-between p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div>
                <div className="bg-[#EDF3FF] p-4 mb-6 border border-[#BFDBFE]">
                  <ProductIllustration type="blends" className="w-full h-36" accent="#C9F36A" />
                </div>
                <div className="font-mono text-xs text-[#2457E7] font-bold uppercase mb-1">
                  MODULE 03
                </div>
                <h3 className="font-display font-black text-2xl text-[#14223B] mb-3">
                  Turnkey Solutions
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  Support across ingredient sourcing, quality management, regulatory compliance assistance, GS1 barcoding, order processing, and temperature-controlled shipping logistics.
                </p>
              </div>
              <button
                onClick={() => onNavigate('turnkey-solutions')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2457E7] group-hover:text-[#1b45bd] transition-colors pt-4 border-t border-[#F1F5F9] cursor-pointer"
              >
                <span>Discover Turnkey Support</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: THE FACILITY — Technical Architectural Grid */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Side: Facility Schematic & Technical Annotations */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border-2 border-[#14223B] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                    PLANT SPECIFICATION // MISSISSAUGA, ON
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    LAT: 43.5186° N · LON: 79.7042° W
                  </span>
                </div>
                <ProductIllustration type="facility" className="w-full h-64 sm:h-72" />
              </div>

              {/* Technical Annotations around image */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-[#CBD5E1]">
                <div className="p-2.5 bg-white border border-[#E2E8F0] text-center">
                  <span className="font-mono text-[10px] text-[#2457E7] font-bold block">
                    FACILITY STATUS
                  </span>
                  <span className="text-xs font-bold text-[#14223B]">
                    DEDICATED GLUTEN-FREE
                  </span>
                </div>
                <div className="p-2.5 bg-white border border-[#E2E8F0] text-center">
                  <span className="font-mono text-[10px] text-[#2457E7] font-bold block">
                    ZONING
                  </span>
                  <span className="text-xs font-bold text-[#14223B]">
                    SEGREGATED LINES
                  </span>
                </div>
                <div className="p-2.5 bg-white border border-[#E2E8F0] text-center">
                  <span className="font-mono text-[10px] text-[#2457E7] font-bold block">
                    LINE FLEXIBILITY
                  </span>
                  <span className="text-xs font-bold text-[#14223B]">
                    RAPID CHANGEOVER
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: Cobalt-Blue Panel */}
            <div className="lg:col-span-5 bg-[#2457E7] text-white p-8 sm:p-10 flex flex-col justify-between border-2 border-[#14223B] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9F36A] opacity-20 transform rotate-45 translate-x-12 -translate-y-12"></div>
              
              <div className="space-y-6">
                <span className="inline-block px-3 py-1 bg-white/10 text-[#C9F36A] font-mono text-xs font-bold uppercase tracking-wider">
                  COMMERCIAL BAKERY INFRASTRUCTURE
                </span>

                <div>
                  <div className="font-display font-black text-5xl sm:text-6xl text-white tracking-tight">
                    35,000
                  </div>
                  <div className="font-display font-bold text-2xl text-[#C9F36A] tracking-wide mt-1">
                    SQ. FT.
                  </div>
                  <p className="text-base font-semibold text-white/95 mt-2">
                    A dedicated gluten-free commercial bakery.
                  </p>
                </div>

                <p className="text-sm text-white/85 leading-relaxed">
                  “A flexible production environment with segregated product lines designed to accommodate a wide variety of specialty food products.”
                </p>

                <div className="space-y-2.5 text-xs text-white/90 pt-4 border-t border-white/20">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C9F36A]" />
                    <span>Positive-pressure air filtration & HEPA clean zones</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C9F36A]" />
                    <span>Segregated allergen-controlled staging rooms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C9F36A]" />
                    <span>Rapid pilot-batch to continuous multi-pallet output</span>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => onNavigate('about')}
                  className="w-full py-3.5 px-4 bg-white text-[#2457E7] hover:bg-[#C9F36A] hover:text-[#14223B] font-bold text-xs uppercase tracking-wider transition-colors text-center cursor-pointer"
                >
                  Tour The Facility & Story
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: PRODUCT GALLERY — Asymmetric Modular Gallery */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
                04 · PRODUCT DIRECTORY
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
                WHAT CAN WE MAKE TOGETHER?
              </h2>
            </div>
            <button
              onClick={() => onNavigate('capabilities')}
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2457E7] hover:underline"
            >
              <span>Explore Product Capabilities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Asymmetric Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_CATEGORIES.map((product, idx) => (
              <div
                key={product.id}
                onClick={() => onOpenProduct(product)}
                className="bg-white border-2 border-[#14223B] p-5 flex flex-col justify-between group hover:border-[#2457E7] hover:shadow-lg transition-all cursor-pointer relative"
              >
                {idx === 0 && (
                  <div className="absolute top-0 right-0 bg-[#C9F36A] text-[#14223B] px-3 py-1 font-mono text-[10px] font-bold">
                    CORE LINE
                  </div>
                )}
                <div>
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 mb-4">
                    <ProductIllustration type={product.iconType} className="w-full h-36" accent={product.colorAccent} />
                  </div>
                  <div className="font-mono text-[10px] text-[#2457E7] font-bold uppercase mb-1">
                    CATEGORY 0{idx + 1}
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#14223B] mb-2 group-hover:text-[#2457E7] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                    {product.tagline}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs">
                  <span className="text-[#64748B] font-mono text-[11px]">
                    {product.formats[0]}
                  </span>
                  <span className="font-bold text-[#2457E7] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>View Specs</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('capabilities')}
              className="px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#14223B] hover:bg-[#2457E7] transition-colors rounded-sm cursor-pointer"
            >
              Explore Full Product Capabilities
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: SPECIALTY IS OUR STRENGTH — Pale-Blue Background */}
      <section className="py-20 bg-[#EDF3FF] border-b border-[#BFDBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              05 · SPECIALTY DIETARY MANDATE
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              SPECIALTY IS OUR STRENGTH.
            </h2>
            <p className="mt-3 text-sm text-[#334155] leading-relaxed">
              We specialize in complex ingredient formulations and specialized consumer dietary protocols. Browse our core specialty requirements below.
            </p>
          </div>

          {/* Interactive Typographic Selection Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mb-8">
            {SPECIALTY_DIETS.map((diet, index) => {
              const isSelected = index === selectedSpecialtyIndex;
              return (
                <button
                  key={diet.id}
                  onClick={() => setSelectedSpecialtyIndex(index)}
                  className={`p-3 sm:p-4 text-left transition-all border relative cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#2457E7] shadow-sm -translate-y-0.5'
                      : 'bg-white/60 border-transparent hover:bg-white hover:border-[#CBD5E1]'
                  }`}
                >
                  {/* Subtle animated blue selection line */}
                  {isSelected && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#2457E7]"></div>
                  )}
                  <div className="font-display font-black text-xs sm:text-sm text-[#14223B] tracking-tight">
                    {diet.name}
                  </div>
                  <div className="font-mono text-[9px] text-[#2457E7] uppercase mt-1">
                    {diet.badge}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Specialty Detail Drawer */}
          <div className="bg-white border-2 border-[#14223B] p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 space-y-3">
                <div className="inline-block px-2.5 py-0.5 bg-[#EDF3FF] text-[#2457E7] text-[11px] font-mono font-bold uppercase">
                  {SPECIALTY_DIETS[selectedSpecialtyIndex].badge}
                </div>
                <h3 className="font-display font-black text-2xl text-[#14223B]">
                  {SPECIALTY_DIETS[selectedSpecialtyIndex].headline}
                </h3>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {SPECIALTY_DIETS[selectedSpecialtyIndex].description}
                </p>
                <div className="pt-2 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#14223B]">Standard Verification:</span> {SPECIALTY_DIETS[selectedSpecialtyIndex].standardsNote}
                </div>
              </div>

              <div className="md:col-span-4 bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs space-y-3">
                <div className="font-mono font-bold text-[#2457E7] uppercase text-[11px]">
                  Target Applications
                </div>
                <ul className="space-y-1.5 text-[#334155]">
                  {SPECIALTY_DIETS[selectedSpecialtyIndex].targetApplications.map((app, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#2457E7] rounded-full"></span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <button
                    onClick={() => onNavigate('specialty-diets')}
                    className="text-xs font-bold uppercase text-[#2457E7] hover:underline"
                  >
                    View All Specialty Requirements →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 text-[11px] text-[#64748B] italic">
            * Note: These represent supported product or manufacturing requirements, not a blanket promise that every single line or product meets every designation.
          </div>
        </div>
      </section>

      {/* SECTION 6: BUILT FOR GROWING BRANDS — Split Layout with Commercial Baker Environment */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Commercial Baker Visual */}
            <div className="lg:col-span-6 relative">
              <div className="bg-[#F8FAFC] border-2 border-[#14223B] p-6 shadow-md relative">
                <div className="flex items-center justify-between mb-4 border-b border-[#E2E8F0] pb-3">
                  <span className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                    COMMERCIAL BAKERY ENVIRONMENT
                  </span>
                  <span className="font-mono text-[10px] text-[#64748B]">
                    MISSISSAUGA PLANT
                  </span>
                </div>
                <ProductIllustration type="facility" className="w-full h-64" />
                <div className="mt-4 p-3 bg-[#EDF3FF] border-l-4 border-[#2457E7] text-xs text-[#14223B]">
                  <strong>Baker craftsmanship meets industrial repeatability:</strong> Our experienced production team calibrates proofing and ovens specifically for specialty gluten-free dough dynamics.
                </div>
              </div>
            </div>

            {/* Right Column: Copy & 3 Short Points */}
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block">
                06 · SCALABILITY & PARTNERSHIP
              </span>

              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B] leading-tight">
                YOU BRING THE VISION.<br />
                WE BRING THE FLEXIBILITY.
              </h2>

              <p className="text-base text-[#334155] leading-relaxed">
                “Whether you're launching a new product or scaling an established brand, our team works with you to explore practical production solutions that fit your needs.”
              </p>

              {/* Three short points */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#EDF3FF] text-[#2457E7] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-[#14223B]">
                      Develop something new
                    </h4>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Collaborate with our formulation specialists to create unique gluten-free products from scratch.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#EDF3FF] text-[#2457E7] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-[#14223B]">
                      Commercialize an existing recipe
                    </h4>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Translate kitchen or commissary recipes to high-efficiency industrial automated lines.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-[#EDF3FF] text-[#2457E7] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-[#14223B]">
                      Grow with a long-term manufacturing partner
                    </h4>
                    <p className="text-xs text-[#475569] mt-0.5">
                      Scale production volume seamlessly as your retail distribution and regional footprints expand.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#2457E7] hover:bg-[#1b45bd] transition-colors rounded-sm shadow-sm cursor-pointer"
                >
                  Tell Us About Your Brand
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7: QUALITY AND CERTIFICATIONS */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              07 · RIGOROUS STANDARDS
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              QUALITY IS BUILT INTO THE PROCESS.
            </h2>
            <p className="mt-3 text-sm text-[#475569] leading-relaxed">
              We operate under dedicated gluten-free discipline, GFSI benchmarked standards, and rigorous preventive control plans to safeguard your brand reputation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUALITY_CERTIFICATIONS.slice(0, 3).map((cert) => (
              <div key={cert.id} className="p-6 bg-[#F8FAFC] border-2 border-[#14223B] space-y-4">
                <div className="flex items-center justify-between">
                  <ShieldCheck className="w-6 h-6 text-[#2457E7]" />
                  <span className="font-mono text-[10px] bg-[#EDF3FF] text-[#2457E7] px-2 py-0.5 font-bold uppercase">
                    {cert.status}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#14223B]">
                  {cert.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-[#EDF3FF] border border-[#BFDBFE]">
            <div className="text-xs text-[#14223B]">
              <strong>Full regulatory compliance:</strong> CFIA Safe Food for Canadians Licensed, FDA registered for export, and COR Kosher supervised runs.
            </div>
            <button
              onClick={() => onNavigate('quality')}
              className="px-5 py-2.5 bg-[#2457E7] text-white hover:bg-[#1b45bd] text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer"
            >
              View Quality & Certifications
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CALL TO ACTION — Vivid Cobalt Blue with Lime Accent */}
      <section className="py-20 bg-[#2457E7] text-white relative overflow-hidden">
        {/* Lime accent geometric shape */}
        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#C9F36A] rounded-3xl transform rotate-12 -z-0 opacity-90"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-xs font-bold text-[#C9F36A] uppercase tracking-wider block">
                08 · START YOUR PROJECT
              </span>

              <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
                HAVE A PRODUCT IN MIND?
              </h2>

              <p className="text-lg text-white/90 max-w-xl">
                Let's explore how we can help bring it to market.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#14223B] bg-[#C9F36A] hover:bg-white transition-colors rounded-sm shadow-xl flex items-center gap-2 cursor-pointer font-display"
                >
                  <span>Start A Conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white/10 backdrop-blur-sm p-6 border border-white/20 text-xs space-y-3">
              <div className="font-mono text-[11px] text-[#C9F36A] font-bold uppercase">
                MISSISSAUGA PLANT CONTACT
              </div>
              <p className="text-white/80">
                Canbrands Specialty Foods Inc.<br />
                3500 Laird Road, Unit 4<br />
                Mississauga, ON, Canada
              </p>
              <p className="text-white/90 font-mono">
                Phone: (905) 829-6003<br />
                Email: orders@canbrands.ca
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
