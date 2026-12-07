import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Home as HomeIcon, Building2, Factory, Shield, Cpu, Wrench } from 'lucide-react';
import Reveal from '../components/Reveal';
import { SYSTEM_TYPES } from '../data/solarData';

const SEGMENTS = [
  {
    icon: HomeIcon,
    title: 'Residential Rooftop',
    range: '1 kW – 10 kW',
    img: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80',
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
    img: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=600&q=80',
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
    img: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=600&q=80',
    desc: 'High-capacity HT/LT synchronized solar arrays for factories, mills, and warehouses across AP & TG industrial corridors.',
    points: [
      'Custom structural & wind-load engineering',
      'High-efficiency string inverters with 98.6% efficiency',
      'Dedicated O&M and preventive AMC support',
    ],
  },
];

export default function Solutions() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header - Dark Emerald to Solar Photo Banner */}
      <section
        className="relative overflow-hidden bg-emerald-950 text-white py-14"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/85 to-emerald-950/35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold">
            Solar Solutions
          </h1>
          <p className="mt-2 max-w-xl text-emerald-100 text-base sm:text-lg">
            Choose the right solar system for your needs across Telangana &
            Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Segments Grid (2x2 on Mobile, 3-col on Desktop) */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-8 md:grid-cols-3">
            {SEGMENTS.map((seg, idx) => (
              <div
                key={seg.title}
                className={`${
                  idx === 2 ? 'col-span-2 md:col-span-1' : ''
                } overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between`}
              >
                <div>
                  <img
                    src={seg.img}
                    alt={seg.title}
                    className="h-28 sm:h-40 w-full object-cover"
                  />
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 sm:mb-3">
                      <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                        <seg.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <span className="rounded-full bg-amber-50 px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold text-amber-700 border border-amber-200">
                        {seg.range}
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-xl font-extrabold text-slate-900">
                      {seg.title}
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {seg.desc}
                    </p>
                    <ul className="hidden sm:block mt-4 space-y-2">
                      {seg.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                  <Link
                    to="/contact"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-900 px-3 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white hover:bg-emerald-800 transition-colors text-center"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-4 w-4 text-amber-400 shrink-0" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* System Architectures Compared */}
      <Reveal>
        <section className="bg-white border-y border-slate-200 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                System Types
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
                System Architectures Compared
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {SYSTEM_TYPES.map((sys, idx) => (
                <div
                  key={sys.id}
                  className={`${
                    idx === 2 ? 'col-span-2 lg:col-span-1' : ''
                  } rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6 space-y-3 sm:space-y-4 hover:border-emerald-600 hover:bg-white transition-all`}
                >
                  <span className="inline-block rounded-full bg-emerald-900 px-2.5 py-0.5 text-[10px] sm:text-xs font-bold text-amber-400">
                    {sys.badge}
                  </span>
                  <h3 className="text-base sm:text-xl font-bold text-slate-900">{sys.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 sm:line-clamp-none">{sys.idealFor}</p>
                  <div className="pt-2 space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs">
                    <div className="flex flex-col sm:flex-row sm:justify-between py-1 sm:py-1.5 border-b border-slate-200">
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
        <section className="bg-slate-50 border-t border-slate-200 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-2 sm:space-y-3">
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-emerald-900 text-amber-400">
                  <Cpu className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-slate-900">
                  Tier-1 Panels & Inverters
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  We exclusively deploy ALMM-listed Mono PERC & Bifacial modules
                  with 25-year linear performance warranties and smart Wi-Fi enabled
                  inverters.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-2 sm:space-y-3">
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-emerald-900 text-amber-400">
                  <Shield className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-slate-900">
                  Safety & Earthing Standards
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Every installation includes dedicated DC/AC SPD (Surge Protection
                  Devices), lightning arresters, and chemical earthing pits.
                </p>
              </div>
              <div className="col-span-2 md:col-span-1 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-2 sm:space-y-3">
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-emerald-900 text-amber-400">
                  <Wrench className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-slate-900">
                  Annual Maintenance (AMC)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Scheduled panel cleaning, thermal inspection, torque checks, and
                  inverter firmware updates to keep generation at peak efficiency.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
