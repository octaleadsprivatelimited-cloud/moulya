import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import {
  ShieldCheck,
  Award,
  MapPin,
  Users,
  Target,
  Eye,
  Wrench,
  FileCheck,
  Zap,
  Headphones,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO, SERVICE_AREAS } from '../data/solarData';

export default function About() {
  return (
    <div className="bg-slate-50">
      {/* Header - Split Dark Emerald & Amber Stat Grid */}
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block bg-amber-400 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-950">
              About Moulya Solar • ECIL, Hyderabad
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Powering Telangana & Andhra Pradesh with Clean Solar
            </h1>
            <p className="max-w-2xl text-emerald-100 text-base sm:text-lg">
              Headquartered in ECIL, Hyderabad, {COMPANY_INFO.name} is an
              MNRE-certified & PM Surya Ghar approved solar EPC company committed
              to transparent pricing and 25-year reliability.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              { val: '4.8 / 5.0', label: 'Customer Rating' },
              { val: '200+', label: 'Verified Reviews' },
              { val: '25 Years', label: 'Panel Warranty' },
              { val: 'AP & TG', label: 'All Districts Served' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="border border-emerald-700/70 bg-emerald-950/60 p-5"
              >
                <span className="block text-2xl font-extrabold text-amber-400">
                  {stat.val}
                </span>
                <span className="mt-1 block text-xs text-emerald-200">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-8 md:grid-cols-3">
          <div className="border border-slate-200 bg-white p-4 sm:p-6 space-y-2 sm:space-y-3">
            <ShieldCheck className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-700" />
            <h2 className="text-sm sm:text-lg font-bold text-slate-900">
              MNRE & PM Surya Ghar Approved
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Authorized vendor for residential rooftop solar subsidies across
              TGSPDCL, TGNPDCL, APCPDCL, APEPDCL, and APSPDCL.
            </p>
          </div>
          <div className="border border-slate-200 bg-white p-4 sm:p-6 space-y-2 sm:space-y-3">
            <Award className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-700" />
            <h2 className="text-sm sm:text-lg font-bold text-slate-900">
              4.8★ Rated Service
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Backed by 200+ verified customer reviews for neat installation,
              timely net-metering, and responsive post-installation support.
            </p>
          </div>
          <div className="col-span-2 md:col-span-1 border border-slate-200 bg-white p-4 sm:p-6 space-y-2 sm:space-y-3">
            <Users className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-700" />
            <h2 className="text-sm sm:text-lg font-bold text-slate-900">
              Multilingual Support
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our engineers and customer support team assist you fluently in
              English, Telugu, and Hindi.
            </p>
          </div>
        </div>
      </section>
      </Reveal>

      {/* Service Coverage */}
      <Reveal>
        <section className="bg-white border-y border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
            Districts We Serve
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-8">
            {Object.entries(SERVICE_AREAS).map(([state, cities]) => (
              <div
                key={state}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6"
              >
                <h3 className="text-sm sm:text-lg font-bold text-emerald-900 mb-3 sm:mb-4 flex items-center gap-1.5 sm:gap-2">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500 shrink-0" />
                  {state}
                </h3>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {cities.map((city) => (
                    <span
                      key={city}
                      className="rounded-lg bg-white px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-slate-700 border border-slate-200"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      {/* Mission & Vision - High-Contrast Dark Emerald Band */}
      <Reveal>
        <section className="bg-emerald-950 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-8">
            <div className="border border-emerald-800 border-t-4 border-t-amber-400 bg-emerald-900/50 p-4 sm:p-8 space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2 sm:gap-3">
                <Target className="h-5 w-5 sm:h-6 sm:w-6 text-amber-400 shrink-0" />
                <h2 className="text-base sm:text-xl font-extrabold text-white">
                  Our Mission
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                To make clean, reliable rooftop solar accessible to every home and
                business in Telangana and Andhra Pradesh through honest sizing,
                Tier-1 ALMM-approved hardware, and zero-hassle PM Surya Ghar
                subsidy execution.
              </p>
            </div>

            <div className="border border-emerald-800 border-t-4 border-t-emerald-400 bg-emerald-900/50 p-4 sm:p-8 space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2 sm:gap-3">
                <Eye className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-300 shrink-0" />
                <h2 className="text-base sm:text-xl font-extrabold text-white">
                  Our Vision
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                To be the most trusted regional solar EPC partner in South
                India—known for 25-year plant durability, transparent pricing, and
                measurable electricity bill savings.
              </p>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* Engineering & Service Pillars - Warm Amber-Tinted Split */}
      <Reveal>
        <section className="bg-amber-50/50 border-t border-amber-200/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            {/* Left Sticky Summary */}
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
              <span className="inline-block bg-emerald-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
                The Moulya Standard
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                Why Homeowners & Businesses Choose Us
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every installation follows strict MNRE and DISCOM engineering
                guidelines—ensuring maximum generation, electrical safety, and
                25-year structural durability.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-emerald-900 px-6 py-3.5 text-sm font-bold text-white hover:bg-emerald-800 transition-colors"
                >
                  Book Free Site Survey
                  <ArrowRight className="h-4 w-4 text-amber-400" />
                </Link>
              </div>
            </div>

            {/* Right Numbered Rows */}
            <div className="lg:col-span-7 grid grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-0 lg:divide-y divide-slate-200 lg:border border-slate-200 lg:bg-white">
              {[
                {
                  num: '01',
                  icon: Wrench,
                  title: 'In-House Engineering',
                  desc: 'No subcontracted guesswork—our trained engineers handle 3D shadow analysis, cabling, and earthing.',
                },
                {
                  num: '02',
                  icon: FileCheck,
                  title: 'DISCOM & Portal Experts',
                  desc: 'End-to-end handling of TGSPDCL, TGNPDCL, APCPDCL, APEPDCL, and APSPDCL net-metering approvals.',
                },
                {
                  num: '03',
                  icon: Zap,
                  title: 'Cyclone-Rated Mounts',
                  desc: 'Hot-dip galvanized structures engineered for coastal AP winds and Telangana summer heat.',
                },
                {
                  num: '04',
                  icon: Headphones,
                  title: 'Dedicated Support',
                  desc: 'Responsive post-installation monitoring, warranty assistance, and preventive AMC plans.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="flex flex-col sm:flex-row items-start gap-3 sm:gap-5 border border-slate-200 lg:border-0 bg-white p-4 sm:p-6 transition-colors hover:bg-emerald-50/40"
                >
                  <span className="text-2xl font-extrabold text-amber-500 tabular-nums shrink-0">
                    {item.num}
                  </span>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <item.icon className="h-4 w-4 text-emerald-800" />
                      <h3 className="text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  );
}
