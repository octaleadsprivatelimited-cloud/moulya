import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Sun,
  Star,
  MapPin,
  Calculator,
  ClipboardCheck,
  Wrench,
  IndianRupee,
  Award,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  TRUST_METRICS,
  SYSTEM_TYPES,
  PROJECTS,
  TESTIMONIALS,
} from '../data/solarData';

export default function Home() {
  const [monthlyBill, setMonthlyBill] = useState(4000);
  const [activeSystem, setActiveSystem] = useState('on-grid');
  const [activeStory, setActiveStory] = useState(0);
  const currentStory = TESTIMONIALS[activeStory] || TESTIMONIALS[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStory((s) => (s + 1) % TESTIMONIALS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Quick estimator math
  const recommendedKw = Math.max(1, Math.min(10, Math.round(monthlyBill / 1000)));
  const subsidy =
    recommendedKw === 1 ? 30000 : recommendedKw === 2 ? 60000 : 78000;
  const annualSavings = recommendedKw * 1440 * 7.5; // ~1440 units/kW/yr @ ₹7.5/unit

  const selectedSystem =
    SYSTEM_TYPES.find((s) => s.id === activeSystem) || SYSTEM_TYPES[0];

  return (
    <div>
      {/* Asymmetric Hero with Interactive Quick Estimator */}
      <section className="relative overflow-hidden bg-emerald-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(245,158,11,0.16),_transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-700/80 bg-emerald-900/60 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
                <ShieldCheck className="h-4 w-4 text-amber-400" />
                MNRE Certified • PM Surya Ghar Approved Vendor
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-[1.15]">
                {(() => {
                  const parts = [
                    { text: 'Cut Your Power Bills by ', highlight: false },
                    { text: 'Up to 90%', highlight: true },
                    { text: ' with Rooftop Solar', highlight: false },
                  ];
                  let charIndex = 0;
                  return parts.map((part, pIdx) => (
                    <span
                      key={pIdx}
                      className={
                        part.highlight
                          ? 'text-amber-400 whitespace-nowrap inline-block'
                          : ''
                      }
                    >
                      {part.text.split('').map((char, cIdx) => {
                        const delay = charIndex++ * 0.025;
                        return (
                          <span
                            key={cIdx}
                            className="animate-letter"
                            style={{ animationDelay: `${delay}s` }}
                          >
                            {char === ' ' ? '\u00A0' : char}
                          </span>
                        );
                      })}
                    </span>
                  ));
                })()}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                {(() => {
                  const subParts = [
                    { text: 'Trusted solar installation across all districts of ', bold: false },
                    { text: 'Telangana', bold: true, color: 'text-white' },
                    { text: ' and ', bold: false },
                    { text: 'Andhra Pradesh', bold: true, color: 'text-white' },
                    { text: '. Claim up to ', bold: false },
                    { text: '₹78,000', bold: true, color: 'text-amber-300' },
                    { text: ' government subsidy with hassle-free DISCOM net metering and a 25-year performance warranty.', bold: false },
                  ];
                  let subIdx = 0;
                  return subParts.map((part, pIdx) => (
                    <span
                      key={pIdx}
                      className={part.bold ? `font-bold ${part.color} whitespace-nowrap` : ''}
                    >
                      {part.text.split('').map((char, cIdx) => {
                        const delay = 0.8 + subIdx++ * 0.008;
                        return (
                          <span
                            key={cIdx}
                            className="animate-letter"
                            style={{ animationDelay: `${delay}s` }}
                          >
                            {char === ' ' ? '\u00A0' : char}
                          </span>
                        );
                      })}
                    </span>
                  ));
                })()}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-emerald-950 shadow-lg hover:bg-amber-300 transition-all"
                >
                  Book Free Site Survey
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/subsidy"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-700 bg-emerald-900/50 px-6 py-3.5 text-sm font-semibold text-white hover:bg-emerald-900 transition-all"
                >
                  Explore ₹78,000 Subsidy
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-400" />
                  Free Site Survey & Shadow Analysis
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-400" />
                  End-to-End DISCOM Approvals
                </span>
              </div>
            </div>

            {/* Right Interactive Quick Estimator */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-emerald-800 bg-white p-6 sm:p-7 text-slate-900 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-lg font-bold text-emerald-950">
                      Instant Solar Estimator
                    </h2>
                    <p className="text-xs text-slate-500">
                      Slide your average monthly electricity bill
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <Calculator className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="flex items-center justify-between text-sm font-semibold mb-2">
                      <span className="text-slate-700">Monthly Power Bill</span>
                      <span className="text-lg font-extrabold text-emerald-900">
                        ₹{monthlyBill.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1000"
                      max="15000"
                      step="500"
                      value={monthlyBill}
                      onChange={(e) => setMonthlyBill(Number(e.target.value))}
                      className="w-full accent-emerald-700 cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                      <span>₹1,000</span>
                      <span>₹8,000</span>
                      <span>₹15,000+</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                      <span className="block text-[11px] font-medium text-slate-500">
                        Recommended Size
                      </span>
                      <span className="mt-1 block text-xl font-extrabold text-emerald-950">
                        {recommendedKw} kW
                      </span>
                    </div>
                    <div className="rounded-xl bg-amber-50 p-3.5 border border-amber-100">
                      <span className="block text-[11px] font-medium text-amber-800">
                        PM Surya Ghar Subsidy
                      </span>
                      <span className="mt-1 block text-xl font-extrabold text-amber-700">
                        ₹{subsidy.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-emerald-950 p-4 text-white flex items-center justify-between">
                    <div>
                      <span className="block text-xs text-emerald-200">
                        Est. Annual Savings
                      </span>
                      <span className="text-xl font-extrabold text-amber-400">
                        ₹{annualSavings.toLocaleString('en-IN')} / yr
                      </span>
                    </div>
                    <Link
                      to="/calculator"
                      className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                    >
                      Full ROI →
                    </Link>
                  </div>

                  <Link
                    to="/contact"
                    className="block w-full rounded-xl bg-emerald-900 py-3 text-center text-sm font-bold text-white hover:bg-emerald-800 transition-colors"
                  >
                    Get Exact Quote for {recommendedKw} kW
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Metrics Strip - Sharp-Edged Cards */}
      <section className="relative z-10 -mt-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {TRUST_METRICS.map((item, idx) => {
            const icons = [ShieldCheck, IndianRupee, Award, Star];
            const Icon = icons[idx] || ShieldCheck;
            return (
              <Reveal key={item.label} delay={idx * 100}>
                <div className="group h-full rounded-none border border-slate-200 border-t-4 border-t-amber-400 bg-white p-6 shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-t-emerald-700 hover:shadow-xl">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      {item.label}
                    </p>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-emerald-950 text-amber-400 transition-colors group-hover:bg-amber-400 group-hover:text-emerald-950">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {item.sub}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Interactive System Comparison */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Tailored Solar Architecture
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-slate-900">
              Choose the Right Solar System
            </h2>
          </div>
          <div className="inline-flex rounded-xl bg-slate-200/70 p-1">
            {SYSTEM_TYPES.map((sys) => (
              <button
                key={sys.id}
                type="button"
                onClick={() => setActiveSystem(sys.id)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  activeSystem === sys.id
                    ? 'bg-white text-emerald-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sys.name.replace(' Solar System', '')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200">
              {selectedSystem.badge}
            </span>
            <h3 className="text-2xl font-extrabold text-slate-900">
              {selectedSystem.name}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {selectedSystem.idealFor}
            </p>
            <ul className="space-y-3 pt-2">
              {selectedSystem.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Link
                to="/solutions"
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-emerald-950"
              >
                Compare all technical specifications
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl bg-slate-50 p-6 border border-slate-100 space-y-4">
            <div className="space-y-4">
              <div className="flex justify-between border-b border-slate-200 pb-3 text-sm">
                <span className="text-slate-500">PM Surya Ghar Subsidy</span>
                <span className="font-bold text-slate-900">
                  {selectedSystem.subsidyEligible ? 'Eligible (Up to ₹78,000)' : 'Not Applicable'}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-3 text-sm">
                <span className="text-slate-500">Battery Backup</span>
                <span className="font-bold text-slate-900">
                  {selectedSystem.batteryBackup}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Typical Payback</span>
                <span className="font-bold text-emerald-700">
                  {selectedSystem.payback}
                </span>
              </div>
            </div>
            <Link
              to="/contact"
              className="w-full rounded-xl bg-emerald-900 py-3 text-center text-sm font-bold text-white hover:bg-emerald-800 transition-colors"
            >
              Request {selectedSystem.name} Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 4-Step Turnkey Process - Split Timeline Layout */}
      <section className="bg-slate-900 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            {/* Left Intro Column */}
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
              <span className="inline-block border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
                Zero-Hassle Execution
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                From Roof Survey to Subsidy in{' '}
                <span className="text-amber-400">4 Clear Steps</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                We handle every technical, structural, and government portal
                formality—so you go solar without chasing DISCOM approvals.
              </p>
              <div className="border-l-2 border-amber-400 pl-4 py-1 text-xs text-slate-300">
                <strong className="block text-white text-sm">
                  ~30 Days Turnkey Commissioning
                </strong>
                Covering all districts of Telangana & Andhra Pradesh
              </div>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 hover:bg-amber-300 transition-colors"
                >
                  Start Step 01: Free Survey
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Step Cards */}
            <div className="lg:col-span-7 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
              {[
                {
                  icon: ClipboardCheck,
                  step: '01',
                  title: 'Free Site Survey',
                  desc: 'Our engineer visits your home or facility in AP/Telangana for 3D shadow & load analysis.',
                },
                {
                  icon: Sun,
                  step: '02',
                  title: 'Custom Design & Portal',
                  desc: 'We register your application on the PM Surya Ghar portal and finalize Tier-1 panel layout.',
                },
                {
                  icon: Wrench,
                  step: '03',
                  title: 'Certified Installation',
                  desc: 'Weatherproof, cyclone-rated mounting with neat DC/AC cabling and proper earthing.',
                },
                {
                  icon: IndianRupee,
                  step: '04',
                  title: 'Net Metering & DBT',
                  desc: 'DISCOM inspection, bi-directional meter setup, and ₹78,000 subsidy credited to your bank.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="group flex flex-col sm:flex-row items-start gap-5 border border-slate-800 border-l-4 border-l-amber-400/70 bg-slate-800/60 p-6 shadow-md transition-all duration-200 hover:border-l-amber-400 hover:bg-slate-800"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-emerald-950 border border-slate-700 text-amber-400 transition-colors group-hover:bg-amber-400 group-hover:text-emerald-950">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Proven Track Record
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-slate-900">
              Recent Installations Across AP & Telangana
            </h2>
          </div>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-emerald-950"
          >
            View all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3">
          {PROJECTS.slice(0, 3).map((proj, idx) => (
            <div
              key={proj.id}
              className={`${
                idx === 2 ? 'col-span-2 md:col-span-1' : ''
              } rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-xs font-semibold mb-2 sm:mb-3">
                  <span className="rounded-full bg-emerald-50 px-2 sm:px-2.5 py-0.5 sm:py-1 text-emerald-800">
                    {proj.category}
                  </span>
                  <span className="text-amber-600 font-bold">{proj.capacity}</span>
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-slate-900 leading-snug">{proj.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-[11px] sm:text-xs text-slate-500">
                  <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{proj.location}, {proj.state}</span>
                </p>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {proj.description}
                </p>
              </div>
              <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] sm:text-xs font-semibold">
                <span className="text-emerald-700">{proj.savings}</span>
                <span className="text-slate-500">{proj.subsidy}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Stories - Spotlight Carousel */}
      <section className="bg-slate-50 border-y border-slate-200 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            {/* Left Controls & Rating */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="inline-block bg-emerald-900 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-400">
                  Customer Stories
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                  Real Savings Across AP & Telangana
                </h2>
              </div>

              <div className="flex items-center gap-3 border-l-4 border-amber-400 bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-extrabold text-slate-900">
                  4.8 / 5.0
                </span>
                <span className="text-xs text-slate-500">(200+ Reviews)</span>
              </div>

              {/* Story Selector & Arrows */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1.5">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setActiveStory(idx)}
                      aria-label={`View story from ${t.name}`}
                      className={`h-2.5 transition-all cursor-pointer ${
                        activeStory === idx
                          ? 'w-8 bg-emerald-900'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStory((s) =>
                        s === 0 ? TESTIMONIALS.length - 1 : s - 1
                      )
                    }
                    aria-label="Previous customer story"
                    className="flex h-10 w-10 items-center justify-center border border-slate-300 bg-white text-slate-700 hover:border-emerald-900 hover:bg-emerald-900 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStory((s) => (s + 1) % TESTIMONIALS.length)
                    }
                    aria-label="Next customer story"
                    className="flex h-10 w-10 items-center justify-center border border-slate-300 bg-white text-slate-700 hover:border-emerald-900 hover:bg-emerald-900 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Spotlight Card */}
            <div className="lg:col-span-7">
              <div className="border-t-4 border-t-amber-400 bg-emerald-950 p-8 sm:p-10 text-white shadow-xl">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="bg-amber-400 px-3 py-1 text-xs font-extrabold text-emerald-950">
                    {currentStory.system}
                  </span>
                  <span className="text-xs font-bold tracking-widest text-emerald-300">
                    0{activeStory + 1} / 0{TESTIMONIALS.length}
                  </span>
                </div>

                <blockquote className="text-lg sm:text-xl font-medium leading-relaxed text-slate-100">
                  “{currentStory.quote}”
                </blockquote>

                <div className="mt-8 pt-6 border-t border-emerald-800/80 flex items-center justify-between">
                  <div>
                    <p className="text-base font-bold text-white">
                      {currentStory.name}
                    </p>
                    <p className="text-xs text-emerald-300">
                      {currentStory.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA - Split Architectural Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 bg-white shadow-xl">
          {/* Left Content */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
                <Zap className="h-3.5 w-3.5 text-amber-600" />
                Zero-Obligation Consultation
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Ready to Switch to Clean,{' '}
                <span className="text-emerald-800">Zero-Bill Solar?</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Book a free site survey anywhere in Telangana or Andhra Pradesh.
                Our engineers will size your system and handle your PM Surya
                Ghar subsidy from start to finish.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Free 3D Shadow Analysis
              </span>
              <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Up to ₹78,000 DBT Subsidy
              </span>
              <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                25-Year Warranty
              </span>
            </div>
          </div>

          {/* Right Action Panel */}
          <div className="lg:col-span-5 bg-emerald-950 p-8 sm:p-12 flex flex-col justify-center space-y-4 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Take the First Step
            </p>
            <Link
              to="/contact"
              className="flex items-center justify-between bg-amber-400 px-6 py-4 text-sm font-bold text-emerald-950 hover:bg-amber-300 transition-colors"
            >
              <span>Schedule Free Site Survey</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/calculator"
              className="flex items-center justify-between border border-emerald-700 bg-emerald-900/50 px-6 py-4 text-sm font-semibold text-white hover:bg-emerald-900 transition-colors"
            >
              <span>Calculate My Savings</span>
              <Calculator className="h-4 w-4 text-amber-400" />
            </Link>
            <p className="text-xs text-emerald-300 pt-1">
              Prefer a quick call? Dial{' '}
              <a
                href="tel:+919700045000"
                className="font-bold text-white underline hover:text-amber-400"
              >
                +91 97000 45000
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
