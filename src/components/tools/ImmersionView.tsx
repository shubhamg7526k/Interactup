import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Compass,
  MapPin,
  Plane,
  Users,
} from 'lucide-react';
import { RouteId } from '../../types';
import { LINKS } from '../../data/interactupData';

interface ImmersionViewProps {
  onNavigate: (route: RouteId) => void;
}

const ITINERARY = [
  {
    day: 'Day 1',
    title: 'Arrival, Orientation & Icebreaker Arena',
    detail: 'Cohort check-in, team formation, keynote welcome, and confidence-building mixer.',
  },
  {
    day: 'Day 2',
    title: 'Applied Workshops & Leadership Labs',
    detail: 'Executive communication, storytelling frameworks, startup ideation & case drills.',
  },
  {
    day: 'Day 3',
    title: 'Live Market Challenge & Mind Games',
    detail: 'On-ground New Delhi field challenge testing negotiation, research & pitching skills.',
  },
  {
    day: 'Day 4+',
    title: 'Corporate Exposure & Delhi Sightseeing',
    detail: 'Ecosystem visits, cultural exploration across iconic Delhi landmarks & valedictory awards.',
  },
];

export const ImmersionView: React.FC<ImmersionViewProps> = ({ onNavigate }) => {
  const [students, setStudents] = useState(40);
  const [days, setDays] = useState(4);
  const perStudentDay = 3000;
  const totalPerStudent = perStudentDay * days;
  const totalCohort = totalPerStudent * students;

  const proposalText = encodeURIComponent(
    `Hi InteractUp! Our university is interested in the New Delhi Immersion Program for ~${students} students for ${days} days (est. ₹${totalPerStudent.toLocaleString('en-IN')}/student). Please share a formal proposal.`,
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      {/* Hero banner with real twilight glass conference dome image */}
      <div className="rounded-3xl border border-white/25 shadow-elevated text-white p-7 sm:p-10 lg:p-12 relative overflow-hidden">
        <img
          src="/images/sunny-immersion-campus.jpg"
          alt="New Delhi Immersion sunlit campus dome"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(12, 45, 59, 0.86) 0%, rgba(12, 45, 59, 0.56) 55%, rgba(12, 45, 59, 0.16) 100%)',
          }}
        />
        <div className="relative space-y-4 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-semibold">
            <Plane className="w-3.5 h-3.5" />
            University Immersion · New Delhi Edition
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold leading-tight">
            Experiential campus immersions in the heart of New Delhi
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
            Curated 2–7 day residential learning programs blending pedagogy, real-world market
            challenges, leadership workshops, mind games, and curated Delhi exploration.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10">
              <Calendar className="w-3.5 h-3.5 text-emeraldBrand-300" />
              2–7 Days Flexible
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10">
              <Users className="w-3.5 h-3.5 text-emeraldBrand-300" />
              20+ Students Minimum
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10">
              <MapPin className="w-3.5 h-3.5 text-emeraldBrand-300" />
              Starting ₹3,000 / student / day
            </span>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Pedagogy & Itinerary */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: Building2, title: 'Applied Pedagogy', desc: 'Hands-on case labs, live pitches, and founder sessions replacing passive lectures.' },
              { icon: Compass, title: 'Market Challenge', desc: 'Real city-based research & strategy sprints across New Delhi commercial hubs.' },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="card-base p-5 space-y-2">
                  <Icon className="w-5 h-5 text-brand-700 dark:text-brand-400" />
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{p.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="card-base p-6 sm:p-7 space-y-5">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              Sample Immersion Itinerary
            </h2>
            <div className="space-y-4">
              {ITINERARY.map((item, idx) => (
                <div key={item.day} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="w-9 h-9 rounded-full bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    {idx < ITINERARY.length - 1 && (
                      <span className="w-px flex-1 bg-slate-200 dark:bg-slate-800 my-1" />
                    )}
                  </div>
                  <div className="pb-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-emeraldBrand-700 dark:text-emeraldBrand-400">
                      {item.day}
                    </p>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Cohort Estimator */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 card-base p-6 sm:p-7 shadow-elevated space-y-6">
          <div>
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              Cohort Budget Estimator
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Estimate your university immersion instantly (starting ₹3,000/student/day).
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span className="text-slate-700 dark:text-slate-300">Cohort Size</span>
                <span className="font-mono text-brand-700 dark:text-brand-400">
                  {students} students
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={120}
                step={5}
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
                className="w-full accent-brand-700 dark:accent-brand-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span className="text-slate-700 dark:text-slate-300">Program Duration</span>
                <span className="font-mono text-brand-700 dark:text-brand-400">{days} days</span>
              </div>
              <input
                type="range"
                min={2}
                max={7}
                step={1}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-brand-700 dark:accent-brand-400"
              />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-ocean-50/70 border border-ocean-100 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-ocean-900/65">Est. per student</span>
              <span className="font-mono font-bold text-ocean-900">
                ₹{totalPerStudent.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-3 border-t border-ocean-200/70">
              <span className="text-sm font-semibold text-ocean-900">
                Total cohort est.
              </span>
              <span className="font-display font-extrabold text-2xl text-coral-600">
                ₹{totalCohort.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
            {[
              'Workshops, live case challenges & certificates',
              'Customizable faculty coordination & schedules',
              'Verified InteractUp mentorship throughout',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emeraldBrand-600 dark:text-emeraldBrand-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a
            href={`${LINKS.whatsappDirect}?text=${proposalText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            Request Proposal on WhatsApp
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
