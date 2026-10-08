import React, { useState } from 'react';
import { PageId } from '../types';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, ExternalLink, ShieldCheck } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  preselectedCategory?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, preselectedCategory }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    productCategory: preselectedCategory || 'Bread & Buns',
    projectStage: 'Ready to manufacture',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState('');

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.firstName.trim()) errs.firstName = 'First name is required';
    if (!formData.lastName.trim()) errs.lastName = 'Last name is required';
    if (!formData.company.trim()) errs.company = 'Company name is required';
    if (!formData.email.trim()) {
      errs.email = 'Business email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please provide details about your product';
    } else if (formData.message.trim().length < 15) {
      errs.message = 'Please provide a brief description (at least 15 characters)';
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    // Simulate reliable dispatch
    setTimeout(() => {
      setSubmitting(false);
      setReferenceId(`CB-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE]">
              <span className="w-2.5 h-2.5 bg-[#C9F36A] rounded-full"></span>
              <span>CANBRANDS SPECIALTY FOODS INC. · MISSISSAUGA, ON</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.08] text-balance">
              LET'S TALK ABOUT WHAT YOU'RE MAKING.
            </h1>

            <p className="text-xl text-[#334155] leading-relaxed">
              “Tell us about your product, your production needs, or your next stage of growth.”
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid: Form on Left, Contact Information & Map on Right */}
      <section className="py-20 bg-[#F4F5F7] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Form Column */}
            <div className="lg:col-span-7 bg-white border-2 border-[#14223B] p-8 sm:p-10 shadow-xl">
              <div className="mb-8 border-b border-[#E2E8F0] pb-6">
                <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
                  PROJECT SPECIFICATION INQUIRY
                </span>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-[#14223B]">
                  Direct Factory Submission
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] mt-2">
                  All inquiries are handled under strict confidentiality. We review recipes, pilot trial scopes, and commercial co-packing volume forecasts.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 bg-[#EDF3FF] border-2 border-[#2457E7] space-y-4 text-center animate-in fade-in duration-300">
                  <CheckCircle2 className="w-12 h-12 text-[#2457E7] mx-auto" />
                  <h3 className="font-display font-black text-2xl text-[#14223B]">
                    Inquiry Successfully Logged
                  </h3>
                  <p className="text-sm text-[#334155] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.firstName} {formData.lastName}</strong> from <strong>{formData.company}</strong>. Our commercial team in Mississauga has received your inquiry regarding <strong>{formData.productCategory}</strong>.
                  </p>
                  
                  <div className="inline-block p-3 bg-white border border-[#CBD5E1] text-xs font-mono text-[#14223B]">
                    <span>Reference Tracking ID: </span>
                    <strong className="text-[#2457E7]">{referenceId}</strong>
                  </div>

                  <p className="text-xs text-[#64748B]">
                    A representative will contact you at <strong>{formData.email}</strong> within 1 business day.
                  </p>

                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          firstName: '',
                          lastName: '',
                          company: '',
                          email: '',
                          phone: '',
                          productCategory: 'Bread & Buns',
                          projectStage: 'Ready to manufacture',
                          message: ''
                        });
                      }}
                      className="px-6 py-2.5 bg-[#2457E7] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1b45bd] transition-colors rounded-sm cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                  {/* First & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        placeholder="Sarah"
                        className={`w-full p-3 bg-white border text-[#14223B] focus:outline-none ${
                          errors.firstName ? 'border-red-500 bg-red-50/20' : 'border-[#CBD5E1] focus:border-[#2457E7]'
                        }`}
                      />
                      {errors.firstName && (
                        <p className="text-red-600 mt-1 text-[11px]">{errors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        placeholder="Miller"
                        className={`w-full p-3 bg-white border text-[#14223B] focus:outline-none ${
                          errors.lastName ? 'border-red-500 bg-red-50/20' : 'border-[#CBD5E1] focus:border-[#2457E7]'
                        }`}
                      />
                      {errors.lastName && (
                        <p className="text-red-600 mt-1 text-[11px]">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* Company & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                        Company / Brand Name *
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Artisan Bakery Brands"
                        className={`w-full p-3 bg-white border text-[#14223B] focus:outline-none ${
                          errors.company ? 'border-red-500 bg-red-50/20' : 'border-[#CBD5E1] focus:border-[#2457E7]'
                        }`}
                      />
                      {errors.company && (
                        <p className="text-red-600 mt-1 text-[11px]">{errors.company}</p>
                      )}
                    </div>

                    <div>
                      <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@artisanbakery.com"
                        className={`w-full p-3 bg-white border text-[#14223B] focus:outline-none ${
                          errors.email ? 'border-red-500 bg-red-50/20' : 'border-[#CBD5E1] focus:border-[#2457E7]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-red-600 mt-1 text-[11px]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Phone (Optional) */}
                  <div>
                    <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(905) 555-0123"
                      className="w-full p-3 bg-white border border-[#CBD5E1] text-[#14223B] focus:border-[#2457E7] focus:outline-none"
                    />
                  </div>

                  {/* Category & Project Stage */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                        Product Category
                      </label>
                      <select
                        value={formData.productCategory}
                        onChange={(e) => setFormData({ ...formData, productCategory: e.target.value })}
                        className="w-full p-3 bg-white border border-[#CBD5E1] text-[#14223B] focus:border-[#2457E7] focus:outline-none"
                      >
                        <option value="Bread & Buns">Bread & Buns</option>
                        <option value="Tortillas & Wraps">Tortillas & Wraps</option>
                        <option value="Pie Crusts">Pie Crusts</option>
                        <option value="Dry Blends">Dry Blends</option>
                        <option value="Pizza Crusts & Flatbread">Pizza Crusts & Flatbread</option>
                        <option value="Sweet Treats">Sweet Treats</option>
                        <option value="Other gluten-free product">Other gluten-free product</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                        Estimated Project Stage
                      </label>
                      <select
                        value={formData.projectStage}
                        onChange={(e) => setFormData({ ...formData, projectStage: e.target.value })}
                        className="w-full p-3 bg-white border border-[#CBD5E1] text-[#14223B] focus:border-[#2457E7] focus:outline-none"
                      >
                        <option value="New product idea">New product idea</option>
                        <option value="Existing recipe">Existing recipe</option>
                        <option value="Ready to manufacture">Ready to manufacture</option>
                        <option value="Scaling existing production">Scaling existing production</option>
                        <option value="Exploring options">Exploring options</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-mono font-bold text-[#14223B] uppercase mb-1">
                      Tell Us About Your Product *
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details on your target dietary requirements (e.g. vegan, kosher, non-gmo), packaging expectations, and estimated monthly batch size..."
                      className={`w-full p-3 bg-white border text-[#14223B] focus:outline-none ${
                        errors.message ? 'border-red-500 bg-red-50/20' : 'border-[#CBD5E1] focus:border-[#2457E7]'
                      }`}
                    ></textarea>
                    {errors.message && (
                      <p className="text-red-600 mt-1 text-[11px]">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 bg-[#2457E7] hover:bg-[#1b45bd] text-white font-bold uppercase tracking-wider text-xs transition-colors rounded-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {submitting ? (
                        <span>Processing Inquiry...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send My Inquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Contact Information & Verified Address Column */}
            <div className="lg:col-span-5 space-y-6">
              {/* Plant Card */}
              <div className="bg-[#14223B] text-white p-8 border-2 border-[#14223B] shadow-lg space-y-6">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#C9F36A]"></span>
                  <span className="font-mono text-xs text-[#C9F36A] uppercase tracking-wider">
                    HEAD OFFICE & MANUFACTURING PLANT
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-black text-2xl text-white">
                    Canbrands Specialty Foods Inc.
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Dedicated Gluten-Free Facility · Greater Toronto Area
                  </p>
                </div>

                <div className="space-y-4 text-xs text-slate-200 border-t border-white/20 pt-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C9F36A] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white">Physical Address:</strong>
                      <span>3500 Laird Road, Unit 4</span><br />
                      <span>Mississauga, Ontario, Canada, L5L 5Z7</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#C9F36A] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white">Telephone:</strong>
                      <a href="tel:9058296003" className="hover:text-white transition-colors underline font-mono">
                        (905) 829-6003
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#C9F36A] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white">Verified Contact Inboxes:</strong>
                      <div className="space-y-1 mt-1">
                        <div>Orders: <a href="mailto:orders@canbrands.ca" className="text-[#C9F36A] hover:underline font-mono">orders@canbrands.ca</a></div>
                        <div>General Inquiries: <a href="mailto:helpdesk@canbrands.ca" className="text-[#C9F36A] hover:underline font-mono">helpdesk@canbrands.ca</a></div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#C9F36A] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-white">Plant Receiving Hours:</strong>
                      <span>Monday – Friday: 7:30 AM – 4:30 PM EST</span>
                    </div>
                  </div>
                </div>

                {/* Verified Google Maps External Link */}
                <div className="pt-2 border-t border-white/20">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=3500+Laird+Road+Unit+4+Mississauga+Ontario+L5L+5Z7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold uppercase transition-colors border border-white/20"
                  >
                    <span>View Location On Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#C9F36A]" />
                  </a>
                </div>
              </div>

              {/* Transportation Advantage Callout */}
              <div className="bg-white border-2 border-[#14223B] p-6 space-y-3">
                <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block">
                  STRATEGIC LOGISTICS LOCATION
                </span>
                <h4 className="font-display font-bold text-lg text-[#14223B]">
                  Mississauga Transportation Hub
                </h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Located minutes from Highway 403, 401, and 407 express corridors, Toronto Pearson International Airport, and major rail intermodals. Direct cross-border trucking routes to Buffalo, Detroit, and Eastern US distribution centers.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
