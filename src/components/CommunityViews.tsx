import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Brain,
  Calendar,
  CheckCircle2,
  Compass,
  Heart,
  Images,
  MapPin,
  Quote,
  Rocket,
  Shield,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { GalleryItem, RouteId } from '../types';
import {
  ANNOUNCEMENTS,
  COMMITTEE_MEMBERS,
  CORE_STATS,
  GALLERY_ITEMS,
  LINKS,
  TESTIMONIALS,
} from '../data/interactupData';
import { Modal } from './Modal';

interface ViewProps {
  onNavigate: (route: RouteId, sectionId?: string) => void;
}

const BackButton: React.FC<{ onNavigate: (route: RouteId) => void }> = ({ onNavigate }) => (
  <button
    type="button"
    onClick={() => onNavigate('home')}
    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
  >
    <ArrowLeft className="w-4 h-4" />
    Back to Home
  </button>
);

/* ---------------- IMPACT & BRAND REPORT (Dedicated View) ---------------- */
export const ImpactView: React.FC<ViewProps> = ({ onNavigate }) => (
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
    <BackButton onNavigate={onNavigate} />

    <div className="space-y-4 max-w-3xl">
      <span className="badge-pill bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">
        <Sparkles className="w-3.5 h-3.5" />
        Impact & Brand Report
      </span>
      <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
        Measured by confidence gained, not just clicks
      </h1>
      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        Every metric unified across InteractUp — built to prove that free, high-trust peer spaces
        create lasting communication, career, and wellness outcomes.
      </p>
    </div>

    {/* 01 Scale */}
    <section className="space-y-4">
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-400">
        01 / Verifiable Scale
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {CORE_STATS.map((s) => (
          <div key={s.label} className="card-base p-5">
            <p className="font-display font-extrabold text-2xl sm:text-3xl text-brand-700 dark:text-brand-400">
              {s.value}
            </p>
            <p className="text-sm font-bold text-slate-900 dark:text-white mt-1">{s.label}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.detail}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 02 Pillars */}
    <section className="space-y-4">
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-400">
        02 / Goodwill Pillars
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          {
            icon: Sparkles,
            title: 'Fearless Impromptu Expression',
            desc: 'Helping first-time speakers go from silent observers to composed debaters and presenters.',
          },
          {
            icon: Users,
            title: 'Non-Transactional Fellowship',
            desc: 'Building warm cross-campus friendships without spam, sales pitches, or gatekeeping.',
          },
          {
            icon: Shield,
            title: 'Placement & Corporate Edge',
            desc: 'Real live audits, case leagues, and interview clinics that translate directly to resumes.',
          },
          {
            icon: Heart,
            title: 'Mental Wellness & Sanctuary',
            desc: 'Small-group Connect Circles giving students a safe room to exhale, talk, and belong.',
          },
        ].map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="card-base p-6 flex items-start gap-4">
              <span className="w-10 h-10 rounded-xl bg-emeraldBrand-50 dark:bg-emeraldBrand-950/60 text-emeraldBrand-700 dark:text-emeraldBrand-400 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>

    {/* 03 Milestones */}
    <section className="space-y-4">
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-400">
        03 / Landmark Milestones & Hall of Fame
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            badge: '1,200+ Delegates · 35 Campuses',
            title: 'National Inter-College Impromptu Debate Championship',
            desc: 'Flagship multi-round extempore championship connecting speakers from top metros and emerging colleges.',
          },
          {
            badge: '850+ Students Reached',
            title: 'Tier-2 & Tier-3 Equal Expression Fellowship',
            desc: 'Leveling the confidence playing field through free coaching pods and national showcase visibility.',
          },
          {
            badge: 'McKinsey / BCG Alumni',
            title: 'Corporate Leaders Fireside & Casing Conclave',
            desc: 'Intensive strategy, structured communication, and executive presence sessions led by industry mentors.',
          },
        ].map((m) => (
          <div key={m.title} className="card-base p-6 space-y-2.5">
            <span className="badge-pill bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-[11px]">
              <Trophy className="w-3 h-3" />
              {m.badge}
            </span>
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white leading-snug">
              {m.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* 04 Testimonials */}
    <section className="space-y-4">
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-400">
        04 / Voices of Transformation
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TESTIMONIALS.map((t) => (
          <div key={t.id} className="card-base p-6 flex flex-col justify-between gap-5">
            <div>
              <Quote className="w-6 h-6 text-brand-200 dark:text-brand-800 mb-2" />
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <span
                className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.accent} text-white font-bold text-xs flex items-center justify-center`}
              >
                {t.initials}
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    <div className="relative overflow-hidden rounded-3xl border border-white/25 shadow-elevated p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <img
        src="/images/sunny-immersion-campus.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(12, 45, 59, 0.88) 0%, rgba(12, 45, 59, 0.56) 55%, rgba(12, 45, 59, 0.18) 100%)',
        }}
      />
      <div className="relative z-10">
        <h2 className="text-2xl font-display font-extrabold text-white">
          Join 6,000+ ambitious students & builders
        </h2>
        <p className="text-sm text-white/80 mt-1">
          Start free today — no membership fees, ever.
        </p>
      </div>
      <a
        href={LINKS.whatsappCommunity}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 btn-primary !px-6 !py-3 shrink-0"
      >
        Join Official WhatsApp
        <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>
  </div>
);

/* ---------------- EVENT GALLERY ---------------- */
const GALLERY_CATS = ['All Archive', 'Leader Talks', 'Debates & Battles', 'Reels & Clips', 'Workshops & Meetups'] as const;

export const GalleryView: React.FC<ViewProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<(typeof GALLERY_CATS)[number]>('All Archive');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const items =
    filter === 'All Archive' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <BackButton onNavigate={onNavigate} />
      <div>
        <span className="badge-pill bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 mb-3">
          <Images className="w-3.5 h-3.5" />
          The Live Experience Gallery
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
          Debates, mock presses & community moments
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
          Browse highlights from national battles, leader firesides, and offline city mixers.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {GALLERY_CATS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
              filter === cat
                ? 'bg-ocean-700 text-white border-ocean-700 shadow-sm'
                : 'bg-white text-ocean-900/75 border-sand-300 hover:border-ocean-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="card-base card-hover overflow-hidden text-left flex flex-col group"
          >
            <div className="relative h-44 overflow-hidden bg-gradient-to-br flex flex-col justify-between text-white">
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b081b]/85 via-[#0b081b]/20 to-[#0b081b]/35" />
              <div className="relative z-10 p-5 flex items-center justify-between text-[11px] font-semibold">
                <span className="px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur border border-white/20">
                  {item.category}
                </span>
                <span className="text-white/90">{item.date}</span>
              </div>
              <p className="relative z-10 px-5 pb-4 font-mono text-xs text-white/90">
                {item.attendees ?? item.duration}
              </p>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {item.location}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2.5 line-clamp-2 flex-1">
                {item.summary}
              </p>
            </div>
          </button>
        ))}
      </div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle={selected ? `${selected.category} · ${selected.date} · ${selected.location}` : undefined}
      >
        {selected && (
          <div className="space-y-5">
            <div className={`relative h-48 rounded-2xl overflow-hidden bg-gradient-to-br ${selected.gradient} p-6 flex items-end text-white border border-white/15`}>
              {selected.image && (
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b081b]/80 via-transparent to-transparent" />
              <span className="relative z-10 font-mono text-sm font-semibold bg-black/45 backdrop-blur border border-white/20 px-3 py-1 rounded-full">
                {selected.attendees ?? selected.duration}
              </span>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {selected.summary}
            </p>
            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button type="button" onClick={() => setSelected(null)} className="btn-secondary">
                Close
              </button>
              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Watch Reels on Instagram
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

/* ---------------- NATIONAL CORE COMMITTEE ---------------- */
export const CommitteeView: React.FC<ViewProps> = ({ onNavigate }) => (
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
    <BackButton onNavigate={onNavigate} />
    <div>
      <span className="badge-pill bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 mb-3">
        <Users className="w-3.5 h-3.5" />
        Tenure 2026–2027
      </span>
      <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
        National Core Committee
      </h1>
      <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
        The student leaders steering chapters, competitions, live projects, and community culture
        across India.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {COMMITTEE_MEMBERS.map((m) => (
        <div key={m.name} className="card-base p-6 space-y-4">
          <div className="flex items-center gap-3.5">
            <span
              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${m.color} text-white font-display font-extrabold text-lg flex items-center justify-center shrink-0`}
            >
              {m.initials}
            </span>
            <div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {m.name}
              </h3>
              <p className="text-xs font-semibold text-brand-700 dark:text-brand-400">{m.role}</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{m.focus}</p>
          <p className="text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
            {m.tenure}
          </p>
        </div>
      ))}
    </div>

    <div className="card-base p-6 sm:p-8 space-y-4">
      <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
        Benefits of joining the National Core Committee
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          'National leadership tenure certificate & recommendation',
          'Lead real Pan-India audits, debates & partner chapters',
          'Direct mentorship with founders, speakers & alumni',
          'Priority invites to summits, immersions & core conclaves',
        ].map((perk) => (
          <div key={perk} className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emeraldBrand-600 dark:text-emeraldBrand-400 shrink-0 mt-0.5" />
            <span className="text-sm text-slate-700 dark:text-slate-200">{perk}</span>
          </div>
        ))}
      </div>
      <div className="pt-2">
        <a
          href={LINKS.whatsappDirect}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Inquire About Core Roles
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  </div>
);

