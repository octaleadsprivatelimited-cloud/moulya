import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import {
  Home as HomeIcon,
  Building2,
  Factory,
  CheckCircle2,
  Shield,
  Cpu,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import { SYSTEM_TYPES } from '../data/solarData';

export default function Solutions() {
  return (
    <div className="bg-slate-50">
      {/* Header - Light Editorial Split */}
      <section className="border-b border-emerald-100 bg-emerald-50/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block bg-emerald-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
              Solar Solutions
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
              Engineered for Homes, Businesses & Industry
            </h1>
            <p className="mt-4 max-w-2xl text-slate-600 text-base sm:text-lg">
              From 1 kW residential rooftops under PM Surya Ghar to 500 kW+
              industrial captive plants across Telangana and Andhra Pradesh.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {[
              { label: 'Residential', val: '1–10 kW' },
              { label: 'Commercial', val: '10–100 kW' },
              { label: 'Industrial', val: '100 kW+' },
            ].map((item) => (
              <div
                key={item.label}
                className="border border-slate-200 bg-slate-50 p-4 text-center"
              >
                <span className="block text-xs font-semibold text-slate-500">
                  {item.label}
                </span>
                <span className="mt-1 block text-sm sm:text-lg font-extrabold text-emerald-900">
                  {item.val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Segments */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-8 md:grid-cols-3">
          {[
            {
              icon: HomeIcon,
              title: 'Residential Rooftop',
              range: '1 kW – 10 kW',
              desc: 'Cut home electricity bills by up to 90% with On-Grid or Hybrid systems. Eligible for up to ₹78,000 PM Surya Ghar DBT subsidy.',
              points: [
                'Elevated or flush GI mounting structures',
                'DCR-compliant Tier-1 Mono PERC / Bifacial panels',
                'Complete DISCOM net metering & subsidy filing',
              ],
            },
            {
              icon: Building2,
              title: 'Commercial & Institutional',
              range: '10 kW – 100 kW',
              desc: 'Ideal for schools, hospitals, offices, cold storages, and retail complexes with high daytime power tariffs.',
              points: [
                '40% Accelerated Depreciation tax benefit',
                '3 to 3.5 years typical payback period',
                'Remote mobile app generation monitoring',
              ],
            },
            {
              icon: Factory,
              title: 'Industrial Solar Plants',
              range: '100 kW – 1 MW+',
              desc: 'High-capacity HT/LT synchronized solar arrays for factories, mills, and warehouses across AP & TG industrial corridors.',
              points: [
                'Custom structural & wind-load engineering',
                'High-efficiency string inverters with 98.6% efficiency',
                'Dedicated O&M and preventive AMC support',
              ],
            },
          ].map((seg) => (
            <div
              key={seg.title}
              className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-7 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                  <div className="flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                    <seg.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <span className="rounded-full bg-amber-50 px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold text-amber-700 border border-amber-200">
                    {seg.range}
                  </span>
                </div>
                <h2 className="text-base sm:text-xl font-extrabold text-slate-900">
                  {seg.title}
                </h2>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {seg.desc}
                </p>
                <ul className="hidden sm:block mt-5 space-y-2.5">
                  {seg.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-900 px-3 py-3 text-xs sm:text-sm font-bold text-white hover:bg-emerald-800 transition-colors text-center"
              >
                <span>Request Quote</span>
                <ArrowRight className="h-4 w-4 text-amber-400 shrink-0" />
              </Link>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      {/* System Architectures */}
      <Reveal>
        <section className="bg-white border-y border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-8">
            System Architectures Compared
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {SYSTEM_TYPES.map((sys, idx) => (
              <div
                key={sys.id}
                className={`${
                  idx === 2 ? 'col-span-2 lg:col-span-1' : ''
                } rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-3 sm:space-y-4`}
              >
                <span className="inline-block text-[10px] sm:text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  {sys.badge}
                </span>
                <h3 className="text-base sm:text-xl font-bold text-slate-900">{sys.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 sm:line-clamp-none">{sys.idealFor}</p>
                <div className="pt-2 space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs">
                  <div className="flex flex-col sm:flex-row sm:justify-between py-1 sm:py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Battery Backup</span>
                    <span className="font-semibold text-slate-900">
                      {sys.batteryBackup}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-1 sm:py-1.5">
                    <span className="text-slate-500">Payback Period</span>
                    <span className="font-semibold text-emerald-700">
                      {sys.payback}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      {/* Hardware & AMC */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 border border-slate-200 space-y-3">
            <Cpu className="h-8 w-8 text-emerald-700" />
            <h3 className="text-lg font-bold text-slate-900">
              Tier-1 Panels & Inverters
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We exclusively deploy ALMM-listed Mono PERC & Bifacial modules
              with 25-year linear performance warranties and smart Wi-Fi enabled
              inverters.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 border border-slate-200 space-y-3">
            <Shield className="h-8 w-8 text-emerald-700" />
            <h3 className="text-lg font-bold text-slate-900">
              Safety & Earthing Standards
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every installation includes dedicated DC/AC SPD (Surge Protection
              Devices), lightning arresters, and chemical earthing pits.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 border border-slate-200 space-y-3">
            <Wrench className="h-8 w-8 text-emerald-700" />
            <h3 className="text-lg font-bold text-slate-900">
              Annual Maintenance (AMC)
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Scheduled panel cleaning, thermal inspection, torque checks, and
              inverter firmware updates to keep generation at peak efficiency.
            </p>
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  );
}
