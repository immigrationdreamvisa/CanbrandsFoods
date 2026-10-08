import React from 'react';
import { PageId } from '../types';
import { ArrowRight, CheckCircle2, Factory, Lightbulb, Compass, Award, ShieldAlert, Cpu } from 'lucide-react';
import { ProductIllustration } from '../components/ProductIllustration';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Hero: Editorial Publication Style */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-xs font-mono font-bold text-[#2457E7] uppercase border border-[#BFDBFE]">
              <span className="w-2 h-2 bg-[#2457E7] rounded-full"></span>
              <span>SPECIALTY FOOD LAB & FACILITY PROFILE · MISSISSAUGA, ON</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.08] text-balance">
              WE UNDERSTAND WHAT IT TAKES TO BUILD A FOOD BRAND.
            </h1>

            <p className="text-xl text-[#334155] leading-relaxed font-light">
              “Canbrands combines an entrepreneurial mindset with dedicated gluten-free manufacturing and product development expertise.”
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Overview & Our Story */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 bg-white border-2 border-[#14223B] p-6 shadow-sm">
              <div className="mb-4">
                <span className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                  CANADIAN SPECIALTY ROOTS
                </span>
                <h3 className="font-display font-bold text-2xl text-[#14223B] mt-1">
                  Entrepreneurial Origins
                </h3>
              </div>
              <ProductIllustration type="facility" className="w-full h-56" />
              <div className="mt-4 pt-4 border-t border-[#F1F5F9] text-xs text-[#64748B] space-y-1">
                <p>Location: Mississauga, Ontario, Canada</p>
                <p>Facility: 35,000 sq. ft. dedicated gluten-free commercial bakery</p>
                <p>Audits: BRCGS GFSI benchmarked & CFIA SFCR licensed</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block">
                01 · OUR STORY
              </span>

              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
                Born to Solve Specialty Food Hurdles
              </h2>

              <div className="prose text-[#334155] text-base leading-relaxed space-y-4">
                <p>
                  Most contract food manufacturers are built for rigid, high-volume commodity production. For emerging specialty food brands—especially those pioneering dedicated gluten-free and allergen-free formulas—finding a commercial manufacturing partner that understands flexible pilot runs and continuous recipe adaptation is exceptionally rare.
                </p>
                <p>
                  Canbrands Specialty Foods was created to bridge this exact gap. Founded with an entrepreneurial mindset, our team recognized early on that commercial gluten-free baking requires an entirely distinct science: starch gelatinization, hydrocolloid networking, and moisture barrier protection cannot simply be forced through conventional wheat bakery equipment.
                </p>
                <p>
                  Today, operating from our 35,000 sq. ft. dedicated gluten-free facility in Mississauga, Ontario, we serve as the manufacturing engine and product development lab for leading specialty food innovators across North America.
                </p>
              </div>

              <div className="pt-2 flex items-center gap-4 text-xs font-mono text-[#2457E7]">
                <span className="px-3 py-1 bg-white border border-[#CBD5E1]">100% CANADIAN OWNED & OPERATED</span>
                <span className="px-3 py-1 bg-white border border-[#CBD5E1]">GREATER TORONTO AREA LOGISTICS</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Approach: Three Distinct Sections */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              02 · OPERATING PHILOSOPHY
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              OUR THREE-PILLAR APPROACH
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              How we work alongside brand founders, R&D directors, and supply chain managers.
            </p>
          </div>

          <div className="space-y-8">
            
            {/* Pillar 1 */}
            <div className="p-8 sm:p-10 bg-[#EDF3FF] border-2 border-[#14223B] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-bold text-[#2457E7] block mb-1">
                  PILLAR 01
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-[#14223B]">
                  THINK LIKE AN ENTREPRENEUR
                </h3>
              </div>
              <div className="md:col-span-8 space-y-3">
                <p className="text-base text-[#14223B] font-medium leading-relaxed">
                  Understand the real challenges faced by growing food brands.
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  We know that early cash flow, packaging inventory commitments, and unpredictable retail shelf rollouts require flexibility. We don't force rigid corporate minimums that strangle new launches; we collaborate to build realistic pilot batches that scale as purchase orders grow.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs">
                  <span className="bg-white px-2.5 py-1 text-[#2457E7] font-mono border border-[#BFDBFE]">Flexible pilot runs</span>
                  <span className="bg-white px-2.5 py-1 text-[#2457E7] font-mono border border-[#BFDBFE]">Transparent cost modeling</span>
                  <span className="bg-white px-2.5 py-1 text-[#2457E7] font-mono border border-[#BFDBFE]">Founder-friendly terms</span>
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="p-8 sm:p-10 bg-white border-2 border-[#14223B] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-bold text-[#2457E7] block mb-1">
                  PILLAR 02
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-[#14223B]">
                  SOLVE PRODUCTION CHALLENGES
                </h3>
              </div>
              <div className="md:col-span-8 space-y-3">
                <p className="text-base text-[#14223B] font-medium leading-relaxed">
                  Explore practical ways to manufacture specialty products commercially.
                </p>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Gluten-free batters and doughs behave completely differently from traditional wheat doughs. They require custom hydration handling, specialized depositor tooling, exact proofing controls, and moisture retention solutions to prevent staling. We engineer production lines tailored to your formula.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs">
                  <span className="bg-[#F8FAFC] px-2.5 py-1 text-[#14223B] font-mono border border-[#E2E8F0]">Dough rheology optimization</span>
                  <span className="bg-[#F8FAFC] px-2.5 py-1 text-[#14223B] font-mono border border-[#E2E8F0]">Custom sheeting & slicing</span>
                  <span className="bg-[#F8FAFC] px-2.5 py-1 text-[#14223B] font-mono border border-[#E2E8F0]">Thermal kill-step validation</span>
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="p-8 sm:p-10 bg-[#14223B] text-white border-2 border-[#14223B] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-bold text-[#C9F36A] block mb-1">
                  PILLAR 03
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                  BUILD FOR THE LONG TERM
                </h3>
              </div>
              <div className="md:col-span-8 space-y-3">
                <p className="text-base text-[#C9F36A] font-medium leading-relaxed">
                  Support brands as their requirements and production volumes evolve.
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Our relationship doesn't stop when the first batch is delivered. As your retail footprint expands from regional independents to nationwide supermarket chains or US cross-border distribution, our facility capacity and turnkey services expand right alongside you.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs">
                  <span className="bg-white/10 px-2.5 py-1 text-white font-mono border border-white/20">Dedicated account management</span>
                  <span className="bg-white/10 px-2.5 py-1 text-white font-mono border border-white/20">Supply chain synchronization</span>
                  <span className="bg-white/10 px-2.5 py-1 text-white font-mono border border-white/20">Continuous line automation</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Facility Section */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block">
                03 · THE PHYSICAL ASSETS
              </span>

              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
                35,000 Sq. Ft. of Dedicated Gluten-Free Precision
              </h2>

              <p className="text-base text-[#334155] leading-relaxed">
                Located in Mississauga, Ontario, our commercial bakery features segregated product lines engineered to eliminate cross-contact while accommodating diverse baking formats.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white border border-[#CBD5E1] space-y-2">
                  <div className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                    Segregated Production Lines
                  </div>
                  <p className="text-xs text-[#475569]">
                    Separate lines for sliced yeast breads, griddled wraps, pressed pie crusts, and dry blend batches.
                  </p>
                </div>

                <div className="p-4 bg-white border border-[#CBD5E1] space-y-2">
                  <div className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                    Air & Environmental Hygiene
                  </div>
                  <p className="text-xs text-[#475569]">
                    Zoned positive-pressure airflow and routine environmental swab matrices to ensure absolute allergen purity.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border-2 border-[#14223B] p-6 text-center space-y-4">
              <div className="font-display font-black text-6xl text-[#2457E7]">
                35k
              </div>
              <div className="font-mono text-sm uppercase font-bold text-[#14223B]">
                SQUARE FEET OF DEDICATED FACILITY
              </div>
              <p className="text-xs text-[#64748B] max-w-xs mx-auto">
                No wheat, barley, rye, or triticale is ever permitted within our facility walls.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Closing Call to Action */}
      <section className="py-20 bg-[#2457E7] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            LET'S BUILD SOMETHING GREAT TOGETHER.
          </h2>
          <p className="text-lg text-white/90 max-w-xl mx-auto">
            Ready to discuss your brand's manufacturing roadmap with our Mississauga team?
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#14223B] bg-[#C9F36A] hover:bg-white transition-colors rounded-sm shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
