import React, { useState, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Loader2,
  Building2,
  Calendar,
  Mail,
  Phone,
  ShieldCheck,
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
  errors?: unknown[];
}

interface OfferVerificationProps {
  initialReference?: string;
  defaultCompanyId?: string;
}

const API_BASE_URL = 'https://offer-letter-app.onrender.com/api/v1/public/offers';

export const OfferVerification: React.FC<OfferVerificationProps> = ({
  initialReference = '',
  defaultCompanyId = '6b0805f95e9c130005d49209',
}) => {
  const [reference, setReference] = useState(initialReference.trim().toUpperCase());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offer, setOffer] = useState<OfferData | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialReference && initialReference.trim()) {
      handleVerify(initialReference);
    }
  }, [initialReference]);

  const handleVerify = async (refCode?: string) => {
    const code = (refCode !== undefined ? refCode : reference).trim().toUpperCase();

    if (!code) {
      setError('Please enter your offer letter reference number.');
      return;
    }

    setLoading(true);
    setError(null);
    setOffer(null);

    try {
      const url = `${API_BASE_URL}?companyId=${encodeURIComponent(
        defaultCompanyId
      )}&reference=${encodeURIComponent(code)}`;

      const res = await fetch(url);
      const json: OfferApiResponse = await res.json().catch(() => ({
        success: false,
        message: 'Unable to parse server response.',
      }));

      if (res.ok && json.success && json.data) {
        setOffer(json.data);
      } else {
        setError(json.message || 'Offer not found');
      }
    } catch {
      setError('Network error: Unable to connect to the verification server. Please try again.');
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

  const copyReference = () => {
    if (offer?.reference) {
      navigator.clipboard.writeText(offer.reference);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isPdf = (file?: OfferFile) => {
    if (!file) return false;
    const format = (file.format || '').toLowerCase();
    const url = (file.url || '').toLowerCase();
    return format === 'pdf' || url.includes('.pdf');
  };

  const isImage = (file?: OfferFile) => {
    if (!file) return false;
    const format = (file.format || '').toLowerCase();
    const url = (file.url || '').toLowerCase();
    return ['png', 'jpg', 'jpeg', 'webp'].includes(format) || /\.(png|jpe?g|webp)(\?|$)/i.test(url);
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'N/A';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadgeClasses = (status?: string) => {
    const normalized = (status || '').toLowerCase();
    if (normalized === 'approved') {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (normalized === 'sent') {
      return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    }
    if (normalized === 'draft') {
      return 'bg-amber-50 text-amber-700 border-amber-200';
    }
    return 'bg-slate-100 text-slate-700 border-slate-200';
  };

  const getPdfViewerUrl = (url: string) => {
    return url.includes('#') ? url : `${url}#toolbar=0&navpanes=0`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2 mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Document Lookup</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Offer Letter Verification
        </h2>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          Enter your offer letter reference number to verify authenticity and view your official document.
        </p>
      </div>

      {/* Centered Search Box */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm max-w-2xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center gap-2.5">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={reference}
              onChange={(e) => {
                setReference(e.target.value.replace(/\s+/g, '').toUpperCase());
                if (error) setError(null);
              }}
              onKeyDown={handleKeyDown}
              disabled={loading}
              placeholder="Enter Offer Letter Reference Number"
              aria-label="Offer Letter Reference Number"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono tracking-wide text-slate-900 placeholder:text-slate-400 placeholder:font-sans placeholder:tracking-normal focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition"
            />
          </div>

          <button
            type="button"
            onClick={() => handleVerify()}
            disabled={loading}
            className="w-full sm:w-auto px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <span>Verify Reference</span>
            )}
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm space-y-3">
          <Loader2 className="w-7 h-7 animate-spin text-indigo-600 mx-auto" />
          <p className="text-sm font-medium text-slate-700">Verifying offer letter...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div
          role="alert"
          className="max-w-2xl mx-auto p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-sm text-red-700 shadow-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-red-900">{error}</p>
            <p className="text-xs text-red-600">
              Please double-check your reference number and try again.
            </p>
          </div>
        </div>
      )}

      {/* Success Result Card */}
      {offer && !loading && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-6 p-5 sm:p-7">
          {/* Header with Verified Badge, Reference Number, Status Pill, and Issue Date */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Verified Offer Record
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-mono tracking-tight">
                    {offer.reference}
                  </h3>
                  <button
                    type="button"
                    onClick={copyReference}
                    className="p-1 text-slate-400 hover:text-indigo-600 transition cursor-pointer"
                    title="Copy reference number"
                    aria-label="Copy reference number"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadgeClasses(
                  offer.status
                )}`}
              >
                {offer.status || 'Approved'}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Issued {formatDate(offer.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Company Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="space-y-1.5">
              <span className="text-slate-400 font-medium flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                <Building2 className="w-3.5 h-3.5 text-indigo-600" /> Issuing Company
              </span>
              <p className="font-semibold text-slate-900 text-sm">
                {offer.company?.name || 'Verified Organization'}
              </p>
            </div>

            <div className="space-y-1.5">
              <span className="text-slate-400 font-medium uppercase tracking-wider text-[11px] block">
                Contact Information
              </span>
              <div className="space-y-1">
                {offer.company?.email && (
                  <p className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <a href={`mailto:${offer.company.email}`} className="hover:text-indigo-600 transition">
                      {offer.company.email}
                    </a>
                  </p>
                )}
                {offer.company?.phone && (
                  <p className="flex items-center gap-1.5 text-slate-600">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{offer.company.phone}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Notes */}
          {offer.notes && (
            <p className="text-xs text-slate-600 bg-indigo-50/70 border border-indigo-100 p-3.5 rounded-xl">
              <strong className="text-slate-800">Note:</strong> {offer.notes}
            </p>
          )}

          {/* Embedded Document Viewer (PDF / Image) */}
          <div className="space-y-2.5 pt-1">
            <span className="text-xs font-semibold text-slate-700 block">
              Official Document Preview
            </span>

            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center min-h-[400px]">
              {offer.file?.url ? (
                isPdf(offer.file) ? (
                  <iframe
                    src={getPdfViewerUrl(offer.file.url)}
                    title="Official Offer Letter PDF"
                    className="w-full h-[600px] rounded-xl border-0 bg-white"
                  />
                ) : isImage(offer.file) ? (
                  <div className="p-4 w-full flex justify-center">
                    <img
                      src={offer.file.url}
                      alt="Offer Document"
                      className="max-h-[600px] object-contain mx-auto rounded-xl shadow"
                    />
                  </div>
                ) : (
                  <div className="p-8 text-center">
                    <p className="text-sm text-slate-600">
                      Preview is unavailable for this document format.
                    </p>
                  </div>
                )
              ) : (
                <p className="text-xs text-slate-400 p-8">No document attached to this record.</p>
              )}
            </div>
          </div>

          {/* Reset Action */}
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => {
                setOffer(null);
                setReference('');
                setError(null);
              }}
              className="text-xs text-indigo-600 hover:text-indigo-700 hover:underline font-semibold cursor-pointer"
            >
              Verify another reference
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
