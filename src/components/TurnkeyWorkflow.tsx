import React, { useState } from 'react';
import { TURNKEY_SERVICES, TurnkeyService } from '../data/services';
import { CheckCircle2, ArrowRight, Layers, Sparkles, ShieldCheck, QrCode, ClipboardCheck, Truck } from 'lucide-react';

interface TurnkeyWorkflowProps {
  onServiceSelect?: (serviceTitle: string) => void;
}

export const TurnkeyWorkflow: React.FC<TurnkeyWorkflowProps> = ({ onServiceSelect }) => {
  const [selectedId, setSelectedId] = useState<string>('sourcing');
  const activeService = TURNKEY_SERVICES.find(s => s.id === selectedId) || TURNKEY_SERVICES[0];

  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'sourcing':
        return <Layers className="w-5 h-5" />;
      case 'product-mfg':
        return <Sparkles className="w-5 h-5" />;
      case 'quality':
        return <ShieldCheck className="w-5 h-5" />;
      case 'identification':
        return <QrCode className="w-5 h-5" />;
      case 'orders':
        return <ClipboardCheck className="w-5 h-5" />;
      case 'shipping':
        return <Truck className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-white border-2 border-[#14223B] shadow-xl overflow-hidden">
      {/* Top Banner */}
      <div className="bg-[#14223B] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2457E7]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-[#C9F36A]"></span>
          <span className="font-mono text-xs uppercase tracking-wider text-[#C9F36A]">
            INTEGRATED TURNKEY ARCHITECTURE
          </span>
        </div>
        <div className="font-mono text-xs text-slate-300">
          END-TO-END COMMERCIAL SUPPORT · 6 STAGES
        </div>
      </div>

      {/* Horizontal Connected Workflow Sequence */}
      <div className="bg-[#EDF3FF] p-4 sm:p-6 border-b border-[#BFDBFE]">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 relative">
          {TURNKEY_SERVICES.map((srv, idx) => {
            const isSelected = srv.id === selectedId;
            return (
              <button
                key={srv.id}
                onClick={() => {
                  setSelectedId(srv.id);
                  if (onServiceSelect) onServiceSelect(srv.title);
                }}
                className={`p-3 text-left transition-all border relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#2457E7] text-white border-[#2457E7] shadow-md -translate-y-0.5'
                    : 'bg-white text-[#14223B] border-[#CBD5E1] hover:border-[#2457E7]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`font-mono text-[10px] font-bold ${isSelected ? 'text-[#C9F36A]' : 'text-[#64748B]'}`}>
                    {srv.stepNumber}
                  </span>
                  <span className={isSelected ? 'text-[#C9F36A]' : 'text-[#2457E7]'}>
                    {getServiceIcon(srv.id)}
                  </span>
                </div>
                <div className="font-display font-bold text-xs sm:text-sm leading-snug">
                  {srv.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Stage Deep Dive */}
      <div className="p-6 sm:p-8 bg-white grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#2457E7]">
            <span className="bg-[#EDF3FF] px-2.5 py-1">PHASE {activeService.stepNumber}</span>
            <span>·</span>
            <span>{activeService.title}</span>
          </div>

          <h3 className="font-display font-black text-2xl text-[#14223B]">
            {activeService.shortDesc}
          </h3>

          <p className="text-sm text-[#334155] leading-relaxed">
            {activeService.fullDesc}
          </p>

          <div className="space-y-2 pt-2">
            <span className="font-mono text-xs font-bold uppercase text-[#64748B]">
              Core Capabilities in this Stage:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeService.keyBenefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#14223B]">
                  <CheckCircle2 className="w-4 h-4 text-[#2457E7] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Blueprint callout box */}
        <div className="md:col-span-4 bg-[#F8FAFC] border-2 border-dashed border-[#2457E7]/40 p-6 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#2457E7] rounded-full"></span>
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase">
              Turnkey Integration
            </span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">
            Whether you need simple co-packing or an end-to-end operational pipeline from raw ingredient sourcing to cross-border freight coordination, Canbrands adapts to your brand's growth phase.
          </p>
          <div className="pt-2">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                if (onServiceSelect) onServiceSelect(activeService.title);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2457E7] hover:text-[#1b45bd]"
            >
              <span>Discuss {activeService.title}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