/* ---------------- STARTUP LAUNCHPAD ---------------- */
export const StartupView: React.FC<ViewProps> = ({ onNavigate }) => {
  const [pitchOpen, setPitchOpen] = useState(false);
  const [founderName, setFounderName] = useState('');
  const [startupName, setStartupName] = useState('');
  const [pitchSummary, setPitchSummary] = useState('');
  const [deckUrl, setDeckUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handlePitchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappPitchText = encodeURIComponent(
    `Hi InteractUp Startup Launchpad! Founder: ${founderName || 'N/A'} | Startup: ${startupName || 'N/A'} | Deck: ${deckUrl || 'Will share'} | Pitch: ${pitchSummary || 'N/A'}`,
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <BackButton onNavigate={onNavigate} />

      <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-elevated p-7 sm:p-10">
        <img
          src="/images/card-hackathon.jpg"
          alt="Startup Launchpad twilight collaboration desk"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(13, 10, 32, 0.92) 0%, rgba(18, 13, 42, 0.72) 60%, rgba(18, 13, 42, 0.35) 100%)',
          }}
        />
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="badge-pill">
            <Rocket className="w-3.5 h-3.5 text-amber-200" />
            Founder Ecosystem
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Startup Launchpad
          </h1>
          <p className="text-white/75 text-sm sm:text-base leading-relaxed">
            Test early MVPs across 45+ campuses, meet committed co-founders, and pitch to startup
            communities & ecosystem mentors.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          {
            icon: Compass,
            title: 'MVP Testing Sandbox',
            desc: 'Get real Gen-Z user feedback and early campus pilots across 6,000+ community members.',
          },
          {
            icon: Users,
            title: 'Co-Founder Matchmaking',
            desc: 'Meet builders across Engineering, Design, Law, Finance, and Marketing ready to ship.',
          },
          {
            icon: Trophy,
            title: 'Venture Pitching',
            desc: 'Present inside curated summits, startup expos, and funding-track challenges.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="card-base p-6 space-y-3">
              <span className="w-10 h-10 rounded-xl bg-ocean-50 text-ocean-700 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="font-display font-bold text-lg text-ocean-900">{card.title}</h3>
              <p className="text-sm text-ocean-900/65 leading-relaxed">{card.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="card-base p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-display font-bold text-ocean-900">Ready to pitch your venture?</h2>
          <p className="text-sm text-ocean-900/65 mt-1">
            Submit your pitch details directly or apply to our live Unstop Co-Founder challenge.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setPitchOpen(true);
            }}
            className="btn-primary"
          >
            Submit Pitch Deck
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Be a Co-Founder (Unstop)
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <Modal
        open={pitchOpen}
        onClose={() => setPitchOpen(false)}
        title="Submit Your Pitch Deck"
        subtitle="Share a quick brief and send straight to the InteractUp founder desk."
      >
        {submitted ? (
          <div className="space-y-4 text-center py-4">
            <span className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </span>
            <h3 className="font-display font-bold text-xl text-ocean-900">Pitch Brief Ready!</h3>
            <p className="text-sm text-ocean-900/70 max-w-md mx-auto">
              Click below to send your pre-filled pitch summary directly to our team on WhatsApp so
              we can review and schedule a pitch slot.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button type="button" onClick={() => setPitchOpen(false)} className="btn-secondary">
                Close
              </button>
              <a
                href={`${LINKS.whatsappDirect}?text=${whatsappPitchText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Send on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePitchSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ocean-900/75 mb-1.5">Your Name</label>
                <input
                  required
                  type="text"
                  value={founderName}
                  onChange={(e) => setFounderName(e.target.value)}
                  placeholder="e.g. Aarav Mehta"
                  className="w-full rounded-xl bg-white border border-sand-300 px-3.5 py-2.5 text-sm text-ocean-900 placeholder:text-ocean-900/40 focus:outline-none focus:border-coral-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ocean-900/75 mb-1.5">Startup / Idea Name</label>
                <input
                  required
                  type="text"
                  value={startupName}
                  onChange={(e) => setStartupName(e.target.value)}
                  placeholder="e.g. CampusFlow"
                  className="w-full rounded-xl bg-white border border-sand-300 px-3.5 py-2.5 text-sm text-ocean-900 placeholder:text-ocean-900/40 focus:outline-none focus:border-coral-400"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ocean-900/75 mb-1.5">Deck / Prototype Link</label>
              <input
                type="url"
                value={deckUrl}
                onChange={(e) => setDeckUrl(e.target.value)}
                placeholder="https://drive.google.com/..."
                className="w-full rounded-xl bg-white border border-sand-300 px-3.5 py-2.5 text-sm text-ocean-900 placeholder:text-ocean-900/40 focus:outline-none focus:border-coral-400"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ocean-900/75 mb-1.5">1-Paragraph Pitch</label>
              <textarea
                required
                rows={3}
                value={pitchSummary}
                onChange={(e) => setPitchSummary(e.target.value)}
                placeholder="What problem are you solving, who is it for, and what help do you need?"
                className="w-full rounded-xl bg-white border border-sand-300 px-3.5 py-2.5 text-sm text-ocean-900 placeholder:text-ocean-900/40 focus:outline-none focus:border-coral-400 resize-none"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2 border-t border-sand-200">
              <button type="button" onClick={() => setPitchOpen(false)} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Prepare Submission
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

/* ---------------- MIND NUTRIENTS ---------------- */
export const NutrientsView: React.FC<ViewProps> = ({ onNavigate }) => (
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
    <BackButton onNavigate={onNavigate} />
    <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-elevated p-7 sm:p-10">
      <img
        src="/images/sunny-live-projects.jpg"
        alt="Mind Nutrients learning hub"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(12, 45, 59, 0.88) 0%, rgba(12, 45, 59, 0.56) 58%, rgba(12, 45, 59, 0.18) 100%)',
        }}
      />
      <div className="relative z-10 max-w-2xl space-y-3">
        <span className="badge-pill">
          <Brain className="w-3.5 h-3.5 text-emeraldBrand-300" />
          Invite-Only Peer Learning
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
          Mind Nutrients
        </h1>
        <p className="text-white/75 text-sm sm:text-base leading-relaxed">
          Intimate weekly cohorts of 6–7 curious builders where each participant teaches one sharp
          10-minute topic — spanning AI, policy & law, valuations, and strategy.
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {[
        { step: '01', title: 'Small Focused Pods', desc: 'Capped at 6–7 peers so everyone contributes, asks questions, and retains ideas deeply.' },
        { step: '02', title: '10-Minute Teach-Backs', desc: 'The fastest way to master AI, valuation, or policy is explaining it cleanly in 10 minutes.' },
        { step: '03', title: 'Compounding Fluency', desc: 'Sharpens analytical thinking and executive synthesis alongside new intellectual friendships.' },
      ].map((s) => (
        <div key={s.step} className="card-base p-6 space-y-2.5">
          <span className="font-mono text-xs font-bold text-brand-700 dark:text-brand-400">
            STEP {s.step}
          </span>
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
            {s.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
        </div>
      ))}
    </div>

    <div className="card-base p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div>
        <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
          Apply for the next invite batch
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Allocations are reviewed weekly to keep pods balanced across backgrounds.
        </p>
      </div>
      <a
        href={LINKS.formMindNutrients}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary shrink-0"
      >
        Apply for Invite Allocation
        <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>
  </div>
);

/* ---------------- ANNOUNCEMENTS ---------------- */
const ANN_TAGS = ['All', 'Live Batch', 'Meetup', 'Milestone', 'Competition'] as const;

export const AnnouncementsView: React.FC<ViewProps> = ({ onNavigate }) => {
  const [tagFilter, setTagFilter] = useState<(typeof ANN_TAGS)[number]>('All');
  const filtered =
    tagFilter === 'All' ? ANNOUNCEMENTS : ANNOUNCEMENTS.filter((a) => a.tag === tagFilter);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <BackButton onNavigate={onNavigate} />
      <div>
        <span className="badge-pill mb-3">
          <Bell className="w-3.5 h-3.5 text-coral-500" />
          Live Hub Console
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-ocean-900">
          Latest announcements & updates
        </h1>
        <p className="text-ocean-900/65 mt-2 text-sm sm:text-base">
          Fresh fluency coaching slots, offline meetups, community milestones, and open competitions.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {ANN_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setTagFilter(tag)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              tagFilter === tag
                ? 'bg-ocean-700 text-white border-ocean-700 shadow-sm'
                : 'bg-white text-ocean-900/75 border-sand-300 hover:border-ocean-300'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((ann) => (
          <div key={ann.id} className="card-base p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="badge-pill text-[11px]">{ann.tag}</span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-ocean-900/50">
                <Calendar className="w-3.5 h-3.5" />
                {ann.date}
              </span>
            </div>
            <h2 className="font-display font-bold text-lg text-ocean-900">{ann.title}</h2>
            <p className="text-sm text-ocean-900/70 leading-relaxed">{ann.body}</p>
            {ann.ctaLabel && (
              <div className="pt-1">
                {ann.targetRoute ? (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(ann.targetRoute!, ann.targetRoute === 'home' ? 'competitions' : undefined)
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-coral-600 hover:gap-2.5 transition-all"
                  >
                    {ann.ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <a
                    href={ann.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-coral-600 hover:gap-2.5 transition-all"
                  >
                    {ann.ctaLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
