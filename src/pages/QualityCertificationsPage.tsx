import React from 'react';
import { PageId } from '../types';
import { QUALITY_CERTIFICATIONS } from '../data/certifications';
import { ShieldCheck, CheckCircle2, Award, FileText, Check, AlertTriangle, ArrowRight } from 'lucide-react';
import { ProductIllustration } from '../components/ProductIllustration';

interface QualityCertificationsPageProps {
  onNavigate: (page: PageId) => void;
}

export const QualityCertificationsPage: React.FC<QualityCertificationsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white">
      {/* Hero: Minimal White-and-Blue Precision */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE]">
              <span className="w-2.5 h-2.5 bg-[#C9F36A] rounded-full"></span>
              <span>FOOD SAFETY GOVERNANCE · GFSI BENCHMARKED</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.08] text-balance">
              CONFIDENCE STARTS WITH THE PROCESS.
            </h1>

            <p className="text-xl text-[#334155] leading-relaxed">
              In specialty baking, food safety and allergen integrity are non-negotiable. Canbrands operates a strictly dedicated 100% gluten-free facility backed by recognized GFSI third-party audits, CFIA federal licensing, and documented lot-level batch verification.
            </p>
          </div>
        </div>
      </section>

      {/* The Dedicated Advantage Callout */}
      <section className="py-16 bg-[#EDF3FF] border-b border-[#BFDBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 border-2 border-[#14223B]">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
                FACILITY MANDATE
              </span>
              <h3 className="font-display font-bold text-xl text-[#14223B] mb-2">
                Dedicated Zero-Gluten
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Wheat, barley, rye, and triticale never enter our Mississauga building. Zero risk of airborne flour cross-contamination.
              </p>
            </div>

            <div className="bg-white p-6 border-2 border-[#14223B]">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
                ANALYTICAL RIGOR
              </span>
              <h3 className="font-display font-bold text-xl text-[#14223B] mb-2">
                ELISA Testing &lt;10 PPM
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Raw materials and finished goods are verified below 10 parts per million—surpassing standard Health Canada & FDA 20 ppm thresholds.
              </p>
            </div>

            <div className="bg-white p-6 border-2 border-[#14223B]">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
                TRACEABILITY SPEED
              </span>
              <h3 className="font-display font-bold text-xl text-[#14223B] mb-2">
                Two-Hour Trace
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Bi-directional traceability from raw starch lot through continuous baking, packaging, and shipping container within 2 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Certifications Directory */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
              01 · VERIFIED CERTIFICATIONS & STANDARDS
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
              THIRD-PARTY ACCREDITATION
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Verified food safety, dietary, and cross-border regulatory benchmarks active at Canbrands Specialty Foods Inc.
            </p>
          </div>

          <div className="space-y-8">
            {QUALITY_CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.id}
                className="bg-[#F8FAFC] border-2 border-[#14223B] p-6 sm:p-8 relative"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#CBD5E1] mb-6">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                      STANDARDS CODE 0{idx + 1} · {cert.category}
                    </span>
                    <h3 className="font-display font-black text-2xl text-[#14223B] mt-1">
                      {cert.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block px-3 py-1 bg-[#2457E7] text-white font-mono text-xs font-bold uppercase">
                      {cert.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-sm text-[#334155] leading-relaxed">
                      {cert.description}
                    </p>
                    <div className="text-xs text-[#64748B]">
                      <strong>Auditing & Issuing Authority:</strong> {cert.issuer}
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-white border border-[#CBD5E1] p-4 text-xs space-y-2">
                    <span className="font-mono font-bold uppercase text-[#2457E7] block mb-1">
                      Verification Protocols
                    </span>
                    {cert.protocolHighlights.map((highlight, i) => (
                      <div key={i} className="flex items-start gap-2 text-[#14223B]">
                        <Check className="w-3.5 h-3.5 text-[#2457E7] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Segregated Product Lines & Flexible Production Setup */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block">
                02 · FACILITY ARCHITECTURE
              </span>

              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
                Segregated Product Lines & Hygiene Zones
              </h2>

              <p className="text-base text-[#334155] leading-relaxed">
                Operating a 35,000 sq. ft. commercial plant requires strict physical zoning. Our facility isolates dry-ingredient scaling, high-speed dough mixing, thermal baking kill-steps, and positive-pressure cleanroom packaging.
              </p>

              <div className="space-y-3 pt-2 text-xs text-[#334155]">
                <div className="p-3 bg-white border border-[#CBD5E1] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#14223B]">Dedicated Dry Blend Cleanroom:</strong> Segregated room equipped with dedicated dust extraction to prevent airborne particulate migration during starch and gum blending.
                  </div>
                </div>

                <div className="p-3 bg-white border border-[#CBD5E1] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#14223B]">In-Line Foreign Body Inspection:</strong> Every unit passes through calibrated dual-frequency metal detectors and inspection gates prior to master boxing.
                  </div>
                </div>

                <div className="p-3 bg-white border border-[#CBD5E1] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#14223B]">Validated Sanitation Cycles:</strong> Pre-operational microbiological ATP swabs and allergen lateral flow testing prior to every production shift release.
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border-2 border-[#14223B] p-6 shadow-md">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#2457E7] uppercase">
                  MISSISSAUGA FACILITY // QUALITY SCHEMATIC
                </span>
                <span className="font-mono text-[10px] text-[#64748B]">BRCGS AUDIT READY</span>
              </div>
              <ProductIllustration type="facility" className="w-full h-64" />
            </div>

          </div>
        </div>
      </section>

      {/* Closing Call to Action: Quality Question */}
      <section className="py-20 bg-[#2457E7] text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-block px-3 py-1 bg-white/10 text-[#C9F36A] font-mono text-xs font-bold uppercase">
            TECHNICAL AUDIT & QA INQUIRIES
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            HAVE A QUALITY-RELATED QUESTION?
          </h2>

          <p className="text-base sm:text-lg text-white/90 leading-relaxed">
            Our Quality Assurance and Regulatory Compliance team is available to provide allergen statements, audit reports, supplier questionnaires, or COA verification.
          </p>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#14223B] bg-[#C9F36A] hover:bg-white transition-colors rounded-sm shadow-xl inline-flex items-center gap-2 cursor-pointer font-display"
            >
              <span>Contact Quality Assurance</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
