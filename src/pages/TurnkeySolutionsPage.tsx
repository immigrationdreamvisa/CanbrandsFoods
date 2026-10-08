import React from 'react';
import { PageId } from '../types';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, QrCode, FileCheck, ClipboardList, Truck, Globe2 } from 'lucide-react';
import { TurnkeyWorkflow } from '../components/TurnkeyWorkflow';
import { TURNKEY_SERVICES } from '../data/services';

interface TurnkeySolutionsPageProps {
  onNavigate: (page: PageId, categoryId?: string) => void;
}

export const TurnkeySolutionsPage: React.FC<TurnkeySolutionsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Hero: Workflow-based Design */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE]">
              <span className="w-2.5 h-2.5 bg-[#C9F36A] rounded-full"></span>
              <span>END-TO-END COMMERCIAL SUPPORT · MISSISSAUGA</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.08] text-balance">
              MORE THAN MANUFACTURING. SUPPORT THAT CONNECTS THE DOTS.
            </h1>

            <p className="text-xl text-[#334155] leading-relaxed">
              “Canbrands offers support beyond commercial baking, depending on the project's requirements.”
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#2457E7] hover:bg-[#1b45bd] transition-colors rounded-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Explore A Turnkey Solution</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Workflow Section */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              01 · WORKFLOW DIAGRAM
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              THE CONNECTED OPERATIONAL CHAIN
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              INGREDIENTS → PRODUCT → QUALITY → IDENTIFICATION → ORDERS → SHIPPING.
            </p>
          </div>

          <TurnkeyWorkflow onServiceSelect={() => onNavigate('contact')} />
        </div>
      </section>

      {/* Vertical Cobalt-Blue Process Line Design with Services Breakdown */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              02 · FULL SUITE BREAKDOWN
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              SERVICES ACROSS THE PRODUCT LIFECYCLE
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Every specialty brand has different operational strengths. Choose the exact level of support your business needs.
            </p>
          </div>

          {/* Vertical Process Timeline with Cobalt Blue Line */}
          <div className="relative border-l-4 border-[#2457E7] ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
            
            {/* 1. Ingredient Sourcing */}
            <div className="relative group">
              <div className="absolute -left-[35px] sm:-left-[51px] top-1 w-6 h-6 rounded-full bg-[#2457E7] border-4 border-white text-white flex items-center justify-center text-[10px] font-mono font-bold">
                1
              </div>
              <div className="bg-[#F8FAFC] border-2 border-[#14223B] p-6 sm:p-8">
                <div className="font-mono text-xs font-bold text-[#2457E7] uppercase mb-1">
                  SUPPLY CHAIN INITIATIVE
                </div>
                <h3 className="font-display font-bold text-2xl text-[#14223B] mb-2">
                  Ingredient Sourcing
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  Support with sourcing certified specialty ingredients. We maintain audited relationships with premier producers of tapioca, potato, rice, and ancient grain starches, ensuring certificates of analysis (COAs) and zero-gluten verification at bulk tier pricing.
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">Volume starch buying</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">Allergen-free supplier audits</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">Lot-level COA tracking</span>
                </div>
              </div>
            </div>

            {/* 2. Quality Management */}
            <div className="relative group">
              <div className="absolute -left-[35px] sm:-left-[51px] top-1 w-6 h-6 rounded-full bg-[#2457E7] border-4 border-white text-white flex items-center justify-center text-[10px] font-mono font-bold">
                2
              </div>
              <div className="bg-[#F8FAFC] border-2 border-[#14223B] p-6 sm:p-8">
                <div className="font-mono text-xs font-bold text-[#2457E7] uppercase mb-1">
                  FOOD SAFETY SYSTEM
                </div>
                <h3 className="font-display font-bold text-2xl text-[#14223B] mb-2">
                  Quality Management
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  Help coordinate relevant quality requirements. Operating under GFSI-benchmarked BRCGS criteria with continuous Hazard Analysis Critical Control Point (HACCP) logs, inline foreign body detection, and internal ELISA testing for complete peace of mind.
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">BRCGS Food Safety Audit Scheme</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">ELISA gluten testing below 10ppm</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">Complete batch traceability</span>
                </div>
              </div>
            </div>

            {/* 3. Regulatory Compliance Assistance */}
            <div className="relative group">
              <div className="absolute -left-[35px] sm:-left-[51px] top-1 w-6 h-6 rounded-full bg-[#2457E7] border-4 border-white text-white flex items-center justify-center text-[10px] font-mono font-bold">
                3
              </div>
              <div className="bg-[#F8FAFC] border-2 border-[#14223B] p-6 sm:p-8">
                <div className="font-mono text-xs font-bold text-[#2457E7] uppercase mb-1">
                  REGULATORY COMPLIANCE
                </div>
                <h3 className="font-display font-bold text-2xl text-[#14223B] mb-2">
                  Regulatory Compliance Assistance
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  Support with applicable compliance-related requirements for both Canadian (Health Canada / CFIA SFCR) and US (FDA FSMA) jurisdictions. Guidance on ingredient deck declarations, allergen advisory statements, and mandatory nutrient formatting.
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">CFIA Bilingual English/French review</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">FDA Nutrition Facts formatting</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">FSVP & PCQI documentation</span>
                </div>
              </div>
            </div>

            {/* 4. GS1 and Barcoding */}
            <div className="relative group">
              <div className="absolute -left-[35px] sm:-left-[51px] top-1 w-6 h-6 rounded-full bg-[#2457E7] border-4 border-white text-white flex items-center justify-center text-[10px] font-mono font-bold">
                4
              </div>
              <div className="bg-[#F8FAFC] border-2 border-[#14223B] p-6 sm:p-8">
                <div className="font-mono text-xs font-bold text-[#2457E7] uppercase mb-1">
                  RETAIL IDENTIFICATION
                </div>
                <h3 className="font-display font-bold text-2xl text-[#14223B] mb-2">
                  GS1 and Barcoding
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  Assistance with relevant product identification and barcode requirements. Proper setup of retail GTIN-12 / UPC codes, outer master carton ITF-14 codes, and pallet GS1-128 logistic labels so retail distribution centers scan seamlessly without fines.
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">Retail UPC / EAN assignment</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">Master carton ITF-14 coding</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">SSCC pallet labeling</span>
                </div>
              </div>
            </div>

            {/* 5. Order Processing */}
            <div className="relative group">
              <div className="absolute -left-[35px] sm:-left-[51px] top-1 w-6 h-6 rounded-full bg-[#2457E7] border-4 border-white text-white flex items-center justify-center text-[10px] font-mono font-bold">
                5
              </div>
              <div className="bg-[#F8FAFC] border-2 border-[#14223B] p-6 sm:p-8">
                <div className="font-mono text-xs font-bold text-[#2457E7] uppercase mb-1">
                  CUSTOMER OPERATIONS
                </div>
                <h3 className="font-display font-bold text-2xl text-[#14223B] mb-2">
                  Order Processing
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  Support with order coordination. Direct communication between your inventory planning team, distributor electronic data interchange (EDI) systems, and our Mississauga production schedule to ensure clear batch release windows and lead times.
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">PO receipt & confirmation</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">Production scheduling alignment</span>
                  <span className="bg-white border border-[#CBD5E1] px-2.5 py-1 text-[#14223B]">Lot release documentation</span>
                </div>
              </div>
            </div>

            {/* 6. Shipping Logistics & Import/Export */}
            <div className="relative group">
              <div className="absolute -left-[35px] sm:-left-[51px] top-1 w-6 h-6 rounded-full bg-[#C9F36A] border-4 border-[#14223B] text-[#14223B] flex items-center justify-center text-[10px] font-mono font-bold">
                6
              </div>
              <div className="bg-[#14223B] text-white border-2 border-[#14223B] p-6 sm:p-8">
                <div className="font-mono text-xs font-bold text-[#C9F36A] uppercase mb-1">
                  DISTRIBUTION & EXPORT
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-2">
                  Shipping Logistics & Import/Export Support
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  Support with product shipping arrangements and applicable customs-clearance processes. Located at the transportation crossroads of Mississauga with immediate access to 400-series highways, rail corridors, and US border crossings for seamless ambient or frozen freight.
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-white/10 border border-white/20 px-2.5 py-1 text-white">Ambient & frozen reefer shipping</span>
                  <span className="bg-white/10 border border-white/20 px-2.5 py-1 text-white">US Customs clearance & FDA prior notice</span>
                  <span className="bg-white/10 border border-white/20 px-2.5 py-1 text-white">LTL & FTL freight coordination</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom Conversion Section */}
      <section className="py-20 bg-[#2457E7] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            CONNECT THE DOTS FOR YOUR BRAND.
          </h2>
          <p className="text-base text-white/90 max-w-xl mx-auto">
            Discuss a turnkey manufacturing and operational solution tailored to your current stage of growth.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#14223B] bg-[#C9F36A] hover:bg-white transition-colors rounded-sm shadow-xl inline-flex items-center gap-2 cursor-pointer font-display"
            >
              <span>Explore A Turnkey Solution</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
