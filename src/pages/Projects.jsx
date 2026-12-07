import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { MapPin, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/solarData';

export default function Projects() {
  const [category, setCategory] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');

  const filtered = PROJECTS.filter((p) => {
    const matchCat = category === 'All' || p.category === category;
    const matchState = stateFilter === 'All' || p.state === stateFilter;
    return matchCat && matchState;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header - Dark Slate Asymmetric */}
      <section className="bg-emerald-950 text-white py-14 border-b border-emerald-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Our Portfolio
            </span>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold">
              Solar Installations Across AP & Telangana
            </h1>
            <p className="mt-3 max-w-2xl text-slate-400 text-base">
              Explore residential, commercial, and industrial solar plants
              engineered and commissioned by Moulya Solar Energies.
            </p>
          </div>
          <div className="border border-slate-700 bg-slate-800/60 px-6 py-4 shrink-0">
            <span className="block text-2xl font-extrabold text-amber-400">
              {PROJECTS.length}+ Featured
            </span>
            <span className="text-xs text-slate-300">
              Commissioned Solar Plants
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {['All', 'Residential', 'Commercial', 'Industrial'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-emerald-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            {['All', 'Telangana', 'Andhra Pradesh'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStateFilter(st)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  stateFilter === st
                    ? 'bg-amber-400 text-emerald-950'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {filtered.map((proj, idx) => (
            <Reveal key={proj.id} delay={(idx % 3) * 100}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-bold mb-3">
                  <span className="bg-emerald-100 px-2.5 py-1 text-emerald-900">
                    {proj.category}
                  </span>
                  <span className="bg-amber-100 px-2.5 py-1 text-amber-900">
                    {proj.capacity}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  {proj.title}
                </h2>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                  {proj.location}, {proj.state}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {proj.description}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <span className="text-emerald-700">{proj.savings}</span>
                <span className="text-slate-500">{proj.subsidy}</span>
              </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-bold text-white hover:bg-emerald-800 transition-colors"
          >
            Start Your Solar Project
            <ArrowRight className="h-4 w-4 text-amber-400" />
          </Link>
        </div>
      </section>
    </div>
  );
}
