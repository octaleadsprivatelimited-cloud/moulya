import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { CheckCircle2, FileText, IndianRupee, ArrowRight, ShieldCheck } from 'lucide-react';
import { SUBSIDY_SLABS } from '../data/solarData';

const DOCUMENTS = [
  'Latest Electricity Bill (TGSPDCL / TGNPDCL / APCPDCL / APEPDCL / APSPDCL)',
  'Aadhaar Card of the Electricity Connection Holder',
  'Bank Passbook / Cancelled Cheque (for Direct Benefit Transfer)',
  'Property Tax Receipt or Ownership Proof',
  'Passport-size Photograph',
];

export default function Subsidy() {
  const [checkedDocs, setCheckedDocs] = useState([]);

  const toggleDoc = (doc) => {
    setCheckedDocs((prev) =>
      prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]
    );
  };

  return (
    <div className="bg-slate-50">
      {/* Header - Centered Dark Slate Banner */}
      <section className="border-b border-slate-800 bg-slate-900 py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-400 px-3.5 py-1 text-xs font-extrabold text-emerald-950 mb-4">
            <ShieldCheck className="h-4 w-4" />
            Government of India • MNRE Scheme
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            PM Surya Ghar: Muft Bijli Yojana
          </h1>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Get up to <strong className="text-amber-400">₹78,000</strong>{' '}
            direct bank subsidy on residential rooftop solar in Telangana and
            Andhra Pradesh. Moulya Solar is an official MNRE-approved vendor.
          </p>
        </div>
      </section>

      {/* Subsidy Slabs */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
          Official Subsidy Structure
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
          {SUBSIDY_SLABS.map((slab, idx) => (
            <div
              key={slab.capacity}
              className={`rounded-2xl p-4 sm:p-7 border shadow-sm ${
                idx === 2
                  ? 'bg-emerald-900 text-white border-emerald-800'
                  : 'bg-white text-slate-900 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2 sm:mb-4">
                <span
                  className={`text-xs sm:text-sm font-bold uppercase tracking-wider ${
                    idx === 2 ? 'text-amber-300' : 'text-emerald-700'
                  }`}
                >
                  {slab.capacity}
                </span>
                <IndianRupee
                  className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 ${
                    idx === 2 ? 'text-amber-400' : 'text-emerald-700'
                  }`}
                />
              </div>
              <p className="text-xl sm:text-3xl font-extrabold mb-3 sm:mb-4">{slab.subsidy}</p>
              <div
                className={`space-y-1.5 sm:space-y-2 text-xs sm:text-sm pt-3 sm:pt-4 border-t ${
                  idx === 2 ? 'border-emerald-800 text-emerald-100' : 'border-slate-100 text-slate-600'
                }`}
              >
                <p>Ideal Monthly Bill: <strong>{slab.monthlyBill}</strong></p>
                <p>Shadow-Free Roof: <strong>{slab.roofArea}</strong></p>
                <p>Est. Generation: <strong>{slab.annualGeneration}</strong></p>
              </div>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      {/* Interactive Document Checklist & Eligibility */}
      <Reveal>
        <section className="bg-white border-y border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
              Required Documents Checklist
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Check off the documents you have ready. Our team handles the
              entire online portal upload and DISCOM coordination.
            </p>
            <div className="space-y-3">
              {DOCUMENTS.map((doc) => {
                const checked = checkedDocs.includes(doc);
                return (
                  <button
                    key={doc}
                    type="button"
                    onClick={() => toggleDoc(doc)}
                    className={`w-full flex items-start gap-3 rounded-xl border p-4 text-left text-sm transition-all cursor-pointer ${
                      checked
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 mt-0.5 ${
                        checked ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                    />
                    <span>{doc}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-xs font-semibold text-emerald-700">
              {checkedDocs.length} of {DOCUMENTS.length} documents ready
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-7 space-y-5">
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-emerald-800" />
              <h3 className="text-xl font-extrabold text-slate-900">
                How Moulya Solar Secures Your Subsidy
              </h3>
            </div>
            <ol className="space-y-4 text-sm text-slate-700">
              <li>
                <strong className="text-slate-900">1. National Portal Registration:</strong>{' '}
                We register your consumer number on <em>pmsuryaghar.gov.in</em> and
                obtain DISCOM technical feasibility.
              </li>
              <li>
                <strong className="text-slate-900">2. DCR Panel Installation:</strong>{' '}
                We install MNRE-approved Domestic Content Requirement (DCR)
                panels—mandatory for subsidy eligibility.
              </li>
              <li>
                <strong className="text-slate-900">3. Net Meter & Inspection:</strong>{' '}
                DISCOM engineers inspect the plant and install the bi-directional
                net meter.
              </li>
              <li>
                <strong className="text-slate-900">4. Direct Bank Transfer (DBT):</strong>{' '}
                Within ~30 days of commissioning, ₹30,000–₹78,000 is credited
                directly to your bank account.
              </li>
            </ol>
            <a
              href={`https://wa.me/919700045000?text=${encodeURIComponent(
                `Hello Moulya Solar, I want to apply for the PM Surya Ghar Yojana subsidy.\n\nDocuments Ready (${checkedDocs.length}/${DOCUMENTS.length}):\n${
                  checkedDocs.length > 0
                    ? checkedDocs.map((d) => `✅ ${d}`).join('\n')
                    : '• None selected yet (need guidance)'
                }`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-emerald-800 transition-colors text-center"
            >
              <span>Apply for PM Surya Ghar</span>
              <ArrowRight className="h-4 w-4 text-amber-400 shrink-0" />
            </a>
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  );
}
