import React, { useState } from 'react';
import { PageId, ProductCategory } from '../types';
import { PRODUCT_CATEGORIES } from '../data/products';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Cog, SlidersHorizontal, Send } from 'lucide-react';
import { ProductIllustration } from '../components/ProductIllustration';

interface ContractManufacturingPageProps {
  onNavigate: (page: PageId, categoryId?: string) => void;
  onOpenProduct: (product: ProductCategory) => void;
}

export const ContractManufacturingPage: React.FC<ContractManufacturingPageProps> = ({
  onNavigate,
  onOpenProduct
}) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    category: 'Bread & Buns',
    message: ''
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setFormSubmitted(true);
    }
  };

  return (
    <div className="bg-white">
      {/* Hero: Asymmetric Blue and White Design */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0] bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE]">
                <span className="w-2 h-2 bg-[#2457E7] rounded-full"></span>
                <span>CONTRACT MANUFACTURING SERVICES · DEDICATED FACILITY</span>
              </div>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.08] text-balance">
                YOUR PRODUCT IS DIFFERENT. YOUR MANUFACTURING PARTNER SHOULD BE TOO.
              </h1>

              <p className="text-lg text-[#334155] leading-relaxed max-w-xl">
                Canbrands develops creative, cost-efficient production solutions for specialty food products that may not fit traditional manufacturing methods.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href="#contact-form-section"
                  className="px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#2457E7] hover:bg-[#1b45bd] transition-colors rounded-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Discuss Your Product</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => onNavigate('capabilities')}
                  className="px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#14223B] bg-[#F4F5F7] hover:bg-[#EDF3FF] border border-[#CBD5E1] transition-colors rounded-sm cursor-pointer"
                >
                  <span>View Product Catalogue</span>
                </button>
              </div>
            </div>

            {/* Asymmetric Blue Block on Right */}
            <div className="lg:col-span-5 bg-[#2457E7] text-white p-8 border-2 border-[#14223B] shadow-xl relative">
              <div className="absolute top-2 right-2 w-3 h-3 bg-[#C9F36A]"></div>
              <span className="font-mono text-[11px] text-[#C9F36A] font-bold uppercase tracking-wider block mb-2">
                PRODUCTION INTEGRITY
              </span>
              <h3 className="font-display font-black text-2xl text-white mb-4">
                The Dedicated Co-Pack Advantage
              </h3>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-6">
                Avoid shared lines and airborne wheat flour risk. At Canbrands, our equipment, mixers, ovens, cooling towers, and packaging chambers run 100% gluten-free.
              </p>
              
              <div className="space-y-3 text-xs text-white/95 border-t border-white/20 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C9F36A] shrink-0" />
                  <span>35,000 sq. ft. dedicated facility in Mississauga, ON</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C9F36A] shrink-0" />
                  <span>Segregated production lines and dry-blending rooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C9F36A] shrink-0" />
                  <span>Pilot test runs to full pallet commercial truckloads</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Visual Category Directory */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              01 · DIRECTORY
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              MANUFACTURING CAPABILITIES
            </h2>
            <p className="mt-3 text-sm text-[#475569]">
              Click any category below to inspect production specifications, formats, and commercial capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCT_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                onClick={() => onOpenProduct(cat)}
                className="bg-white border-2 border-[#14223B] p-5 flex flex-col justify-between group hover:border-[#2457E7] hover:shadow-md transition-all cursor-pointer"
              >
                <div>
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 mb-4">
                    <ProductIllustration type={cat.iconType} className="w-full h-36" accent={cat.colorAccent} />
                  </div>
                  <span className="font-mono text-[10px] text-[#2457E7] font-bold uppercase">
                    CATEGORY 0{idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#14223B] mt-1 mb-2 group-hover:text-[#2457E7] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                    {cat.tagline}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs">
                  <span className="text-[#64748B] font-mono text-[11px] truncate max-w-[170px]">
                    {cat.formats[0]}
                  </span>
                  <span className="text-[#2457E7] font-bold flex items-center gap-1">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works: Compact Process Diagram */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              02 · ONBOARDING ROADMAP
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              HOW IT WORKS
            </h2>
            <p className="mt-3 text-sm text-[#475569]">
              A general process illustration of our typical contract manufacturing engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="p-6 bg-[#F8FAFC] border-2 border-[#14223B] relative flex flex-col justify-between">
              <div>
                <span className="font-mono text-2xl font-black text-[#2457E7] block mb-2">
                  01
                </span>
                <h3 className="font-display font-bold text-lg text-[#14223B] mb-2">
                  DISCUSS YOUR PRODUCT
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Initial confidential discovery call to understand your product concept, ingredient profile, target packaging, and projected volume.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#CBD5E1] text-[11px] font-mono text-[#2457E7]">
                NDA / Discovery Call
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6 bg-[#F8FAFC] border-2 border-[#14223B] relative flex flex-col justify-between">
              <div>
                <span className="font-mono text-2xl font-black text-[#2457E7] block mb-2">
                  02
                </span>
                <h3 className="font-display font-bold text-lg text-[#14223B] mb-2">
                  ASSESS REQUIREMENTS
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Reviewing raw ingredient specifications, allergen parameters, certifications (Kosher, Non-GMO), and equipment tooling compatibility.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#CBD5E1] text-[11px] font-mono text-[#2457E7]">
                Feasibility Audit
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-6 bg-[#F8FAFC] border-2 border-[#14223B] relative flex flex-col justify-between">
              <div>
                <span className="font-mono text-2xl font-black text-[#2457E7] block mb-2">
                  03
                </span>
                <h3 className="font-display font-bold text-lg text-[#14223B] mb-2">
                  DEVELOP A PRODUCTION APPROACH
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Calibrating line tooling, pilot batch testing, bake curves, cooling times, packaging seals, and in-line quality controls.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#CBD5E1] text-[11px] font-mono text-[#2457E7]">
                Pilot Line Trial
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-6 bg-[#14223B] text-white border-2 border-[#14223B] relative flex flex-col justify-between">
              <div>
                <span className="font-mono text-2xl font-black text-[#C9F36A] block mb-2">
                  04
                </span>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  PLAN COMMERCIAL MANUFACTURING
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Scheduled commercial batch production, certificate of analysis (COA) generation, inventory warehousing, and coordinated dispatch.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20 text-[11px] font-mono text-[#C9F36A]">
                Commercial Launch
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flexible Production Narrative */}
      <section className="py-16 bg-[#EDF3FF] border-b border-[#BFDBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                PRODUCTION AGILITY
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-[#14223B]">
                Flexible Production Tailored to Specialty Needs
              </h3>
              <p className="text-sm text-[#334155] leading-relaxed">
                Whether you have an established SKU needing regional co-packing capacity in Eastern Canada or an innovative recipe requiring custom tooling and modified atmosphere packaging, our technical team works with you to explore practical manufacturing approaches.
              </p>
            </div>
            <div className="md:col-span-4 text-left md:text-right">
              <a
                href="#contact-form-section"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#2457E7] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1b45bd] transition-colors rounded-sm"
              >
                <span>Discuss Your Product</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section at Bottom */}
      <section id="contact-form-section" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC] border-2 border-[#14223B] p-8 sm:p-10 shadow-xl">
            <div className="mb-6">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                DIRECT INQUIRY // MISSISSAUGA PLANT
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#14223B] mt-1">
                DISCUSS CONTRACT MANUFACTURING
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] mt-2">
                Share your product requirements and our production engineering team will follow up promptly.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-6 bg-[#EDF3FF] border-2 border-[#2457E7] text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#2457E7] mx-auto" />
                <h3 className="font-display font-bold text-xl text-[#14223B]">
                  Inquiry Received
                </h3>
                <p className="text-xs text-[#334155]">
                  Thank you, <strong>{formData.name}</strong>. A Canbrands commercial co-packing specialist will review your request and get in touch within 1 business day.
                </p>
                <div className="pt-2 text-[11px] font-mono text-[#64748B]">
                  Reference: CB-{Math.floor(100000 + Math.random() * 900000)}
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full p-2.5 bg-white border border-[#CBD5E1] text-[#14223B] focus:border-[#2457E7] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full p-2.5 bg-white border border-[#CBD5E1] text-[#14223B] focus:border-[#2457E7] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                      Company / Brand Name
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Specialty Foods Co."
                      className="w-full p-2.5 bg-white border border-[#CBD5E1] text-[#14223B] focus:border-[#2457E7] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                      Product Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full p-2.5 bg-white border border-[#CBD5E1] text-[#14223B] focus:border-[#2457E7] focus:outline-none"
                    >
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                      <option value="Other Gluten-Free">Other Gluten-Free Product</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                    Tell Us About Your Product & Volume Needs
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details on recipe readiness, packaging format, and anticipated launch timing..."
                    className="w-full p-2.5 bg-white border border-[#CBD5E1] text-[#14223B] focus:border-[#2457E7] focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#2457E7] hover:bg-[#1b45bd] text-white font-bold uppercase tracking-wider text-xs transition-colors rounded-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Manufacturing Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
