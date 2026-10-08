import React from 'react';
import { PageId } from '../types';
import { ArrowRight, Sparkles, FlaskConical, Scale, Microscope, CheckCircle2, ChevronRight } from 'lucide-react';
import { FoodLabDiagram } from '../components/FoodLabDiagram';
import { ProductIllustration } from '../components/ProductIllustration';

interface ProductDevelopmentPageProps {
  onNavigate: (page: PageId, categoryId?: string) => void;
}

export const ProductDevelopmentPage: React.FC<ProductDevelopmentPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Hero: Food-Science Inspired */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0] bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE]">
                <span className="w-2.5 h-2.5 bg-[#C9F36A] rounded-full"></span>
                <span>CULINARY R&D & FORMULATION LAB · MISSISSAUGA</span>
              </div>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.08] text-balance">
                FROM A GOOD IDEA TO A MARKET-READY PRODUCT.
              </h1>

              <p className="text-xl text-[#334155] leading-relaxed max-w-xl">
                “Whether you have a new concept or an existing recipe that needs commercialization, our team can help explore the next steps.”
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#2457E7] hover:bg-[#1b45bd] transition-colors rounded-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Tell Us What You Want To Create</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('capabilities')}
                  className="px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#14223B] bg-[#F4F5F7] hover:bg-[#EDF3FF] border border-[#CBD5E1] transition-colors rounded-sm cursor-pointer"
                >
                  <span>Explore Capabilities</span>
                </button>
              </div>
            </div>

            {/* Right Food Science Lab Visual */}
            <div className="lg:col-span-5 bg-[#F8FAFC] border-2 border-[#14223B] p-6 shadow-xl relative">
              <div className="absolute top-0 right-0 bg-[#C9F36A] text-[#14223B] px-3 py-1 font-mono text-[10px] font-bold">
                FOOD SCIENCE SUITE
              </div>
              <ProductIllustration type="lab" className="w-full h-56" />
              <div className="mt-4 pt-4 border-t border-[#E2E8F0] grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="font-mono text-[10px] text-[#2457E7] uppercase block">DOUGH RHEOLOGY</span>
                  <span className="font-bold text-[#14223B]">Viscosity & Shear Analysis</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-[#2457E7] uppercase block">SHELF-LIFE PROTOCOL</span>
                  <span className="font-bold text-[#14223B]">Water Activity Testing (aw)</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Development Services: 3 Modular Columns */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              01 · R&D OFFERINGS
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              DEVELOPMENT SERVICES
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Specialized food formulation engineered to bridge culinary artistry and high-speed commercial lines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="p-8 bg-white border-2 border-[#14223B] space-y-4 shadow-sm relative">
              <div className="w-12 h-12 bg-[#EDF3FF] text-[#2457E7] flex items-center justify-center rounded-sm">
                <LightbulbIcon className="w-6 h-6" />
              </div>
              <div className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                SERVICE 01
              </div>
              <h3 className="font-display font-bold text-2xl text-[#14223B]">
                New Product Ideas
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Explore the development of specialty food concepts from scratch. We help define your sensory profile, select functional starches, design clean-label ingredient decks, and establish product benchmarks.
              </p>
              <div className="pt-4 border-t border-[#F1F5F9] text-xs space-y-1.5 text-[#334155]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7]" />
                  <span>Custom ingredient formulation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7]" />
                  <span>Target nutrient & calorie parameters</span>
                </div>
              </div>
            </div>

            {/* Service 2 */}
            <div className="p-8 bg-white border-2 border-[#14223B] space-y-4 shadow-sm relative">
              <div className="w-12 h-12 bg-[#EDF3FF] text-[#2457E7] flex items-center justify-center rounded-sm">
                <Scale className="w-6 h-6" />
              </div>
              <div className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                SERVICE 02
              </div>
              <h3 className="font-display font-bold text-2xl text-[#14223B]">
                Recipe Commercialization
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Assess an existing home or commissary recipe for commercial production. We resolve challenges such as dough sticking, pan release, conveyor shear, and baking loss while preserving taste.
              </p>
              <div className="pt-4 border-t border-[#F1F5F9] text-xs space-y-1.5 text-[#334155]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7]" />
                  <span>Machinability & hydration adjustments</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7]" />
                  <span>Cost-of-goods-sold optimization</span>
                </div>
              </div>
            </div>

            {/* Service 3 */}
            <div className="p-8 bg-white border-2 border-[#14223B] space-y-4 shadow-sm relative">
              <div className="w-12 h-12 bg-[#EDF3FF] text-[#2457E7] flex items-center justify-center rounded-sm">
                <FlaskConical className="w-6 h-6" />
              </div>
              <div className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                SERVICE 03
              </div>
              <h3 className="font-display font-bold text-2xl text-[#14223B]">
                Development Support
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Work closely with our in-house team to explore product requirements and production possibilities. From nutritional calculations and allergen validation to pilot line scale-up trials.
              </p>
              <div className="pt-4 border-t border-[#F1F5F9] text-xs space-y-1.5 text-[#334155]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7]" />
                  <span>Pilot batch trials on industrial lines</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7]" />
                  <span>Packaging barrier & shelf-life testing</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Visual Process: Interactive Four-Stage Sequence */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              02 · INTERACTIVE PIPELINE
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              THE DEVELOPMENT SEQUENCE
            </h2>
            <p className="mt-3 text-sm text-[#475569]">
              IDEA → RECIPE → REFINEMENT → PRODUCTION. Select any stage in the interactive console below to explore specific laboratory deliverables and food science parameters.
            </p>
          </div>

          <FoodLabDiagram onStageSelect={() => {}} />

          <div className="mt-6 p-4 bg-[#F8FAFC] border border-[#CBD5E1] text-xs text-[#64748B] flex items-center justify-between">
            <span>Note: Development timelines depend on recipe complexity and trial iteration requirements. Canbrands explores practical production approaches collaboratively.</span>
            <button
              onClick={() => onNavigate('contact')}
              className="font-bold text-[#2457E7] hover:underline whitespace-nowrap ml-4"
            >
              Start Lab Exploration →
            </button>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[#2457E7] text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            HAVE A RECIPE OR SPECIALTY FOOD CONCEPT?
          </h2>
          <p className="text-base text-white/90 max-w-xl mx-auto">
            Talk to our development team about exploring feasibility, ingredient sourcing, and pilot commercial batches.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#14223B] bg-[#C9F36A] hover:bg-white transition-colors rounded-sm shadow-xl inline-flex items-center gap-2 cursor-pointer font-display"
            >
              <span>Tell Us What You Want To Create</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

function LightbulbIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  );
}
