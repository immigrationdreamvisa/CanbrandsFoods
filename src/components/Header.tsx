import React, { useState } from 'react';
import { PageId } from '../types';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/products';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, categoryId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [capabilitiesDropdownOpen, setCapabilitiesDropdownOpen] = useState(false);

  const handleNavClick = (page: PageId, categoryId?: string) => {
    onNavigate(page, categoryId);
    setMobileMenuOpen(false);
    setCapabilitiesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Zone 1: Brand Wordmark (Single Text Element / Authentic Logo Identity) */}
          <div className="flex items-center shrink-0 mr-4">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center text-left group focus-visible:outline-2 focus-visible:outline-[#2457E7] cursor-pointer"
            >
              <img
                src="/logo-black.webp"
                alt="Canbrands Specialty Foods Inc."
                className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </button>
          </div>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-6 text-xs xl:text-sm font-medium text-[#14223B]">
            <button
              onClick={() => handleNavClick('home')}
              className={`transition-colors py-1.5 relative whitespace-nowrap hover:text-[#2457E7] ${
                currentPage === 'home'
                  ? 'text-[#2457E7] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#2457E7]'
                  : 'text-[#334155]'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`transition-colors py-1.5 relative whitespace-nowrap hover:text-[#2457E7] ${
                currentPage === 'about'
                  ? 'text-[#2457E7] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#2457E7]'
                  : 'text-[#334155]'
              }`}
            >
              About
            </button>

            {/* Capabilities Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCapabilitiesDropdownOpen(true)}
              onMouseLeave={() => setCapabilitiesDropdownOpen(false)}
            >
              <button
                onClick={() => handleNavClick('capabilities')}
                className={`flex items-center gap-1 transition-colors py-1.5 whitespace-nowrap hover:text-[#2457E7] ${
                  currentPage === 'capabilities' || currentPage === 'contract-manufacturing' || currentPage === 'specialty-diets'
                    ? 'text-[#2457E7] font-semibold'
                    : 'text-[#334155]'
                }`}
              >
                <span>Capabilities</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${capabilitiesDropdownOpen ? 'rotate-180 text-[#2457E7]' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {capabilitiesDropdownOpen && (
                <div className="absolute top-full -left-4 w-72 bg-white rounded-lg shadow-xl border border-[#EDF3FF] p-3 mt-1 grid gap-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold tracking-wider text-[#64748B] uppercase border-b border-[#F1F5F9]">
                    Manufacturing & Products
                  </div>
                  <button
                    onClick={() => handleNavClick('contract-manufacturing')}
                    className="flex items-center justify-between w-full px-3 py-2 text-left rounded-md hover:bg-[#EDF3FF] text-xs font-semibold text-[#14223B] transition-colors"
                  >
                    <span>Contract Manufacturing</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#2457E7]" />
                  </button>
                  <button
                    onClick={() => handleNavClick('capabilities')}
                    className="flex items-center justify-between w-full px-3 py-2 text-left rounded-md hover:bg-[#EDF3FF] text-xs font-semibold text-[#14223B] transition-colors"
                  >
                    <span>Product Catalogue (7 Categories)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#2457E7]" />
                  </button>
                  <button
                    onClick={() => handleNavClick('specialty-diets')}
                    className="flex items-center justify-between w-full px-3 py-2 text-left rounded-md hover:bg-[#EDF3FF] text-xs font-semibold text-[#14223B] transition-colors"
                  >
                    <span>Industries & Specialty Diets</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#2457E7]" />
                  </button>
                  <div className="my-1 border-t border-[#F1F5F9]"></div>
                  <div className="px-3 py-1 text-[11px] font-bold text-[#64748B] uppercase">Quick Categories:</div>
                  <div className="grid grid-cols-2 gap-1 px-1">
                    {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleNavClick('capabilities', cat.id)}
                        className="px-2 py-1 text-[11px] text-left text-[#475569] hover:text-[#2457E7] hover:bg-[#F8FAFC] rounded truncate"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('product-development')}
              className={`transition-colors py-1.5 relative whitespace-nowrap hover:text-[#2457E7] ${
                currentPage === 'product-development'
                  ? 'text-[#2457E7] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#2457E7]'
                  : 'text-[#334155]'
              }`}
            >
              Product Development
            </button>

            <button
              onClick={() => handleNavClick('turnkey-solutions')}
              className={`transition-colors py-1.5 relative whitespace-nowrap hover:text-[#2457E7] ${
                currentPage === 'turnkey-solutions'
                  ? 'text-[#2457E7] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#2457E7]'
                  : 'text-[#334155]'
              }`}
            >
              Turnkey Solutions
            </button>

            <button
              onClick={() => handleNavClick('quality')}
              className={`transition-colors py-1.5 relative whitespace-nowrap hover:text-[#2457E7] ${
                currentPage === 'quality'
                  ? 'text-[#2457E7] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#2457E7]'
                  : 'text-[#334155]'
              }`}
            >
              Quality & Certifications
            </button>

            {/* Single Unified Careers & Offer Verification Nav Item */}
            <button
              onClick={() => handleNavClick('careers')}
              className={`transition-colors py-1.5 relative whitespace-nowrap hover:text-[#2457E7] ${
                currentPage === 'careers' || currentPage === 'verify-offer'
                  ? 'text-[#2457E7] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#2457E7]'
                  : 'text-[#334155]'
              }`}
            >
              Careers & Verification
            </button>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center justify-center px-4 xl:px-5 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#2457E7] hover:bg-[#1b45bd] active:scale-[0.98] transition-all rounded-sm shadow-sm whitespace-nowrap cursor-pointer"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleNavClick('contact')}
              className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white bg-[#2457E7] rounded-sm whitespace-nowrap"
            >
              Let's Talk
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#14223B] hover:text-[#2457E7] rounded-md focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          <button
            onClick={() => handleNavClick('home')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'home' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'about' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => handleNavClick('contract-manufacturing')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'contract-manufacturing' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            Contract Manufacturing
          </button>
          <button
            onClick={() => handleNavClick('capabilities')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'capabilities' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            Product Capabilities
          </button>
          <button
            onClick={() => handleNavClick('product-development')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'product-development' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            Product Development
          </button>
          <button
            onClick={() => handleNavClick('turnkey-solutions')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'turnkey-solutions' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            Turnkey Solutions
          </button>
          <button
            onClick={() => handleNavClick('specialty-diets')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'specialty-diets' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            Industries & Specialty Diets
          </button>
          <button
            onClick={() => handleNavClick('quality')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'quality' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            Quality & Certifications
          </button>
          <button
            onClick={() => handleNavClick('careers')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'careers' || currentPage === 'verify-offer' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            Careers & Verification
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className={`block w-full text-left py-2 px-3 rounded-md text-base font-medium ${
              currentPage === 'contact' ? 'bg-[#EDF3FF] text-[#2457E7] font-bold' : 'text-[#14223B]'
            }`}
          >
            Contact Us
          </button>
          <div className="pt-3">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 text-center text-xs font-bold uppercase tracking-wider text-white bg-[#2457E7] rounded-sm"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
