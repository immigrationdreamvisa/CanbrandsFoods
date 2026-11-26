import React, { useState } from 'react';
import { PageId } from '../types';
import { OfferVerification } from '../components/OfferVerification';
import { 
  Briefcase, 
  MapPin, 
  DollarSign, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  HeartHandshake, 
  Sparkles, 
  GraduationCap, 
  Building, 
  Users, 
  Filter, 
  X, 
  Send,
  UploadCloud,
  Check,
  FileText,
  Clock,
  Award
} from 'lucide-react';

interface CareersPageProps {
  onNavigate: (page: PageId) => void;
  initialTab?: 'jobs' | 'verify' | 'culture';
}

interface JobOpening {
  id: string;
  title: string;
  department: 'Operations' | 'Quality' | 'R&D' | 'Engineering' | 'Logistics';
  type: string;
  location: string;
  compensation: string;
  experience: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'food-scientist-rd',
    title: 'Senior Food Scientist & Product Formulation Specialist',
    department: 'R&D',
    type: 'Full-Time',
    location: 'Mississauga Facility (R&D Lab)',
    compensation: '$85,000 – $105,000 / year + Benefits',
    experience: '4+ Years in Food Tech / Bakery Innovation',
    description: 'Lead formulation and benchtop-to-commercial scale-up for gluten-free breads, artisan tortillas, and specialty bakery goods.',
    responsibilities: [
      'Formulate novel gluten-free, vegan, and allergen-free bakery matrices with superior crumb texture and shelf-stability.',
      'Conduct pilot plant baking trials, ingredient evaluations, and texture/sensory analysis.',
      'Collaborate directly with contract manufacturing clients on recipe optimization and clean-label transitions.',
      'Ensure formula compliance with CFIA SFCR, FDA, Kosher, and BRCGS food safety standards.'
    ],
    qualifications: [
      'B.Sc. or M.Sc. in Food Science, Bakery Science, or related biochemistry discipline.',
      'Demonstrated expertise in hydrocolloids, alternative starches (tapioca, rice, sorghum), and non-gluten dough rheology.',
      'Experience in commercial food processing and high-throughput production lines.'
    ]
  },
  {
    id: 'qa-compliance-lead',
    title: 'Quality Assurance & BRCGS Food Safety Lead',
    department: 'Quality',
    type: 'Full-Time',
    location: 'Mississauga Plant',
    compensation: '$75,000 – $92,000 / year + Comprehensive Health',
    experience: '3+ Years in GFSI / BRCGS Auditing',
    description: 'Champion food safety, allergen zoning, and regulatory excellence across our 35,000 sq. ft. dedicated gluten-free facility.',
    responsibilities: [
      'Manage BRCGS, CFIA, FDA, and COR Kosher audit preparedness and continuous improvement programs.',
      'Perform environmental monitoring, swab testing, and ELISA gluten validation (<5ppm limit of detection).',
      'Oversee raw material supplier qualification, COA verifications, and HACCP prerequisite plans.',
      'Train production teams in GMPs, sanitation SOPs, and allergen prevention protocols.'
    ],
    qualifications: [
      'HACCP and BRCGS Lead Auditor certification preferred.',
      'Strong knowledge of Canadian Food Inspection Agency (CFIA) regulations and Safe Food for Canadians Act.',
      'Passionate about gluten-free consumer safety and rigorous analytical compliance.'
    ]
  },
  {
    id: 'bakery-line-operator',
    title: 'Commercial Bakery Production Operator (Dedicated GF Plant)',
    department: 'Operations',
    type: 'Full-Time (Rotational Shifts)',
    location: 'Mississauga Facility',
    compensation: '$24.50 – $28.00 / hour + Shift Differential',
    experience: '1+ Years Commercial Food / Bakery Experience',
    description: 'Operate state-of-the-art automated mixing bowls, sheeters, proofers, tunnel ovens, and high-speed packaging equipment.',
    responsibilities: [
      'Execute computerized dough batching, hydration adjustments, and oven temperature controls.',
      'Monitor bake quality, loaf volume, color metrics, and moisture consistency.',
      'Adhere strictly to dedicated gluten-free gowning, shoe covers, and hygiene mandates.',
      'Perform line changeovers, minor mechanical adjustments, and post-shift sanitation.'
    ],
    qualifications: [
      'High school diploma or vocational training; Food Handler Certificate is an asset.',
      'Prior experience in food manufacturing, industrial bakeries, or commercial kitchen operations.',
      'Physical stamina to stand and lift up to 20kg ingredients as part of standard batching.'
    ]
  },
  {
    id: 'automation-technician',
    title: 'Packaging Automation & Industrial Millwright Technician',
    department: 'Engineering',
    type: 'Full-Time',
    location: 'Mississauga Facility',
    compensation: '$34.00 – $42.00 / hour + Overtime + Tool Allowance',
    experience: '3+ Years Industrial Machinery / PLC',
    description: 'Maintain and optimize automated packaging lines, flow-wrappers, metal detectors, x-ray scanners, and cartoners.',
    responsibilities: [
      'Perform preventative maintenance on thermoformers, flow-wrappers, and high-speed rotary packaging equipment.',
      'Troubleshoot pneumatic actuators, servo motors, conveyors, and Allen-Bradley / Siemens PLC drives.',
      'Lead fast mechanical changeovers between bread, tortilla, and crust production runs.',
      'Maintain computerized maintenance management system (CMMS) logs and spare parts inventory.'
    ],
    qualifications: [
      'Licensed Millwright (433A) or Industrial Electrician (442A), or equivalent electro-mechanical technician diploma.',
      'Experience in food-grade stainless machinery, sanitary design, and washdown environments.',
      'Familiarity with metal detection and checkweighers calibration standards.'
    ]
  },
  {
    id: 'supply-chain-coordinator',
    title: 'Warehouse & Cold-Chain Logistics Coordinator',
    department: 'Logistics',
    type: 'Full-Time',
    location: 'Mississauga Facility',
    compensation: '$26.00 – $30.00 / hour + Benefits',
    experience: '2+ Years Warehouse / ERP Inventory',
    description: 'Coordinate raw ingredient receiving, cold-storage staging, and finished goods refrigerated transport across North America.',
    responsibilities: [
      'Manage inventory receiving, lot-code traceability, and allergen-segregated bin management in ERP.',
      'Schedule outbound FTL and LTL refrigerated freight for major Canadian retail grocery distribution centers.',
      'Verify temperature recorder logs, bill of ladings (BOLs), and customs documentation for US exports.',
      'Operate counter-balance and reach forklifts safely inside temperature-controlled storage.'
    ],
    qualifications: [
      'Certified Forklift / Order Picker operator.',
      'Experience with food traceability software and warehouse management systems.',
      'Familiarity with CFIA cold-chain protocols and export documentation.'
    ]
  }
];

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate, initialTab = 'jobs' }) => {
  const [activeTab, setActiveTab] = useState<'jobs' | 'verify' | 'culture'>(initialTab);
  const [departmentFilter, setDepartmentFilter] = useState<string>('All');
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [applyModalOpen, setApplyModalOpen] = useState<boolean>(false);

  // Application form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantNotes, setApplicantNotes] = useState('');
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [applicationRef, setApplicationRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredJobs = departmentFilter === 'All'
    ? JOB_OPENINGS
    : JOB_OPENINGS.filter((j) => j.department === departmentFilter);

  const handleOpenApply = (job: JobOpening) => {
    setSelectedJob(job);
    setApplyModalOpen(true);
    setApplicationSubmitted(false);
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setApplicationSubmitted(true);
      const generatedRef = `CAN-APP-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      setApplicationRef(generatedRef);
    }, 800);
  };

  return (
    <div className="bg-white min-h-screen">
      
      {/* Editorial Hero Section */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE]">
              <span className="w-2.5 h-2.5 bg-[#C9F36A] rounded-full"></span>
              <span>SPECIALTY BAKERY TALENT & DOCUMENT VERIFICATION · MISSISSAUGA, ON</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#14223B] tracking-tight leading-[1.08] text-balance">
              WHERE CRAFT MEETS PRECISION FOOD SCIENCE.
            </h1>

            <p className="text-xl text-[#334155] leading-relaxed">
              Join Canada’s premier dedicated gluten-free commercial bakery facility, or authenticate official job offers, contracts, and letters issued by Canbrands and authorized partners.
            </p>
          </div>
        </div>
      </section>

      {/* The Mandate Callout Band */}
      <section className="py-12 bg-[#EDF3FF] border-b border-[#BFDBFE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white p-5 border-2 border-[#14223B]">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
                FACILITY SCALE
              </span>
              <h3 className="font-display font-bold text-lg text-[#14223B] mb-1">
                35,000 Sq. Ft.
              </h3>
              <p className="text-xs text-[#475569]">
                Dedicated 100% gluten-free commercial production plant in Mississauga.
              </p>
            </div>

            <div className="bg-white p-5 border-2 border-[#14223B]">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
                STANDARDS
              </span>
              <h3 className="font-display font-bold text-lg text-[#14223B] mb-1">
                BRCGS & CFIA
              </h3>
              <p className="text-xs text-[#475569]">
                Benchmarked to GFSI Grade A and licensed under Safe Food for Canadians Act.
              </p>
            </div>

            <div className="bg-white p-5 border-2 border-[#14223B]">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
                FAIR EMPLOYMENT
              </span>
              <h3 className="font-display font-bold text-lg text-[#14223B] mb-1">
                Ontario Living Wage
              </h3>
              <p className="text-xs text-[#475569]">
                Competitive wages, retirement matching, and comprehensive healthcare.
              </p>
            </div>

            <div className="bg-white p-5 border-2 border-[#14223B]">
              <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
                INTEGRITY
              </span>
              <h3 className="font-display font-bold text-lg text-[#14223B] mb-1">
                Zero Recruitment Fees
              </h3>
              <p className="text-xs text-[#475569]">
                All legitimate offers can be validated through our public lookup registry.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Architectural Segmented Tabs Navigation */}
      <section className="bg-white border-b-2 border-[#14223B] sticky top-20 z-40 bg-white/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 border-x-2 border-[#14223B]">
            
            <button
              onClick={() => setActiveTab('jobs')}
              className={`py-4 px-6 text-left flex items-center justify-between transition-colors border-b-2 md:border-b-0 md:border-r-2 border-[#14223B] cursor-pointer ${
                activeTab === 'jobs'
                  ? 'bg-[#14223B] text-white'
                  : 'bg-white text-[#14223B] hover:bg-[#F8FAFC]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`font-mono text-xs font-bold uppercase ${activeTab === 'jobs' ? 'text-[#C9F36A]' : 'text-[#2457E7]'}`}>
                  01
                </span>
                <span className="font-display font-bold text-sm tracking-wide uppercase">
                  Current Openings ({JOB_OPENINGS.length})
                </span>
              </div>
              <Briefcase className={`w-4 h-4 ${activeTab === 'jobs' ? 'text-[#C9F36A]' : 'text-[#64748B]'}`} />
            </button>

            <button
              onClick={() => setActiveTab('verify')}
              className={`py-4 px-6 text-left flex items-center justify-between transition-colors border-b-2 md:border-b-0 md:border-r-2 border-[#14223B] cursor-pointer ${
                activeTab === 'verify'
                  ? 'bg-[#14223B] text-white'
                  : 'bg-white text-[#14223B] hover:bg-[#F8FAFC]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`font-mono text-xs font-bold uppercase ${activeTab === 'verify' ? 'text-[#C9F36A]' : 'text-[#2457E7]'}`}>
                  02
                </span>
                <span className="font-display font-bold text-sm tracking-wide uppercase">
                  Verify Offer Letter
                </span>
              </div>
              <ShieldCheck className={`w-4 h-4 ${activeTab === 'verify' ? 'text-[#C9F36A]' : 'text-[#64748B]'}`} />
            </button>

            <button
              onClick={() => setActiveTab('culture')}
              className={`py-4 px-6 text-left flex items-center justify-between transition-colors cursor-pointer ${
                activeTab === 'culture'
                  ? 'bg-[#14223B] text-white'
                  : 'bg-white text-[#14223B] hover:bg-[#F8FAFC]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`font-mono text-xs font-bold uppercase ${activeTab === 'culture' ? 'text-[#C9F36A]' : 'text-[#2457E7]'}`}>
                  03
                </span>
                <span className="font-display font-bold text-sm tracking-wide uppercase">
                  Life & Total Rewards
                </span>
              </div>
              <Sparkles className={`w-4 h-4 ${activeTab === 'culture' ? 'text-[#C9F36A]' : 'text-[#64748B]'}`} />
            </button>

          </div>
        </div>
      </section>

      {/* Main Tab Viewports */}
      <div className="py-16 bg-white min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* TAB 1: CURRENT OPENINGS */}
          {activeTab === 'jobs' && (
            <div className="space-y-10 animate-in fade-in duration-200">
              
              {/* Header and Filter */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b-2 border-[#14223B]">
                <div>
                  <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-1">
                    ACTIVE ROLES IN MISSISSAUGA, ON
                  </span>
                  <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
                    JOIN OUR SPECIALTY BAKERY TEAM
                  </h2>
                </div>

                {/* Filter buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#64748B] mr-1 flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5" /> Department:
                  </span>
                  {['All', 'R&D', 'Quality', 'Operations', 'Engineering', 'Logistics'].map((dept) => (
                    <button
                      key={dept}
                      onClick={() => setDepartmentFilter(dept)}
                      className={`px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border-2 border-[#14223B] ${
                        departmentFilter === dept
                          ? 'bg-[#14223B] text-white shadow-[2px_2px_0px_#14223B]'
                          : 'bg-white text-[#14223B] hover:bg-[#EDF3FF]'
                      }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              </div>

              {/* Job Listings */}
              <div className="space-y-6">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white border-2 border-[#14223B] shadow-[6px_6px_0px_#14223B] p-6 sm:p-8 transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                      
                      <div className="space-y-4 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="px-2.5 py-1 bg-[#EDF3FF] border border-[#BFDBFE] font-mono text-xs font-bold text-[#2457E7] uppercase">
                            {job.department}
                          </span>
                          <span className="px-2.5 py-1 bg-[#F1F5F9] border border-[#CBD5E1] font-mono text-xs font-bold text-[#14223B] uppercase">
                            {job.type}
                          </span>
                          <span className="font-mono text-xs text-[#64748B] flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#2457E7]" />
                            {job.location}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-2xl text-[#14223B]">
                          {job.title}
                        </h3>

                        <p className="text-sm text-[#475569] leading-relaxed">
                          {job.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs border-t border-[#F1F5F9]">
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span><strong>Compensation:</strong> {job.compensation}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <GraduationCap className="w-4 h-4 text-[#2457E7] shrink-0" />
                            <span><strong>Experience:</strong> {job.experience}</span>
                          </div>
                        </div>

                        <div className="pt-2">
                          <span className="font-mono text-xs font-bold text-[#14223B] uppercase tracking-wider block mb-2">
                            Key Responsibilities:
                          </span>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#475569]">
                            {job.responsibilities.slice(0, 4).map((resp, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 bg-[#2457E7] mt-1.5 shrink-0"></span>
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Action */}
                      <div className="shrink-0 flex flex-col items-center gap-2 pt-4 lg:pt-0">
                        <button
                          onClick={() => handleOpenApply(job)}
                          className="w-full sm:w-auto px-7 py-3.5 bg-[#2457E7] hover:bg-[#1b45bd] text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border-2 border-[#14223B] shadow-[2px_2px_0px_#14223B] cursor-pointer"
                        >
                          <span>Apply For Role</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <span className="font-mono text-[11px] text-[#64748B]">
                          Direct HR Review
                        </span>
                      </div>

                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Policy Strip */}
              <div className="bg-[#EDF3FF] border-2 border-[#14223B] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-base text-[#14223B]">
                    Received a Canbrands Job Offer Letter?
                  </h4>
                  <p className="text-xs text-[#475569]">
                    Validate its authenticity in our official cryptographic registry with instant PDF preview.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('verify')}
                  className="px-5 py-2.5 bg-[#14223B] text-white font-mono font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition-colors shrink-0"
                >
                  Verify Your Offer →
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: OFFER LETTER VERIFICATION */}
          {activeTab === 'verify' && (
            <div className="animate-in fade-in duration-200">
              <OfferVerification onNavigateToJobs={() => setActiveTab('jobs')} />
            </div>
          )}

          {/* TAB 3: LIFE & TOTAL REWARDS */}
          {activeTab === 'culture' && (
            <div className="space-y-12 animate-in fade-in duration-200">
              
              <div className="max-w-3xl">
                <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block mb-2">
                  WORKPLACE CULTURE & VALUES
                </span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B]">
                  LIFE AT CANBRANDS SPECIALTY FOODS
                </h2>
                <p className="mt-3 text-base text-[#475569] leading-relaxed">
                  We take pride in fostering a collaborative, hygienic, and scientifically rigorous manufacturing environment. Here is how we invest in every member of our plant and laboratory family.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                <div className="bg-white border-2 border-[#14223B] p-6 sm:p-8 shadow-[4px_4px_0px_#14223B] space-y-3">
                  <div className="w-10 h-10 bg-[#EDF3FF] border-2 border-[#14223B] flex items-center justify-center text-[#2457E7]">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#14223B]">
                    Comprehensive Health & Dental
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    100% employer-subsidized extended healthcare coverage including prescription drugs, vision, paramedical therapies (physiotherapy, massage), and 24/7 mental health counseling.
                  </p>
                </div>

                <div className="bg-white border-2 border-[#14223B] p-6 sm:p-8 shadow-[4px_4px_0px_#14223B] space-y-3">
                  <div className="w-10 h-10 bg-[#EDF3FF] border-2 border-[#14223B] flex items-center justify-center text-[#2457E7]">
                    <Building className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#14223B]">
                    Group RRSP & Retirement Matching
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Dollar-for-dollar company contribution matching into your Registered Retirement Savings Plan to help build your personal financial future while you grow with Canbrands.
                  </p>
                </div>

                <div className="bg-white border-2 border-[#14223B] p-6 sm:p-8 shadow-[4px_4px_0px_#14223B] space-y-3">
                  <div className="w-10 h-10 bg-[#EDF3FF] border-2 border-[#14223B] flex items-center justify-center text-[#2457E7]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#14223B]">
                    Tuition & Trades Apprenticeship Support
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Financial assistance and sponsored apprenticeship hours for industrial millwrights (433A), electricians (442A), BRCGS auditing credentials, and food science diplomas.
                  </p>
                </div>

                <div className="bg-white border-2 border-[#14223B] p-6 sm:p-8 shadow-[4px_4px_0px_#14223B] space-y-3">
                  <div className="w-10 h-10 bg-[#EDF3FF] border-2 border-[#14223B] flex items-center justify-center text-[#2457E7]">
                    <Award className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#14223B]">
                    Weekly Fresh Bakery Allowance
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Enjoy fresh-baked artisan gluten-free bread loaves, tortillas, pizza crusts, and seasonal bakery samples to take home to your family every single Friday.
                  </p>
                </div>

              </div>

            </div>
          )}

        </div>
      </div>

      {/* Application Modal */}
      {applyModalOpen && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white border-2 border-[#14223B] shadow-[8px_8px_0px_#14223B] max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-5 right-5 p-2 text-[#64748B] hover:text-[#14223B] border border-[#CBD5E1] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!applicationSubmitted ? (
              <form onSubmit={handleSubmitApplication} className="space-y-5">
                <div>
                  <span className="font-mono text-xs font-bold text-[#2457E7] uppercase tracking-wider block">
                    CANBRANDS TALENT ACQUISITION
                  </span>
                  <h3 className="font-display font-bold text-2xl text-[#14223B] mt-1">
                    Apply for {selectedJob.title}
                  </h3>
                  <p className="font-mono text-xs text-[#64748B] mt-1">
                    Department: {selectedJob.department} · Mississauga, ON
                  </p>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-mono font-bold text-[#14223B] uppercase tracking-wider mb-1">
                      Legal Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border-2 border-[#14223B] text-sm text-[#14223B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono font-bold text-[#14223B] uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border-2 border-[#14223B] text-sm text-[#14223B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono font-bold text-[#14223B] uppercase tracking-wider mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="+1 (905) 555-0123"
                        className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border-2 border-[#14223B] text-sm text-[#14223B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono font-bold text-[#14223B] uppercase tracking-wider mb-1">
                      Experience Summary / Cover Notes
                    </label>
                    <textarea
                      rows={3}
                      value={applicantNotes}
                      onChange={(e) => setApplicantNotes(e.target.value)}
                      placeholder="Detail your experience in bakery operations, food science, or industrial equipment..."
                      className="w-full px-3.5 py-2.5 bg-[#F8FAFC] border-2 border-[#14223B] text-sm text-[#14223B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#2457E7] hover:bg-[#1b45bd] text-white font-mono font-bold text-xs uppercase tracking-wider transition-all border-2 border-[#14223B] shadow-[2px_2px_0px_#14223B] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Transmitting Application...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Application</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 bg-[#EDF3FF] border-2 border-[#14223B] text-[#2457E7] flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-2xl text-[#14223B]">
                    Application Transmitted
                  </h3>
                  <p className="text-xs text-[#475569]">
                    Thank you, {applicantName}. Your application for {selectedJob.title} has been logged in our talent database.
                  </p>
                </div>

                <div className="p-3 bg-[#F8FAFC] border border-[#CBD5E1] font-mono text-xs text-[#14223B]">
                  Tracking Ref: <strong>{applicationRef}</strong>
                </div>

                <button
                  onClick={() => setApplyModalOpen(false)}
                  className="px-6 py-2.5 bg-[#14223B] text-white font-mono font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition-all border-2 border-[#14223B]"
                >
                  Close Window
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
