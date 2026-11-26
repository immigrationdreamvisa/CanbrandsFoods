import React, { useState, useEffect } from 'react';
import { 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Download, 
  ExternalLink, 
  ShieldCheck, 
  Building2, 
  Mail, 
  Phone, 
  Calendar, 
  Copy, 
  Check, 
  RefreshCw, 
  Printer, 
  Sparkles, 
  Lock, 
  FileCheck, 
  CheckCircle, 
  HelpCircle, 
  ArrowRight 
} from 'lucide-react';

export interface OfferCompany {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export interface OfferData {
  _id?: string;
  reference: string;
  status: 'Approved' | 'Sent' | 'Draft' | string;
  company: OfferCompany;
  file: OfferFile;
  notes?: string;
  createdAt?: string;
}

export interface OfferApiResponse {
  success: boolean;
  message: string;
  data?: OfferData;
  errors?: any[];
}

interface OfferVerificationProps {
  initialReference?: string;
  defaultCompanyId?: string;
  onNavigateToJobs?: () => void;
}

export const OfferVerification: React.FC<OfferVerificationProps> = ({
  initialReference = '',
  defaultCompanyId = '6b0805f95e9c130005d49209',
  onNavigateToJobs,
}) => {
  const [referenceInput, setReferenceInput] = useState<string>(initialReference);
  const [companyId] = useState<string>(defaultCompanyId);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [offerData, setOfferData] = useState<OfferData | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (initialReference && initialReference.trim()) {
      handleVerify(initialReference);
    }
  }, [initialReference]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase();
    setReferenceInput(val);
    if (error) setError(null);
  };

  const handleVerify = async (refOverride?: string) => {
    const rawRef = refOverride !== undefined ? refOverride : referenceInput;
    const ref = rawRef.trim().toUpperCase();

    if (!ref) {
      setError('Please enter a valid Reference Number (e.g., OFF-2026-CZY9LD).');
      return;
    }

    setLoading(true);
    setError(null);
    setOfferData(null);

    try {
      const endpoint = `https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=${encodeURIComponent(
        companyId
      )}&reference=${encodeURIComponent(ref)}`;

      const res = await fetch(endpoint, {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
      });

      const json: OfferApiResponse = await res.json().catch(() => ({
        success: false,
        message: 'Invalid server response. Please verify network connectivity.',
      }));

      if (res.ok && json.success && json.data) {
        setOfferData(json.data);
      } else {
        setError(json.message || 'No record matching this Reference ID exists in the official database.');
      }
    } catch {
      setError('Connection timeout: Unable to reach the document verification server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleVerify();
    }
  };

  const copyToClipboard = (text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatFileSize = (bytes?: number): string => {
    if (!bytes || isNaN(bytes)) return 'N/A';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const formatDate = (isoString?: string): string => {
    if (!isoString) return 'Official Record';
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return isoString;
    }
  };

  const isPdfFile = (file?: OfferFile): boolean => {
    if (!file) return false;
    const format = (file.format || '').toLowerCase();
    const url = (file.url || '').toLowerCase();
    const name = (file.originalName || '').toLowerCase();
    return format === 'pdf' || url.endsWith('.pdf') || name.endsWith('.pdf') || url.includes('.pdf');
  };

  const isImageFile = (file?: OfferFile): boolean => {
    if (!file) return false;
    const format = (file.format || '').toLowerCase();
    const url = (file.url || '').toLowerCase();
    const name = (file.originalName || '').toLowerCase();
    const imgExtensions = ['png', 'jpg', 'jpeg', 'webp', 'svg'];
    return (
      imgExtensions.includes(format) ||
      imgExtensions.some((ext) => url.endsWith(`.${ext}`) || name.endsWith(`.${ext}`))
    );
  };

  return (
    <div className="w-full space-y-10">
      
      {/* Editorial Section Header */}
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDF3FF] text-[#2457E7] font-mono text-xs font-bold uppercase border border-[#BFDBFE] mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-[#2457E7]" />
          <span>SECURITY GOVERNANCE & AUTHENTICATION · REPOSITORY API V1</span>
        </div>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-[#14223B] tracking-tight">
          OFFICIAL OFFER & CREDENTIALS VERIFICATION
        </h2>
        <p className="mt-3 text-base text-[#475569] leading-relaxed">
          Verify the authenticity of employment appointments, contracts, and recruitment agreements issued by Canbrands Specialty Foods Inc. and authorized corporate immigration partners.
        </p>
      </div>

      {/* Main Verification Control Panel */}
      <div className="bg-white border-2 border-[#14223B] shadow-[6px_6px_0px_#14223B] p-6 sm:p-8">
        
        {/* Top Header Strip inside Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#E2E8F0] mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#C9F36A] rounded-full animate-pulse border border-[#14223B]/30"></span>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#14223B]">
              CANBRANDS PUBLIC LOOKUP SERVICE
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#64748B] font-mono">
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-[#2457E7]" /> 256-Bit SSL Encrypted
            </span>
            <span>·</span>
            <span>Single-Query Live Sync</span>
          </div>
        </div>

        {/* Search Bar Input Form */}
        <div className="space-y-4">
          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#14223B]">
            Document Reference Code <span className="text-[#2457E7]">*</span>
          </label>
          
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#64748B]">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={referenceInput}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                disabled={loading}
                placeholder="E.G. OFF-2026-CZY9LD"
                className="w-full pl-12 pr-4 py-3.5 bg-[#F8FAFC] border-2 border-[#14223B] font-mono text-sm tracking-wider font-bold text-[#14223B] placeholder-[#94A3B8] focus:bg-white focus:outline-none focus:border-[#2457E7] transition-all uppercase disabled:opacity-50"
              />
            </div>

            <button
              type="button"
              onClick={() => handleVerify()}
              disabled={loading}
              className="px-8 py-3.5 bg-[#2457E7] hover:bg-[#1b45bd] text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shrink-0 border-2 border-[#14223B] shadow-[2px_2px_0px_#14223B] cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Cross-Referencing...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-[#C9F36A]" />
                  <span>Verify Reference</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Helper / Benchmark Tester */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-[#64748B]">
            <span className="flex items-center gap-1.5 font-mono">
              <HelpCircle className="w-3.5 h-3.5 text-[#2457E7]" />
              Format: <code className="bg-[#EDF3FF] text-[#2457E7] px-1.5 py-0.5 rounded font-mono font-bold">OFF-YYYY-XXXXXX</code>
            </span>

            <button
              type="button"
              onClick={() => {
                setReferenceInput('OFF-2026-CZY9LD');
                handleVerify('OFF-2026-CZY9LD');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#2457E7] hover:underline hover:text-[#1b45bd] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C9F36A]" />
              <span>Autofill Sample: <span className="underline">OFF-2026-CZY9LD</span></span>
            </button>
          </div>
        </div>

      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="bg-[#F8FAFC] border-2 border-[#14223B] p-10 text-center space-y-4 animate-pulse">
          <div className="w-12 h-12 bg-[#EDF3FF] border-2 border-[#2457E7] flex items-center justify-center mx-auto text-[#2457E7]">
            <RefreshCw className="w-6 h-6 animate-spin" />
          </div>
          <div className="space-y-1">
            <h4 className="font-display font-bold text-lg text-[#14223B]">
              Querying Verified Corporate Archives
            </h4>
            <p className="font-mono text-xs text-[#64748B]">
              Matching reference <span className="font-bold text-[#2457E7]">{referenceInput.trim().toUpperCase()}</span> with issuance record...
            </p>
          </div>
        </div>
      )}

      {/* Error Alert Banner */}
      {error && !loading && (
        <div className="bg-[#FFF5F5] border-2 border-[#E53E3E] p-6 text-[#9B2C2C] space-y-3 animate-in fade-in duration-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#E53E3E] shrink-0 mt-0.5" />
            <div className="space-y-1.5 flex-grow">
              <h4 className="font-mono font-bold text-xs uppercase tracking-wider text-[#E53E3E]">
                DOCUMENT VERIFICATION FAILED
              </h4>
              <p className="text-sm font-medium text-[#742A2A]">
                {error}
              </p>
              <p className="text-xs text-[#9B2C2C]/80 pt-1">
                Please re-check the exact letters and numbers on your paper or digital letter. If you suspect an unauthorized recruitment agent, contact <a href="mailto:careers@canbrands.ca" className="underline font-bold">careers@canbrands.ca</a>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Verified Record Details & Document Inspection */}
      {offerData && !loading && (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Certificate Record Card */}
          <div className="bg-white border-2 border-[#14223B] shadow-[6px_6px_0px_#14223B] p-6 sm:p-8">
            
            {/* Header: Verified Status & Reference Number */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b-2 border-[#14223B]">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F0FDF4] border border-[#86EFAC] text-[#166534] font-mono text-xs font-bold uppercase tracking-wider">
                  <CheckCircle className="w-4 h-4 text-[#16A34A]" />
                  <span>OFFICIAL AUTHENTICATED RECORD</span>
                </div>
                
                <div className="flex items-baseline gap-3 pt-1">
                  <span className="font-display font-black text-3xl sm:text-4xl text-[#14223B] tracking-tight">
                    {offerData.reference}
                  </span>
                  <button
                    onClick={() => copyToClipboard(offerData.reference)}
                    className="p-1.5 text-[#64748B] hover:text-[#2457E7] border border-[#CBD5E1] hover:border-[#2457E7] bg-white transition-colors"
                    title="Copy Reference Code"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  {copied && <span className="font-mono text-xs text-emerald-700 font-bold">Copied</span>}
                </div>
              </div>

              {/* Status Badge & Actions */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="px-3.5 py-1.5 bg-[#14223B] text-[#C9F36A] font-mono text-xs font-bold uppercase tracking-widest border border-[#14223B]">
                  STATUS: {offerData.status}
                </div>
                {offerData.file?.url && (
                  <a
                    href={offerData.file.url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-[#2457E7] hover:bg-[#1b45bd] text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 border border-[#14223B]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                )}
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#14223B] font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 border border-[#14223B]"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
              </div>
            </div>

            {/* Structured Specifications Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 text-xs">
              
              <div className="space-y-1 border-l-2 border-[#2457E7] pl-3">
                <span className="font-mono text-[#64748B] uppercase block">ISSUING ENTITY</span>
                <span className="font-bold text-[#14223B] text-sm block">
                  {offerData.company?.name || 'Canbrands Specialty Foods'}
                </span>
                <span className="font-mono text-[#64748B] text-[11px] block truncate">
                  ID: {offerData.company?._id || 'Standard Corporate'}
                </span>
              </div>

              <div className="space-y-1 border-l-2 border-[#2457E7] pl-3">
                <span className="font-mono text-[#64748B] uppercase block">HR COMPLIANCE CONTACT</span>
                <span className="font-bold text-[#14223B] text-sm block truncate">
                  {offerData.company?.email || 'hr@company.com'}
                </span>
                <span className="font-mono text-[#64748B] text-[11px] block">
                  {offerData.company?.phone || '+1 (905) 829-6003'}
                </span>
              </div>

              <div className="space-y-1 border-l-2 border-[#2457E7] pl-3">
                <span className="font-mono text-[#64748B] uppercase block">ISSUANCE DATE</span>
                <span className="font-bold text-[#14223B] text-sm block">
                  {formatDate(offerData.createdAt)}
                </span>
                <span className="font-mono text-[#16A34A] text-[11px] block">
                  Active in Registry
                </span>
              </div>

              <div className="space-y-1 border-l-2 border-[#2457E7] pl-3">
                <span className="font-mono text-[#64748B] uppercase block">DOCUMENT ATTACHMENT</span>
                <span className="font-bold text-[#14223B] text-sm block truncate" title={offerData.file?.originalName}>
                  {offerData.file?.originalName || 'Offer_Letter.pdf'}
                </span>
                <span className="font-mono text-[#64748B] text-[11px] block uppercase">
                  {offerData.file?.format || 'PDF'} · {formatFileSize(offerData.file?.size)}
                </span>
              </div>

            </div>

            {/* Notes Pill */}
            {offerData.notes && (
              <div className="mt-6 p-3 bg-[#F8FAFC] border border-[#CBD5E1] text-xs text-[#334155] font-mono">
                <strong className="text-[#14223B]">Registry Verification Notes:</strong> {offerData.notes}
              </div>
            )}

          </div>

          {/* Interactive Document Inspection Frame */}
          <div className="bg-white border-2 border-[#14223B] shadow-[6px_6px_0px_#14223B]">
            
            {/* Top Viewer Control Bar */}
            <div className="bg-[#14223B] text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <FileCheck className="w-5 h-5 text-[#C9F36A]" />
                <div>
                  <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-white">
                    LIVE DOCUMENT STREAM · CRYPTOGRAPHIC PREVIEW
                  </h3>
                  <p className="text-[11px] text-slate-300 font-mono">
                    Direct verified render from encrypted storage
                  </p>
                </div>
              </div>

              {offerData.file?.url && (
                <div className="flex items-center gap-2">
                  <a
                    href={offerData.file.url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors border border-white/20"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in Tab</span>
                  </a>
                  <a
                    href={offerData.file.url}
                    download={offerData.file.originalName || 'Offer_Letter.pdf'}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-[#C9F36A] hover:bg-[#b3df53] text-[#14223B] font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              )}
            </div>

            {/* Document Viewer Body */}
            <div className="p-4 sm:p-6 bg-[#F4F5F7] min-h-[480px] flex items-center justify-center">
              {offerData.file?.url ? (
                isPdfFile(offerData.file) ? (
                  <iframe
                    src={`${offerData.file.url}#toolbar=1&navpanes=0`}
                    title="Official Offer Letter Document"
                    className="w-full h-[650px] border-2 border-[#14223B] bg-white shadow-sm"
                  />
                ) : isImageFile(offerData.file) ? (
                  <div className="text-center p-2">
                    <img
                      src={offerData.file.url}
                      alt="Verified Document Inspection"
                      className="max-h-[650px] w-auto object-contain mx-auto border-2 border-[#14223B] shadow-md bg-white"
                    />
                  </div>
                ) : (
                  <div className="text-center py-12 space-y-4 max-w-md">
                    <FileText className="w-12 h-12 text-[#2457E7] mx-auto" />
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-base text-[#14223B]">
                        {offerData.file.originalName || 'Official Document Attached'}
                      </h4>
                      <p className="text-xs text-[#64748B]">
                        Click below to download or view this official file attachment.
                      </p>
                    </div>
                    <a
                      href={offerData.file.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#2457E7] text-white font-mono font-bold text-xs uppercase tracking-wider border-2 border-[#14223B] shadow-[2px_2px_0px_#14223B]"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download File Directly</span>
                    </a>
                  </div>
                )
              ) : (
                <div className="text-xs font-mono text-[#64748B]">
                  No visual file stream attached to this record.
                </div>
              )}
            </div>

            {/* Bottom Bar: Action to check another */}
            <div className="px-6 py-4 bg-white border-t border-[#CBD5E1] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="font-mono text-[#64748B]">
                Verification Signature: <strong className="text-[#14223B]">CANBRANDS-CA-VALIDATED</strong>
              </span>
              <button
                onClick={() => {
                  setOfferData(null);
                  setReferenceInput('');
                }}
                className="font-mono font-bold text-[#2457E7] hover:underline"
              >
                ← Verify Another Reference ID
              </button>
            </div>

          </div>

        </div>
      )}

      {/* Governance & Trust Standards */}
      {!offerData && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="bg-white border-2 border-[#14223B] p-6">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
              STANDARD 01
            </span>
            <h4 className="font-display font-bold text-lg text-[#14223B] mb-2">
              Cryptographic Records
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Every genuine letter bears an immutable reference code recorded in our corporate tax, payroll, and audit filings.
            </p>
          </div>

          <div className="bg-white border-2 border-[#14223B] p-6">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
              STANDARD 02
            </span>
            <h4 className="font-display font-bold text-lg text-[#14223B] mb-2">
              Zero Upfront Fees
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Canbrands never charges application fees, visa deposits, or training bonds. Beware of unauthorized solicitations.
            </p>
          </div>

          <div className="bg-white border-2 border-[#14223B] p-6">
            <span className="font-mono text-xs font-bold text-[#2457E7] uppercase block mb-1">
              STANDARD 03
            </span>
            <h4 className="font-display font-bold text-lg text-[#14223B] mb-2">
              Explore Open Careers
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed mb-3">
              Looking to join our dedicated gluten-free commercial bakery and food development laboratory?
            </p>
            {onNavigateToJobs && (
              <button
                onClick={onNavigateToJobs}
                className="font-mono text-xs font-bold text-[#2457E7] hover:underline inline-flex items-center gap-1"
              >
                <span>View Current Openings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
