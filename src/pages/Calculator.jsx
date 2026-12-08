import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { usePageContent } from '../hooks/usePageContent';
import { Calculator as CalcIcon, Leaf, IndianRupee, Sun, ArrowRight } from 'lucide-react';

export default function Calculator() {
  const pageContent = usePageContent('calculator');
  const [state, setState] = useState('Telangana');
  const [monthlyBill, setMonthlyBill] = useState(5000);
  const [customerType, setCustomerType] = useState('Residential');

  const recommendedKw = Math.max(1, Math.min(50, Math.round(monthlyBill / 1000)));
  const roofArea = recommendedKw * 95;
  const estCost = recommendedKw * 58000;
  const subsidy =
    customerType === 'Residential'
      ? recommendedKw === 1
        ? 30000
        : recommendedKw === 2
        ? 60000
        : 78000
      : 0;
  const netCost = Math.max(0, estCost - subsidy);
  const annualGeneration = recommendedKw * 1440;
  const tariff = customerType === 'Residential' ? 7.5 : 9.0;
  const annualSavings = Math.round(annualGeneration * tariff);
  const paybackYears = (netCost / annualSavings).toFixed(1);
  const lifetimeSavings = annualSavings * 25 - netCost;
  const co2Tons = ((annualGeneration * 25 * 0.82) / 1000).toFixed(1);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header - Dark Emerald to Calculator Photo Banner */}
      <section
        className="relative overflow-hidden bg-emerald-950 text-white py-14"
        style={{
          backgroundImage: `url("${pageContent.heroImage}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/85 to-emerald-950/35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            {pageContent.heroTitle}
          </h1>
          <p className="mt-2 text-emerald-100 text-base sm:text-lg">
            Calculate your savings instantly — calibrated for {state} DISCOM
            tariffs.
          </p>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <CalcIcon className="h-6 w-6 text-emerald-700" />
              <h2 className="text-xl font-bold text-slate-900">Your Details</h2>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                State
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['Telangana', 'Andhra Pradesh'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setState(st)}
                    className={`rounded-xl py-2.5 text-sm font-semibold border transition-all cursor-pointer ${
                      state === st
                        ? 'bg-emerald-900 text-white border-emerald-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Connection Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['Residential', 'Commercial'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setCustomerType(type)}
                    className={`rounded-xl py-2.5 text-sm font-semibold border transition-all cursor-pointer ${
                      customerType === type
                        ? 'bg-emerald-900 text-white border-emerald-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span className="text-slate-700">Average Monthly Bill</span>
                <span className="text-lg font-extrabold text-emerald-900">
                  ₹{monthlyBill.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="30000"
                step="500"
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>₹1,000</span>
                <span>₹15,000</span>
                <span>₹30,000</span>
              </div>
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 leading-relaxed">
              <strong>Note:</strong> Estimates are based on average {state}{' '}
              solar irradiance (~4.8 kWh/m²/day) and prevailing DISCOM tariffs.
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
                <span className="text-xs font-semibold text-slate-500">
                  Recommended Capacity
                </span>
                <p className="mt-1 text-3xl font-extrabold text-emerald-950">
                  {recommendedKw} kW
                </p>
                <span className="text-xs text-slate-500">
                  Needs ~{roofArea} sq. ft. roof
                </span>
              </div>

              <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
                <span className="text-xs font-semibold text-slate-500">
                  PM Surya Ghar Subsidy
                </span>
                <p className="mt-1 text-3xl font-extrabold text-amber-600">
                  ₹{subsidy.toLocaleString('en-IN')}
                </p>
                <span className="text-xs text-slate-500">
                  {customerType === 'Residential'
                    ? 'Direct DBT to Bank'
                    : 'Tax Depreciation Eligible'}
                </span>
              </div>

              <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
                <span className="text-xs font-semibold text-slate-500">
                  Payback Period
                </span>
                <p className="mt-1 text-3xl font-extrabold text-emerald-700">
                  {paybackYears} Yrs
                </p>
                <span className="text-xs text-slate-500">
                  25-Year Panel Warranty
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-950 text-white p-7 shadow-lg space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-800 pb-5">
                <div>
                  <span className="text-xs uppercase tracking-wider text-emerald-300 font-bold">
                    25-Year Net Profit
                  </span>
                  <p className="text-3xl sm:text-4xl font-extrabold text-amber-400 mt-1">
                    ₹{lifetimeSavings.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-emerald-300 block">
                    Est. Net Investment
                  </span>
                  <span className="text-xl font-bold">
                    ₹{netCost.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2.5">
                  <Sun className="h-5 w-5 text-amber-400 shrink-0" />
                  <div>
                    <span className="block text-xs text-emerald-300">
                      Annual Generation
                    </span>
                    <strong>{annualGeneration.toLocaleString('en-IN')} kWh</strong>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <IndianRupee className="h-5 w-5 text-amber-400 shrink-0" />
                  <div>
                    <span className="block text-xs text-emerald-300">
                      Annual Savings
                    </span>
                    <strong>₹{annualSavings.toLocaleString('en-IN')}</strong>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Leaf className="h-5 w-5 text-emerald-400 shrink-0" />
                  <div>
                    <span className="block text-xs text-emerald-300">
                      CO₂ Offset (25 Yrs)
                    </span>
                    <strong>{co2Tons} Tonnes</strong>
                  </div>
                </div>
              </div>

              <Link
                to="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 py-3.5 text-sm font-bold text-emerald-950 hover:bg-amber-300 transition-colors"
              >
                Book Free Site Survey for {recommendedKw} kW System
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  );
}
