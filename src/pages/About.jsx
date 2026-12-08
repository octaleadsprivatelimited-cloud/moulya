import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { usePageContent } from '../hooks/usePageContent';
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
  const pageContent = usePageContent('about');
  return (
    <div className="bg-slate-50">
      {/* Header - Dark Emerald to Solar Rooftop Photo Banner */}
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
            {pageContent.heroSubtitle}
          </p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            <div className="rounded-none border border-emerald-700/80 border-l-4 border-l-amber-400 bg-emerald-900/70 p-6 sm:p-8 space-y-3 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-none bg-amber-400 text-emerald-950 shrink-0">
                  <Target className="h-5 w-5" />
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  Our Mission
                </h2>
              </div>
              <p className="text-sm text-emerald-100 leading-relaxed">
                To make clean, reliable rooftop solar accessible to every home and
                business in Telangana and Andhra Pradesh through honest sizing,
                Tier-1 ALMM-approved hardware, and zero-hassle PM Surya Ghar
                subsidy execution.
              </p>
            </div>

            <div className="rounded-none border border-emerald-700/80 border-l-4 border-l-emerald-400 bg-emerald-900/70 p-6 sm:p-8 space-y-3 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-none bg-emerald-400 text-emerald-950 shrink-0">
                  <Eye className="h-5 w-5" />
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  Our Vision
                </h2>
              </div>
              <p className="text-sm text-emerald-100 leading-relaxed">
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
