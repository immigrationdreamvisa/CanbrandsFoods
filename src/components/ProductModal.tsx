import React from 'react';
import { ProductCategory, PageId } from '../types';
import { X, Check, ArrowRight, Shield } from 'lucide-react';
import { ProductIllustration } from './ProductIllustration';

interface ProductModalProps {
  product: ProductCategory | null;
  onClose: () => void;
  onInquire: (categoryName: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onInquire
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#14223B]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative bg-white w-full max-w-3xl rounded-none border-2 border-[#14223B] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-[#14223B] text-white px-6 py-4 flex items-center justify-between border-b border-[#2457E7]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#C9F36A]"></span>
            <span className="font-mono text-xs uppercase tracking-wider text-[#C9F36A]">
              PRODUCT SPECIFICATION SHEET
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Top Title & Illustration Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <div className="inline-block px-2.5 py-1 bg-[#EDF3FF] text-[#2457E7] text-xs font-mono font-bold uppercase mb-2">
                DEDICATED GLUTEN-FREE
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-[#14223B] leading-tight">
                {product.name}
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                {product.tagline}
              </p>
              <p className="mt-3 text-sm text-[#14223B] leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex items-center justify-center">
              <ProductIllustration type={product.iconType} className="w-full h-48" accent={product.colorAccent} />
            </div>
          </div>

          {/* Capabilities List */}
          <div className="border-t border-[#E2E8F0] pt-6">
            <h4 className="text-xs font-mono font-bold tracking-wider text-[#2457E7] uppercase mb-3">
              Commercial Capabilities & Formats
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.capabilities.map((cap, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-[#334155]">
                  <Check className="w-4 h-4 text-[#2457E7] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Packaging Formats & Specialty Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#E2E8F0] pt-6">
            <div>
              <h5 className="text-[11px] font-mono font-bold uppercase text-[#64748B] mb-2">
                Available Packaging Formats
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {product.formats.map((fmt, i) => (
                  <span key={i} className="text-xs bg-[#F1F5F9] text-[#14223B] px-2.5 py-1 border border-[#E2E8F0]">
                    {fmt}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-[11px] font-mono font-bold uppercase text-[#64748B] mb-2">
                Specialty Compatibility
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {product.specialtyAttributes.map((attr, i) => (
                  <span key={i} className="text-xs bg-[#EDF3FF] text-[#2457E7] px-2.5 py-1 font-medium border border-[#BFDBFE]">
                    {attr}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="border-t-2 border-[#14223B] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#64748B]">
              Custom recipe formulations and pilot scale runs available.
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#64748B] hover:text-[#14223B] transition-colors border border-[#CBD5E1]"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onInquire(product.name);
                  onClose();
                }}
                className="flex-1 sm:flex-initial px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#2457E7] hover:bg-[#1b45bd] transition-colors flex items-center justify-center gap-2"
              >
                <span>Inquire About This Category</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
