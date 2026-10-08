import React, { useState } from 'react';
import { PageId } from '../types';
import { SPECIALTY_DIETS } from '../data/specialties';
import { ArrowRight, CheckCircle2, AlertCircle, Send } from 'lucide-react';

interface SpecialtyDietsPageProps {
  onNavigate: (page: PageId, categoryId?: string) => void;
}

export const SpecialtyDietsPage: React.FC<SpecialtyDietsPageProps> = ({ onNavigate }) => {
  const [selectedDietId, setSelectedDietId] = useState<string>(SPECIALTY_DIETS[0].id);
  const [inquiryText, setInquiryText] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inquiryText.trim()) {
      setInquirySent(true);
    }
  };

  return (
    <div className="bg-white">
      {/* Hero: Typography-Led */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE]">
              <span className="w-2.5 h-2.5 bg-[#C9F36A] rounded-full"></span>
              <span>SPECIALTY DIETARY REQUIREMENTS & FORMULATION CRITERIA</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.08] text-balance">
              SPECIALTY FOOD ISN'T ONE-SIZE-FITS-ALL.
            </h1>

            <p className="text-xl text-[#334155] leading-relaxed">
              Modern consumers have complex, non-negotiable dietary requirements. Canbrands specializes in formulating and manufacturing products that meet specific specialty designations while delivering exceptional texture, rise, and taste.
            </p>
          </div>
        </div>
      </section>

      {/* Critical Verification Notice */}
      <div className="bg-[#EDF3FF] border-b border-[#BFDBFE] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-3 text-xs text-[#14223B]">
          <AlertCircle className="w-4 h-4 text-[#2457E7] shrink-0 mt-0.5" />
          <p>
            <strong>Important Regulatory Notice:</strong> The designations listed below represent specialty product and manufacturing requirements that Canbrands supports as areas of formulation focus. Not every facility line or finished SKU is certified for all categories simultaneously. Verification and third-party certifications are established per individual product specification.
          </p>
        </div>
      </div>

      {/* Specialty Diets Detailed List */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {SPECIALTY_DIETS.map((diet, idx) => (
              <div
                key={diet.id}
                className="bg-white border-2 border-[#14223B] p-6 sm:p-10 shadow-sm relative overflow-hidden"
              >
                {/* Visual accent badge */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0] mb-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#2457E7]">
                      0{idx + 1}
                    </span>
                    <h2 className="font-display font-black text-2xl sm:text-3xl text-[#14223B]">
                      {diet.name}
                    </h2>
                  </div>
                  <span className="inline-block px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE] self-start sm:self-auto">
                    {diet.badge}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <h3 className="font-display font-bold text-lg text-[#14223B]">
                      {diet.headline}
                    </h3>
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {diet.description}
                    </p>

                    <div className="p-3 bg-[#F8FAFC] border-l-4 border-[#2457E7] text-xs text-[#475569]">
                      <span className="font-bold text-[#14223B]">Technical Standards Note: </span>
                      {diet.standardsNote}
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-[#F8FAFC] border border-[#CBD5E1] p-5 space-y-4 text-xs">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-[#2457E7] uppercase block mb-1">
                        Manufacturing Focus
                      </span>
                      <p className="text-[#334155]">
                        {diet.manufacturingFocus}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E2E8F0]">
                      <span className="font-mono text-[11px] font-bold text-[#64748B] uppercase block mb-1.5">
                        Target Applications
                      </span>
                      <ul className="space-y-1 text-[#14223B]">
                        {diet.targetApplications.map((app, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#2457E7] rounded-full"></span>
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Requirement Inquiry Section */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#14223B] text-white p-8 sm:p-10 border-2 border-[#14223B] shadow-2xl">
            <div className="mb-6">
              <span className="font-mono text-xs font-bold text-[#C9F36A] uppercase tracking-wider block mb-1">
                TAILORED SPECIFICATIONS
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
                DISCUSS YOUR PRODUCT REQUIREMENTS
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2">
                Have specific dietary protocols, allergen exclusions, or certifier audit targets? Share your requirements with our technical formulation team.
              </p>
            </div>

            {inquirySent ? (
              <div className="p-6 bg-white/10 border border-[#C9F36A] text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#C9F36A] mx-auto" />
                <h3 className="font-display font-bold text-lg text-white">
                  Requirements Logged
                </h3>
                <p className="text-xs text-slate-200">
                  Thank you. Our Mississauga technical team will review your specialty parameters and connect with you.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-mono font-bold text-[#C9F36A] uppercase mb-1">
                    Select Target Specialty Focus
                  </label>
                  <select
                    value={selectedDietId}
                    onChange={(e) => setSelectedDietId(e.target.value)}
                    className="w-full p-2.5 bg-[#0D1626] border border-white/20 text-white focus:border-[#C9F36A] focus:outline-none"
                  >
                    {SPECIALTY_DIETS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.badge})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono font-bold text-[#C9F36A] uppercase mb-1">
                    Describe Your Formulation & Allergen Parameters
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={inquiryText}
                    onChange={(e) => setInquiryText(e.target.value)}
                    placeholder="Specify exclusions (e.g. peanut-free, dairy-free, vegan) or certifications required (e.g. Kosher Pareve, Non-GMO)..."
                    className="w-full p-2.5 bg-[#0D1626] border border-white/20 text-white focus:border-[#C9F36A] focus:outline-none"
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3.5 bg-[#C9F36A] text-[#14223B] font-bold uppercase tracking-wider text-xs hover:bg-white transition-colors rounded-sm flex items-center justify-center gap-2 cursor-pointer font-display"
                  >
                    <span>Send Requirements</span>
                    <Send className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-xs text-slate-300 hover:text-white underline"
                  >
                    Or fill out our full contact inquiry →
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
