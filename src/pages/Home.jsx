import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { usePageContent } from '../hooks/usePageContent';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Sun,
  Play,
  Leaf,
  Home as HomeIcon,
  Building2,
  Factory,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Users,
  Award,
  ClipboardCheck,
  Wrench,
  IndianRupee,
  Star,
  X,
} from 'lucide-react';
import { PROJECTS, TESTIMONIALS } from '../data/solarData';

export default function Home() {
  const pageContent = usePageContent('home');
  const [monthlyBill, setMonthlyBill] = useState(4000);
  const [projectOffset, setProjectOffset] = useState(0);
  const [activeStory, setActiveStory] = useState(0);
  const [activeSolutionTab, setActiveSolutionTab] = useState(0);
  const [showSubsidyPopup, setShowSubsidyPopup] = useState(() => {
    try {
      const count = Number(sessionStorage.getItem('moulya_subsidy_popup_count') || '0');
      if (count < 2) {
        sessionStorage.setItem('moulya_subsidy_popup_count', String(count + 1));
        return true;
      }
      return false;
    } catch {
      return true;
    }
  });
  const currentStory = TESTIMONIALS[activeStory] || TESTIMONIALS[0];

  const homeSolutions = [
    {
      title: 'Residential Solar',
      range: '1 kW – 10 kW',
      desc: 'Power your home with clean energy and slash monthly electricity bills by up to 90%.',
      icon: HomeIcon,
      img: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80',
      points: [
        'Eligible for up to ₹78,000 PM Surya Ghar subsidy (for 3 kW+ grid-connected homes)',
        'Elevated or flush GI mounting structures',
        '25-year linear performance warranty (on Tier-1 solar modules)',
      ],
    },
    {
      title: 'Commercial Solar',
      range: '10 kW – 100 kW',
      desc: 'Grow your business with high-ROI solar power engineered for daytime peak loads.',
      icon: Building2,
      img: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80',
      points: [
        '40% Accelerated Depreciation tax benefit (for eligible commercial entities)',
        '3 to 3.5 years typical payback period',
        'Smart mobile app generation monitoring',
      ],
    },
    {
      title: 'Industrial Solar',
      range: '100 kW – 1 MW+',
      desc: 'Optimize factory & mill operations with high-capacity HT/LT synchronized solar arrays.',
      icon: Factory,
      img: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=900&q=80',
      points: [
        'Cyclone-rated structural engineering',
        'High-efficiency string inverters (98.6%)',
        'Dedicated O&M and preventive AMC support',
      ],
    },
  ];
  const currentSolution = homeSolutions[activeSolutionTab] || homeSolutions[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStory((s) => (s + 1) % TESTIMONIALS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const projectTimer = setInterval(() => {
      setProjectOffset((p) => (p + 1) % PROJECTS.length);
    }, 3500);
    return () => clearInterval(projectTimer);
  }, []);

  const recommendedKw = Math.max(1, Math.min(10, Math.round(monthlyBill / 1000)));
  const subsidy =
    recommendedKw === 1 ? 30000 : recommendedKw === 2 ? 60000 : 78000;
  const annualSavings = recommendedKw * 10800;

  const visibleProjects = [
    {
      ...PROJECTS[projectOffset % PROJECTS.length],
      img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=75',
    },
    {
      ...PROJECTS[(projectOffset + 1) % PROJECTS.length],
      img: 'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=400&q=75',
    },
    {
      ...PROJECTS[(projectOffset + 2) % PROJECTS.length],
      img: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=400&q=75',
    },
    {
      ...PROJECTS[(projectOffset + 3) % PROJECTS.length],
      img: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=400&q=75',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden bg-emerald-950 text-white"
        style={{
          backgroundImage: `url("${pageContent.heroImage}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/85 via-emerald-950/60 to-emerald-950/25" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                {'— CLEAN ENERGY. BRIGHTER TOMORROW. —'.split('').map((char, idx) => (
                  <span
                    key={idx}
                    className="animate-letter"
                    style={{ animationDelay: `${idx * 0.015}s` }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </p>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-[1.12]">
                {(() => {
                  const parts = [
                    { text: 'Power Your Home with ', highlight: false },
                    { text: 'Solar Energy', highlight: true },
                  ];
                  let cIdx = 0;
                  return parts.map((part, pIdx) => (
                    <span
                      key={pIdx}
                      className={
                        part.highlight
                          ? 'text-amber-400 whitespace-nowrap inline-block'
                          : ''
                      }
                    >
                      {part.text.split('').map((char, i) => {
                        const delay = 0.25 + cIdx++ * 0.025;
                        return (
                          <span
                            key={i}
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

              <p className="max-w-xl text-sm sm:text-base text-slate-200 leading-relaxed">
                {'Reduce electricity bills, increase your energy independence and contribute to a greener planet.'
                  .split('')
                  .map((char, idx) => (
                    <span
                      key={idx}
                      className="animate-letter"
                      style={{ animationDelay: `${0.85 + idx * 0.008}s` }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 shadow-lg hover:bg-amber-300 transition-all"
                >
                  Get Your Free Solar Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-transparent px-5 py-3 text-sm font-medium text-white hover:bg-white/10 hover:border-white transition-all"
                >
                  Explore Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-4 text-xs font-medium text-emerald-100">
                <span className="flex items-center gap-1.5">
                  <Leaf className="h-4 w-4 text-amber-400" />
                  Eco Friendly
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-amber-400" />
                  Lower Electricity Bills
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-amber-400" />
                  Government Subsidy
                </span>
              </div>
            </div>

            {/* Right Floating Solar Estimator */}
            <div className="lg:col-span-5">
              <div className="w-full max-w-md lg:ml-auto rounded-2xl bg-white p-5 sm:p-6 text-slate-900 shadow-2xl">
                <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-bold text-white mb-2">
                  <Calculator className="h-4 w-4 text-amber-400" />
                  Solar Estimator
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  Find out your savings instantly
                </p>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-1.5">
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
                      <span>₹15,000+</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-emerald-50/70 p-3 border border-emerald-100">
                      <span className="block text-[11px] font-medium text-slate-600">
                        Recommended Size
                      </span>
                      <span className="mt-1 block text-xl font-extrabold text-emerald-950">
                        {recommendedKw} kW
                      </span>
                    </div>
                    <div className="rounded-xl bg-amber-50 p-3 border border-amber-100">
                      <span className="block text-[11px] font-medium text-amber-800">
                        PM Surya Ghar Subsidy
                      </span>
                      <span className="mt-1 block text-xl font-extrabold text-amber-700">
                        ₹{subsidy.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-emerald-900 p-4 text-white">
                    <span className="block text-[11px] text-emerald-200">
                      Estimated Annual Savings
                    </span>
                    <span className="text-2xl font-extrabold text-amber-400">
                      ₹{annualSavings.toLocaleString('en-IN')} / yr
                    </span>
                  </div>

                  <Link
                    to="/contact"
                    className="block w-full rounded-xl bg-amber-400 py-3 text-center text-sm font-bold text-emerald-950 hover:bg-amber-300 transition-colors"
                  >
                    Get Exact Quote for {recommendedKw} kW →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats Auto-Scrolling Carousel */}
      <Reveal>
        <section className="overflow-hidden bg-emerald-950 text-white py-8 border-b border-emerald-900">
          <div className="animate-stats-scroll">
            {[...Array(2)].map((_, loopIdx) => (
              <div key={loopIdx} className="flex items-center gap-12 sm:gap-20 px-6 sm:px-10">
                {[
                  { val: '200+', label: 'Installations' },
                  { val: '50+', label: 'Team Members' },
                  { val: '18+', label: 'Years Experience' },
                  { val: '20+', label: 'Cities Served' },
                ].map((stat) => (
                  <div key={`${loopIdx}-${stat.label}`} className="flex items-center gap-3 shrink-0">
                    <span className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                      {stat.val}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-emerald-100 whitespace-nowrap">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* About Us Section - Reverse Split with Stats & Floating HQ Badge */}
      <Reveal>
        <section className="bg-white py-14 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-emerald-800">
              About Us
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Powering Telangana & Andhra Pradesh with{' '}
              <span className="text-emerald-800">Clean Solar</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Headquartered in ECIL, Hyderabad, Moulya Solar Energies is an
              MNRE-certified & PM Surya Ghar approved solar EPC company. We
              deliver Tier-1 rooftop solar systems with transparent pricing and
              a 25-year performance warranty.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 pt-3">
              {[
                { val: '200+', label: 'Installations' },
                { val: '4.8 / 5', label: 'Google Rating' },
                { val: '25 Yrs', label: 'Warranty' },
              ].map((st) => (
                <div key={st.label} className="flex items-baseline gap-1.5">
                  <span className="text-sm sm:text-base font-extrabold text-emerald-900">
                    {st.val}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {st.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 transition-colors"
              >
                Learn More About Us <ArrowRight className="h-4 w-4 text-amber-400" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <img
              src="https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=900&q=80"
              alt="Completed Residential Rooftop Solar Installation"
              className="h-64 sm:h-80 w-full rounded-2xl object-cover shadow-lg"
            />
            <div className="mt-2.5 flex items-center justify-between px-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Based in Hyderabad, serving AP &amp; Telangana
              </span>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* Full-Width Our Projects Gallery */}
      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Our Projects
            </h2>
            <p className="text-xs text-slate-500">
              Real Installations. Real Savings.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/projects"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-emerald-950 mr-1"
            >
              View All Projects <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() =>
                document.getElementById('projects-carousel')?.scrollBy({ left: -380, behavior: 'smooth' })
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-emerald-900 bg-white text-emerald-900 shadow-sm hover:bg-emerald-900 hover:text-white transition-colors cursor-pointer"
              aria-label="Previous projects"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                document.getElementById('projects-carousel')?.scrollBy({ left: 380, behavior: 'smooth' })
              }
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-emerald-900 bg-white text-emerald-900 shadow-sm hover:bg-emerald-900 hover:text-white transition-colors cursor-pointer"
              aria-label="Next projects"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          id="projects-carousel"
          className="flex gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECTS.map((proj, idx) => {
            const imgs = [
              'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80',
              'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=800&q=80',
              'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=800&q=80',
              'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80',
            ];
            return (
              <Link
                key={proj.id}
                to={`/projects/${proj.id}`}
                className="group w-[78%] sm:w-[46%] lg:w-[calc((100%-3rem)/3.2)] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={imgs[idx % imgs.length]}
                    alt={proj.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-emerald-900">
                      {proj.capacity}
                    </span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-600 truncate">
                    {proj.location}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      </Reveal>

      {/* Our Solar Solutions - Interactive Tabbed Showcase */}
      <Reveal>
        <section className="bg-slate-50 py-10 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Our Solar Solutions
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Reliable Solar Solutions for Every Need
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2">
              {homeSolutions.map((sol, idx) => (
                <button
                  key={sol.title}
                  type="button"
                  onClick={() => setActiveSolutionTab(idx)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeSolutionTab === idx
                      ? 'bg-emerald-900 text-amber-400 shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {sol.title}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[300px] w-full overflow-hidden">
                <img
                  src={currentSolution.img}
                  alt={currentSolution.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-900 text-amber-400">
                    <currentSolution.icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-800">
                    {currentSolution.range}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900">
                  {currentSolution.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {currentSolution.desc}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {currentSolution.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Link
                  to="/solutions"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 shadow-md hover:bg-amber-300 transition-colors"
                >
                  Explore {currentSolution.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* Zero-Hassle Execution - Clean 4-Column Light Grid */}
      <Reveal>
        <section className="bg-emerald-50/40 py-14 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Zero-Hassle Execution
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
                From Roof Survey to Subsidy in 4 Clear Steps
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 transition-colors self-start sm:self-auto shrink-0"
            >
              Start Free Survey
              <ArrowRight className="h-4 w-4 text-amber-400" />
            </Link>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="hidden lg:block absolute top-9 left-10 right-10 h-0.5 bg-emerald-200/80 pointer-events-none" />
            {[
              {
                step: '01',
                icon: ClipboardCheck,
                title: 'Free Site Survey',
                desc: '3D shadow & load analysis at your home or facility in AP/Telangana.',
              },
              {
                step: '02',
                icon: Sun,
                title: 'Custom Design & Portal',
                desc: 'PM Surya Ghar portal registration and Tier-1 panel layout.',
              },
              {
                step: '03',
                icon: Wrench,
                title: 'Certified Installation',
                desc: 'Cyclone-rated mounting with neat DC/AC cabling and earthing.',
              },
              {
                step: '04',
                icon: IndianRupee,
                title: 'Net Metering & DBT',
                desc: 'Complete DISCOM inspection and subsidy processing, subject to eligibility and applicable scheme requirements.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="relative z-10 rounded-2xl border border-emerald-100 bg-white p-4 space-y-2.5 shadow-sm hover:border-emerald-600 transition-all"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-900 text-amber-400">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      {/* Why Choose Moulya Solar + Auto-Scrolling Customer Stories */}
      <Reveal>
        <section className="bg-slate-100 border-t border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Why Choose Moulya Solar?
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
                Trusted by 200+ Solar Owners Across AP & Telangana
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: ShieldCheck, title: 'MNRE Certified', sub: 'PM Surya Ghar Approved Vendor' },
                { icon: Sun, title: 'End-to-End Installation', sub: 'DISCOM Net Metering & Subsidy Support' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm flex items-center gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-900 text-amber-400">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900 leading-none">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-emerald-950 p-5 sm:p-6 text-white shadow-xl">
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="rounded-full bg-amber-400 px-3 py-0.5 text-xs font-extrabold text-emerald-950">
                  {currentStory.system}
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <a
                    href="https://www.google.com/search?q=Moulya+Solar+Energies+Hyderabad+reviews"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium text-emerald-300 hover:text-amber-300 underline underline-offset-2"
                  >
                    Google Review
                  </a>
                </div>
              </div>
              <blockquote className="text-sm text-slate-100 leading-relaxed italic">
                “{currentStory.quote}”
              </blockquote>
              <div className="mt-4 pt-3 border-t border-emerald-800/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=160&q=80"
                    alt={`${currentStory.name} solar installation`}
                    className="h-10 w-10 rounded-full object-cover border border-emerald-700 shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-white leading-tight">
                      {currentStory.name}
                    </p>
                    <p className="text-xs text-emerald-300">
                      {currentStory.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setActiveStory(idx)}
                      aria-label={`View story from ${t.name}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeStory === idx
                          ? 'w-6 bg-amber-400'
                          : 'w-2 bg-emerald-700 hover:bg-emerald-500'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* PM Surya Ghar Yojana Popup Modal */}
      {showSubsidyPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setShowSubsidyPopup(false)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-emerald-950 text-white shadow-2xl border border-emerald-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowSubsidyPopup(false)}
              aria-label="Close popup"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-900/80 text-white hover:bg-amber-400 hover:text-emerald-950 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 items-center">
              <div className="md:col-span-4 flex justify-center bg-emerald-900/40 pt-5 px-4 self-end">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/c/c4/Official_Photograph_of_Prime_Minister_Narendra_Modi_Portrait.png"
                  alt="PM Narendra Modi - PM Surya Ghar Yojana"
                  className="h-44 md:h-56 w-auto object-contain object-bottom"
                />
              </div>

              <div className="md:col-span-8 p-6 sm:p-8 space-y-4">
                <span className="inline-block rounded-full bg-amber-400 px-3.5 py-1 text-xs font-extrabold text-emerald-950">
                  PM Surya Ghar Yojana
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  Get up to <span className="text-amber-400">₹78,000 Subsidy</span>{' '}
                  on rooftop solar installations!
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-emerald-100">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                    Easy Application
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                    Direct Bank Transfer
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                    Lower Energy Bills
                  </span>
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/subsidy"
                    onClick={() => setShowSubsidyPopup(false)}
                    className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-emerald-950 hover:bg-amber-300 transition-colors"
                  >
                    Check Eligibility <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setShowSubsidyPopup(false)}
                    className="rounded-full border border-emerald-700 px-5 py-2.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-900 cursor-pointer"
                  >
                    Maybe Later
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
