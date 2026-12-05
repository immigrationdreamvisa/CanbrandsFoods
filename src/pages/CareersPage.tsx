import React, { useState } from 'react';
import { PageId } from '../types';
import { OfferVerification } from '../components/OfferVerification';
import { 
  Briefcase, 
  MapPin, 
  DollarSign, 
  ShieldCheck, 
  ArrowRight, 
  X, 
  Send,
  Check,
  Building2
} from 'lucide-react';

interface CareersPageProps {
  onNavigate: (page: PageId) => void;
  initialTab?: 'jobs' | 'verify';
}

interface JobOpening {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  compensation: string;
  description: string;
  requirements: string[];
}

const JOBS: JobOpening[] = [
  {
    id: 'food-scientist',
    title: 'Senior Food Scientist & Product Developer',
    department: 'R&D Lab',
    type: 'Full-Time',
    location: 'Mississauga, ON',
    compensation: '$85,000 – $105,000 / year',
    description: 'Formulate and scale gluten-free breads, artisan tortillas, and specialty bakery recipes from benchtop to commercial lines.',
    requirements: ['B.Sc. in Food Science or related field', '3+ years commercial bakery experience', 'Knowledge of hydrocolloids & ancient grains']
  },
  {
    id: 'qa-lead',
    title: 'Quality Assurance & BRCGS Food Safety Lead',
    department: 'Quality Assurance',
    type: 'Full-Time',
    location: 'Mississauga, ON',
    compensation: '$75,000 – $92,000 / year',
    description: 'Manage GFSI / BRCGS compliance, CFIA licensing, allergen testing, and food safety standards across our dedicated gluten-free facility.',
    requirements: ['HACCP and BRCGS experience', 'Knowledge of CFIA SFCR regulations', 'Strong analytical and audit background']
  },
  {
    id: 'bakery-operator',
    title: 'Commercial Bakery Production Operator',
    department: 'Operations',
    type: 'Full-Time',
    location: 'Mississauga, ON',
    compensation: '$24.50 – $28.00 / hour',
    description: 'Operate industrial mixing bowls, sheeters, tunnel ovens, and high-speed packaging lines in a clean, dedicated facility.',
    requirements: ['Experience in food manufacturing', 'Attention to sanitation and recipe specs', 'Food Handler certification an asset']
  },
  {
    id: 'automation-tech',
    title: 'Packaging Automation & Maintenance Technician',
    department: 'Engineering',
    type: 'Full-Time',
    location: 'Mississauga, ON',
    compensation: '$34.00 – $42.00 / hour',
    description: 'Troubleshoot and maintain flow-wrappers, cartoners, metal detectors, and conveyor systems.',
    requirements: ['Licensed Millwright (433A) or Electrician (442A)', 'PLC troubleshooting skills', 'Sanitary equipment experience']
  },
  {
    id: 'warehouse-coord',
    title: 'Warehouse & Logistics Coordinator',
    department: 'Supply Chain',
    type: 'Full-Time',
    location: 'Mississauga, ON',
    compensation: '$26.00 – $30.00 / hour',
    description: 'Manage raw ingredient receiving, inventory lot-tracking, and outbound refrigerated freight dispatch.',
    requirements: ['Certified forklift operator', 'Warehouse ERP experience', 'Familiarity with cold-chain shipping']
  }
];

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate, initialTab = 'jobs' }) => {
  const [activeTab, setActiveTab] = useState<'jobs' | 'verify'>(initialTab);
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  
  // Application Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleApply = (job: JobOpening) => {
    setSelectedJob(job);
    setSubmitted(false);
  };

  const submitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Simple Page Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-[#2457E7] text-xs font-semibold rounded-full border border-blue-100">
            <Building2 className="w-3.5 h-3.5" />
            <span>Mississauga, Ontario Facility</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Careers & Offer Verification
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Join our dedicated gluten-free commercial bakery team, or verify an official offer letter.
          </p>
        </div>

        {/* Clean, Simple Tab Bar */}
        <div className="flex justify-center">
          <div className="inline-flex p-1 bg-slate-200/70 rounded-xl">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer ${
                activeTab === 'jobs'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-4 h-4 text-[#2457E7]" />
              <span>Open Positions ({JOBS.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('verify')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition cursor-pointer ${
                activeTab === 'verify'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Verify Offer Letter</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Open Positions */}
        {activeTab === 'jobs' && (
          <div className="space-y-4 max-w-4xl mx-auto animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-2 text-xs text-slate-500 font-medium">
              <span>Showing {JOBS.length} active opportunities</span>
              <span>Dedicated Gluten-Free Facility</span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {JOBS.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:border-[#2457E7]/40 hover:shadow-md transition space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 bg-blue-50 text-[#2457E7] rounded-md text-xs font-semibold">
                          {job.department}
                        </span>
                        <span className="text-xs text-slate-400">·</span>
                        <span className="text-xs text-slate-500">{job.type}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {job.title}
                      </h3>
                    </div>

                    <button
                      onClick={() => handleApply(job)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#2457E7] hover:bg-[#1b45bd] text-white text-xs font-semibold rounded-lg transition self-start sm:self-auto cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-sm text-slate-600">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    <span className="flex items-center gap-1 text-slate-700 font-medium">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                      {job.compensation}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {job.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick banner at the bottom */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-900">
                Already received a job offer from Canbrands?
              </p>
              <button
                onClick={() => setActiveTab('verify')}
                className="text-xs text-[#2457E7] hover:underline font-semibold"
              >
                Go to Offer Letter Verification →
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Verify Offer Letter */}
        {activeTab === 'verify' && (
          <div className="animate-in fade-in duration-200">
            <OfferVerification />
          </div>
        )}

      </div>

      {/* Simple Apply Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 relative">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <form onSubmit={submitApplication} className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Apply for {selectedJob.title}
                  </h3>
                  <p className="text-xs text-slate-500">{selectedJob.department} · {selectedJob.location}</p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2457E7]"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2457E7]"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 012-3456"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2457E7]"
                    />
                  </div>

                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Notes / Experience</label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Brief note about your background..."
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2457E7]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 bg-[#2457E7] hover:bg-[#1b45bd] text-white text-xs font-semibold rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {submitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Application</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Application Submitted!</h3>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">
                  Thank you, {name}. Our HR team will review your application and get in touch with you.
                </p>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
