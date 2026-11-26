import React from 'react';
import { PageId } from '../types';
import { ArrowUpRight, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId, categoryId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageId, categoryId?: string) => {
    onNavigate(page, categoryId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#14223B] text-white border-t-4 border-[#2457E7]">
      {/* Top Banner / Core Mandate strip */}
      <div className="bg-[#0D1626] border-b border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#C9F36A] rounded-full animate-pulse"></span>
            <span className="font-mono text-[#C9F36A] font-bold tracking-wider uppercase">
              DEDICATED 100% GLUTEN-FREE FACILITY · 35,000 SQ. FT.
            </span>
          </div>
          <div className="flex items-center gap-6 text-slate-300">
            <span>BRCGS / GFSI Certified</span>
            <span>·</span>
            <span>CFIA Safe Food Licensed</span>
            <span>·</span>
            <span>FDA Registered</span>
            <span>·</span>
            <span>COR Kosher Supervised</span>
          </div>
        </div>
      </div>

      {/* Main Footer Directory Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Column 1: Brand & Mississauga Head Office */}
          <div className="lg:col-span-2 space-y-5">
            <button
              onClick={() => handleNav('home')}
              className="inline-block text-left group focus-visible:outline-2 focus-visible:outline-[#C9F36A] cursor-pointer"
            >
              <div className="bg-white px-3.5 py-2 rounded-sm inline-flex items-center shadow-sm transition-transform duration-200 group-hover:scale-105">
                <img
                  src="/logo-black.webp"
                  alt="Canbrands Specialty Foods Inc."
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </div>
            </button>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Dedicated gluten-free contract manufacturing, commercial bakery innovation, and turnkey solutions. Helping specialty food brands scale from initial concept to commercial retail distribution.
            </p>

            <div className="space-y-3 pt-2 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9F36A] shrink-0 mt-0.5" />
                <span>3500 Laird Road, Unit 4, Mississauga, Ontario, Canada, L5L 5Z7</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9F36A] shrink-0" />
                <a href="tel:9058296003" className="hover:text-white transition-colors">(905) 829-6003</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C9F36A] shrink-0" />
                <div className="space-x-3">
                  <a href="mailto:orders@canbrands.ca" className="hover:text-white transition-colors">orders@canbrands.ca</a>
                  <span>·</span>
                  <a href="mailto:helpdesk@canbrands.ca" className="hover:text-white transition-colors">helpdesk@canbrands.ca</a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation & Company */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-[#C9F36A] uppercase font-mono">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-white transition-colors">
                  About Canbrands
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contract-manufacturing')} className="hover:text-white transition-colors">
                  Contract Manufacturing
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('product-development')} className="hover:text-white transition-colors">
                  Product Development Lab
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('turnkey-solutions')} className="hover:text-white transition-colors">
                  Turnkey Solutions
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('quality')} className="hover:text-white transition-colors">
                  Quality & Certifications
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('careers')} className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span>Careers & Verification</span>
                  <span className="px-1.5 py-0.2 bg-[#2457E7] text-[10px] text-white font-bold rounded">Hiring</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors">
                  Contact Mississauga Plant
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Capabilities */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-[#C9F36A] uppercase font-mono">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button onClick={() => handleNav('capabilities', 'bread-buns')} className="hover:text-white transition-colors">
                  Bread & Buns
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('capabilities', 'tortillas-wraps')} className="hover:text-white transition-colors">
                  Tortillas & Wraps
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('capabilities', 'pie-crusts')} className="hover:text-white transition-colors">
                  Pie Crusts & Pastry Shells
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('capabilities', 'pizza-crusts')} className="hover:text-white transition-colors">
                  Pizza Crusts & Flatbread
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('capabilities', 'croutons-breadcrumbs')} className="hover:text-white transition-colors">
                  Croutons & Breadcrumbs
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('capabilities', 'dry-blends')} className="hover:text-white transition-colors">
                  Dry Blends & Mixes
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('capabilities', 'sweet-treats')} className="hover:text-white transition-colors">
                  Sweet Treats & Bakery
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Specialty Focus & Diets */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest text-[#C9F36A] uppercase font-mono">
              Specialty Diets
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button onClick={() => handleNav('specialty-diets')} className="hover:text-white transition-colors">
                  Gluten-Free (Dedicated)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('specialty-diets')} className="hover:text-white transition-colors">
                  Allergen-Segregated
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('specialty-diets')} className="hover:text-white transition-colors">
                  Vegan & Plant-Based
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('specialty-diets')} className="hover:text-white transition-colors">
                  Non-GMO & Organic
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('specialty-diets')} className="hover:text-white transition-colors">
                  Keto & Low Carb
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('specialty-diets')} className="hover:text-white transition-colors">
                  Paleo Formulation
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('specialty-diets')} className="hover:text-white transition-colors">
                  Kosher (Pareve/Dairy)
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom divider and legal */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Canbrands Specialty Foods Inc. All rights reserved. Registered in Ontario, Canada.
          </div>
          <div className="flex items-center gap-6">
            <span>Mississauga, Ontario, Canada</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
