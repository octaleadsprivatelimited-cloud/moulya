import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Zap, ShieldCheck, IndianRupee, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/solarData';

const PROJECT_IMAGES = [
  'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=80',
];

export default function ProjectDetail() {
  const { id } = useParams();
  const project = PROJECTS.find((p) => String(p.id) === String(id));

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900">Project Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The installation you are looking for could not be found.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Projects
        </Link>
      </div>
    );
  }

  const primaryImg = PROJECT_IMAGES[(project.id - 1) % PROJECT_IMAGES.length];

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 hover:text-emerald-950 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Projects
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Photograph */}
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-md">
              <img
                src={primaryImg}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Project Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-900">
                {project.capacity}
              </span>
              <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-900">
                {project.category}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {project.title}
            </h1>

            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
              <MapPin className="h-4 w-4 text-emerald-700 shrink-0" />
              {project.location}, {project.state}
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {project.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <Zap className="h-3.5 w-3.5 text-emerald-700" />
                  System Type
                </span>
                <span className="mt-1 block text-sm font-bold text-slate-900">
                  {project.systemType}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  <IndianRupee className="h-3.5 w-3.5 text-emerald-700" />
                  Estimated Savings
                </span>
                <span className="mt-1 block text-sm font-bold text-emerald-900">
                  {project.savings}
                </span>
              </div>

              <div className="sm:col-span-2 rounded-xl border border-emerald-100 bg-emerald-50/60 p-3.5">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                  Subsidy / Benefit
                </span>
                <span className="mt-1 block text-sm font-bold text-emerald-950">
                  {project.subsidy}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-800 transition-colors"
              >
                Book a Free Site Survey
                <ArrowRight className="h-4 w-4 text-amber-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
