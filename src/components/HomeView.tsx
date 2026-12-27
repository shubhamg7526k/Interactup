import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  ExternalLink,
  Flame,
  Layers,
  MapPin,
  MessageCircle,
  Mic,
  Pause,
  Play,
  Plus,
  Quote,
  Search,
  SkipBack,
  SkipForward,
  Sparkles,
  Star,
  Sun,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Competition, Initiative, InitiativeCategory, RouteId } from '../types';
import {
  COLLEGE_BENEFITS,
  COMPETITIONS,
  FAQS,
  INITIATIVES,
  LINKS,
  LIVE_PROJECTS,
  SPEAKER_PROMPTS,
  TESTIMONIALS,
} from '../data/interactupData';
import { IconMap } from './IconMap';
import { Modal } from './Modal';
import { Logo } from './Logo';

interface HomeViewProps {
  onNavigate: (route: RouteId, sectionId?: string) => void;
}

const FEATURED_SLIDES = [
  {
    id: 'speaking',
    eyebrow: 'FEATURED ECOSYSTEM',
    title: 'Public Speaking',
    subtitle: '& Live Debates',
    description: 'Conquer stage fear with friendly impromptu rooms, JAM sessions, and certified fluency pods.',
    image: '/images/sunny-hero-speaking.jpg',
    ctaLabel: 'Explore Now',
    route: 'booth' as RouteId,
  },
  {
    id: 'projects',
    eyebrow: 'PAN-INDIA EXECUTION',
    title: 'Live Projects',
    subtitle: '45+ Cities',
    description: 'Execute real mystery audits, stock audits, research, and campus activations beyond textbooks.',
    image: '/images/sunny-live-projects.jpg',
    ctaLabel: 'View Tracks',
    sectionId: 'live-projects',
  },
  {
    id: 'circle',
    eyebrow: 'WELLNESS & FELLOWSHIP',
    title: 'Connect Circle',
    subtitle: 'Global Friends',
    description: 'Curated small-group mixers across Engineering, Medical, Law, Finance, Commerce & Arts.',
    image: '/images/sunny-immersion-campus.jpg',
    ctaLabel: 'Find Your Circle',
    route: 'matchmaker' as RouteId,
  },
];

const POPULAR_CIRCLES = [
  {
    id: 'fluency',
    title: 'Fluency & Debates',
    subtitle: 'Soft Skills & Stage',
    rating: '4.9',
    image: '/images/card-debate.jpg',
    cat: 'soft-skills' as InitiativeCategory,
  },
  {
    id: 'projects',
    title: 'Live Projects',
    subtitle: 'Audits & Research',
    rating: '4.8',
    image: '/images/sunny-live-projects.jpg',
    sectionId: 'live-projects',
  },
  {
    id: 'connect',
    title: 'Connect Circle',
    subtitle: 'Wellness & Friends',
    rating: '4.9',
    image: '/images/sunny-immersion-campus.jpg',
    cat: 'wellness' as InitiativeCategory,
  },
  {
    id: 'immersion',
    title: 'Delhi Immersion',
    subtitle: '2–7 Day Campus Cohort',
    rating: '4.8',
    image: '/images/sunny-immersion-campus.jpg',
    route: 'immersion' as RouteId,
  },
];

const INIT_CATEGORIES: { id: InitiativeCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Initiatives', count: INITIATIVES.length },
  {
    id: 'soft-skills',
    label: 'Soft Skills & Stage',
    count: INITIATIVES.filter((i) => i.category === 'soft-skills').length,
  },
  {
    id: 'careers',
    label: 'Careers & Hard Skills',
    count: INITIATIVES.filter((i) => i.category === 'careers').length,
  },
  {
    id: 'execution',
    label: 'Execution & Startups',
    count: INITIATIVES.filter((i) => i.category === 'execution').length,
  },
  {
    id: 'wellness',
    label: 'Wellness & Global',
    count: INITIATIVES.filter((i) => i.category === 'wellness').length,
  },
];

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllArenas, setShowAllArenas] = useState(false);
  const [selectedComp, setSelectedComp] = useState<Competition | null>(null);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [initCat, setInitCat] = useState<InitiativeCategory>('all');
  const [selectedInit, setSelectedInit] = useState<Initiative | null>(null);
  const [openFaq, setOpenFaq] = useState<string>(FAQS[0].id);

  // Interactive 30s Prompt mini-player (echoing reference "Mediterranean Vibes" player!)
  const [promptIdx, setPromptIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setPlaying(false);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [playing]);

  const currentFeatured = FEATURED_SLIDES[featuredIdx];
  const activeProject = LIVE_PROJECTS[selectedProjectIdx];
  const ActiveProjectIcon = IconMap[activeProject.iconName] ?? Sparkles;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const list: { id: string; title: string; type: string; open: () => void }[] = [];
    INITIATIVES.forEach((init) => {
      if (init.title.toLowerCase().includes(q) || init.subtitle.toLowerCase().includes(q)) {
        list.push({ id: `i-${init.id}`, title: init.title, type: 'Circle', open: () => setSelectedInit(init) });
      }
    });
    COMPETITIONS.forEach((comp) => {
      if (comp.title.toLowerCase().includes(q) || comp.category.toLowerCase().includes(q)) {
        list.push({ id: `c-${comp.id}`, title: comp.title, type: 'Arena', open: () => setSelectedComp(comp) });
      }
    });
    return list.slice(0, 5);
  }, [searchQuery]);

  const filteredInitiatives = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INITIATIVES.filter((item) => {
      const matchCat = initCat === 'all' || item.category === initCat;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [initCat, searchQuery]);

  const playerPct = ((30 - secondsLeft) / 30) * 100;

  return (
    <div className="space-y-10 pb-6">
      {/* 1. TOP GREETING BAR */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
        <div className="flex items-center justify-between md:justify-start gap-3">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-3xl xl:text-[34px] font-display font-extrabold text-ocean-900 leading-tight flex items-center gap-2">
              Hello, Speaker
              <span className="inline-flex w-8 h-8 rounded-full bg-[#FFCA57]/25 items-center justify-center" aria-hidden="true">
                <Sun className="w-4 h-4 text-amber-500" />
              </span>
            </h1>
            <p className="text-sm text-ocean-900/65 mt-0.5">
              Practice public speaking, join live debates, and grow with 6,000+ builders.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('committee')}
            className="lg:hidden w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-neumorph-sm bg-ocean-700 text-white text-xs font-bold flex items-center justify-center"
            title="Core Committee"
          >
            IU
          </button>
        </div>

        {/* Mobile greeting */}
        <div className="lg:hidden">
          <h1 className="text-2xl font-display font-extrabold text-ocean-900 leading-tight">
            Hello, Speaker
          </h1>
          <p className="text-xs text-ocean-900/65 mt-0.5">
            Free speaking, debates & leadership — 6,000+ builders.
          </p>
        </div>

        {/* Search Pill + Community Avatar */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72 lg:w-80">
            <div className="flex items-center rounded-full bg-white border border-white shadow-neumorph-sm px-4 py-2.5">
              <Search className="w-4 h-4 text-ocean-900/50 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search circles, debates..."
                className="w-full bg-transparent pl-2.5 text-sm text-ocean-900 placeholder:text-ocean-900/45 focus:outline-none"
              />
            </div>

            <AnimatePresence>
              {searchQuery.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="absolute inset-x-0 mt-2 z-30 rounded-2xl bg-white border border-sand-200 shadow-neumorph-lg p-1.5"
                >
                  {searchResults.length === 0 ? (
                    <p className="text-xs text-ocean-900/55 text-center py-3">
                      No matches for &ldquo;{searchQuery}&rdquo;.
                    </p>
                  ) : (
                    searchResults.map((res) => (
                      <button
                        key={res.id}
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          res.open();
                        }}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-sand-100 text-left transition-colors"
                      >
                        <span className="text-xs font-semibold text-ocean-900 truncate">
                          {res.title}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-ocean-50 text-ocean-700 shrink-0">
                          {res.type}
                        </span>
                      </button>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href={LINKS.whatsappCommunity}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex btn-primary !py-2.5 !px-4 shrink-0"
          >
            Join Free
          </a>

          <button
            type="button"
            onClick={() => onNavigate('committee')}
            className="hidden md:flex w-11 h-11 rounded-full overflow-hidden border-[3px] border-white shadow-neumorph-sm bg-gradient-to-br from-ocean-600 to-skyCard text-white font-display font-bold text-xs items-center justify-center shrink-0 hover:scale-105 transition-transform"
            title="Meet Core Committee"
            aria-label="Meet Core Committee"
          >
            IU
          </button>
        </div>
      </header>

      {/* 2. ORGANIC BENTO HERO GRID */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Featured Organic Card */}
        <div className="lg:col-span-8 relative">
          <div className="organic-hero relative overflow-hidden h-[360px] sm:h-[400px] lg:h-[420px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentFeatured.id}
                src={currentFeatured.image}
                alt={currentFeatured.title}
                initial={{ opacity: 0.55, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.55 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </AnimatePresence>
            {/* Rich soft teal-slate scrim on the left for effortless text contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, rgba(12, 45, 59, 0.78) 0%, rgba(12, 45, 59, 0.42) 48%, rgba(12, 45, 59, 0.08) 100%)',
              }}
            />

            <div className="relative z-10 h-full p-7 sm:p-10 flex flex-col justify-between">
              <div className="max-w-md space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/85">
                  {currentFeatured.eyebrow}
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-[1.04] drop-shadow-sm">
                  {currentFeatured.title}
                </h2>
                <p className="font-display text-xl sm:text-2xl font-semibold text-white/95 leading-snug">
                  {currentFeatured.subtitle}
                </p>
                <p className="text-sm text-white/85 leading-relaxed pt-1 max-w-sm">
                  {currentFeatured.description}
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (currentFeatured.route) onNavigate(currentFeatured.route);
                      else if (currentFeatured.sectionId) onNavigate('home', currentFeatured.sectionId);
                    }}
                    className="btn-primary !px-6 !py-2.5"
                  >
                    {currentFeatured.ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Bottom circular photo thumbnails + "+" matching reference! */}
              <div className="flex items-center gap-2.5">
                {FEATURED_SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setFeaturedIdx(i)}
                    aria-label={`Preview ${s.title}`}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-[3px] transition-all shadow-md ${
                      i === featuredIdx
                        ? 'border-white scale-110 ring-2 ring-coral-400'
                        : 'border-white/80 opacity-85 hover:opacity-100 hover:scale-105'
                    }`}
                  >
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onNavigate('matchmaker')}
                  aria-label="Open Circle Matchmaker"
                  title="Find your circle"
                  className="w-11 h-11 rounded-full bg-white text-ocean-900 hover:bg-coral-500 hover:text-white border-2 border-white shadow-md flex items-center justify-center transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Stacked Widgets */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-5 relative">
          {/* Handwritten script tag floating top-left like "Let's Travel" */}
          <div
            aria-hidden="true"
            className="hidden sm:flex flex-col items-start font-script text-3xl leading-[0.88] text-ocean-700 absolute -top-2 -left-12 z-20 -rotate-12 select-none pointer-events-none"
          >
            <span>Let&apos;s</span>
            <span className="text-coral-500 flex items-center gap-1">
              Speak!
              <Sparkles className="w-4 h-4 text-coral-500" />
            </span>
          </div>

          {/* Sky-Blue Organic Live Community Pulse Widget (echoing 26°C Sunny card) */}
          <div className="organic-sky relative p-6 text-white overflow-hidden flex-1 min-h-[210px] flex flex-col justify-center">
            <div
              aria-hidden="true"
              className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-[#FFE47A]/35 blur-xl"
            />
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div>
                <p className="font-display font-extrabold text-5xl leading-none tracking-tight">
                  6,000<span className="text-2xl align-top text-[#FFE47A]">+</span>
                </p>
                <p className="text-sm font-semibold text-white/90 mt-1.5">Active Members</p>
              </div>
              <span className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                <Sun className="w-9 h-9 text-[#FFD95C] fill-[#FFD95C]" />
              </span>
            </div>
            <div className="relative z-10 mt-5 inline-flex items-center gap-2 self-start rounded-full bg-white text-ocean-900 px-4 py-1.5 text-xs font-bold shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-coral-500" />
              45+ Campuses · 100% Free
            </div>
          </div>

          {/* Compact Upcoming Arena Card (echoing Upcoming Trip card) */}
          <div className="card-base p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-ocean-900">Upcoming Arena</h3>
              <button
                type="button"
                onClick={() => onNavigate('home', 'competitions')}
                className="text-xs font-semibold text-coral-600 hover:text-coral-700 inline-flex items-center gap-0.5"
              >
                View All
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                const debate = COMPETITIONS.find((c) => c.id === 'the-great-debate');
                if (debate) setSelectedComp(debate);
              }}
              className="w-full flex items-center gap-3.5 text-left group"
            >
              <img
                src="/images/card-debate.jpg"
                alt="The Great Debate"
                className="w-16 h-16 rounded-2xl object-cover shrink-0 shadow-sm"
              />
              <div className="min-w-0 flex-1">
                <p className="font-display font-bold text-sm text-ocean-900 truncate group-hover:text-coral-600 transition-colors">
                  The Great Debate
                </p>
                <p className="text-xs text-ocean-900/60 flex items-center gap-1.5 mt-1">
                  <Calendar className="w-3.5 h-3.5 text-ocean-600" />
                  Weekly Live Rooms
                </p>
                <p className="text-xs text-ocean-900/60 flex items-center gap-1.5 mt-0.5">
                  <Users className="w-3.5 h-3.5 text-ocean-600" />
                  Open · Unstop Track
                </p>
              </div>
              <span className="circle-coral-btn">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. POPULAR CIRCLES — 4 SUNNY PHOTO CARDS */}
      <section id="popular-circles" className="scroll-mt-10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ocean-900">
              Popular Circles
            </h2>
            <p className="text-sm text-ocean-900/60 mt-0.5">
              Handpicked spaces for your next confidence breakthrough.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setInitCat('all');
              onNavigate('home', 'initiatives');
            }}
            className="btn-secondary !text-coral-600 self-start sm:self-auto"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {POPULAR_CIRCLES.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                if (card.route) onNavigate(card.route);
                else if (card.sectionId) onNavigate('home', card.sectionId);
                else if (card.cat) {
                  setInitCat(card.cat);
                  onNavigate('home', 'initiatives');
                }
              }}
              className="card-base card-hover p-3 text-left group flex flex-col"
            >
              <div className="h-40 w-full rounded-2xl overflow-hidden bg-sand-200 mb-3">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="px-1.5 pb-1 flex items-end justify-between gap-2 flex-1">
                <div>
                  <h3 className="font-display font-bold text-base text-ocean-900 leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs text-ocean-900/55 mt-0.5">{card.subtitle}</p>
                  <p className="inline-flex items-center gap-1 text-xs font-bold text-ocean-900 mt-2">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    {card.rating}
                  </p>
                </div>
                <span className="circle-coral-btn mb-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. BOTTOM EDITORIAL BENTO ROW (Inspiration + Mini 30s Player + 4 Tiles + Map Card) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Inspiration Photo + Interactive 30s Prompt Mini-Player */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative rounded-[28px] overflow-hidden border-[4px] border-white shadow-neumorph min-h-[250px] flex-1 flex items-start p-7">
            <img
              src="/images/sunny-immersion-campus.jpg"
              alt="Speaker Inspiration terrace"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(110deg, rgba(255, 252, 246, 0.88) 0%, rgba(255, 252, 246, 0.45) 52%, transparent 100%)',
              }}
            />
            <div className="relative z-10 max-w-xs space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-ocean-700">
                Speaker Inspiration
              </p>
              <h3 className="font-serif text-3xl font-bold text-ocean-900 leading-tight">
                &ldquo;Discover Your Voice Globally&rdquo;
              </h3>
            </div>
          </div>

          {/* Interactive 30s Speaker Practice Mini-Player (echoing Mediterranean Vibes bar) */}
          <div className="card-base p-4 flex items-center gap-4">
            <img
              src="/images/sunny-hero-speaking.jpg"
              alt="Daily prompt"
              className="w-14 h-14 rounded-2xl object-cover shrink-0 shadow-sm"
            />
            <div className="flex-1 min-w-0">
              <p className="font-display font-bold text-sm text-ocean-900 truncate">
                {SPEAKER_PROMPTS[promptIdx]}
              </p>
              <div className="flex items-center justify-between text-[11px] text-ocean-900/55 mt-0.5 mb-2">
                <span>Daily 30s Practice</span>
                <span className="font-mono font-semibold text-coral-600">{secondsLeft}s</span>
              </div>
              <div className="h-1.5 rounded-full bg-sand-300/80 overflow-hidden">
                <div
                  className="h-full rounded-full bg-coral-500 transition-all duration-300"
                  style={{ width: `${playerPct}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Previous prompt"
                onClick={() => {
                  setPlaying(false);
                  setSecondsLeft(30);
                  setPromptIdx((i) => (i - 1 + SPEAKER_PROMPTS.length) % SPEAKER_PROMPTS.length);
                }}
                className="p-2 rounded-full text-ocean-900/70 hover:text-ocean-900 hover:bg-sand-200 transition-colors"
              >
                <SkipBack className="w-4 h-4 fill-current" />
              </button>
              <button
                type="button"
                aria-label={playing ? 'Pause timer' : 'Start 30s practice timer'}
                onClick={() => setPlaying((p) => !p)}
                className="w-11 h-11 rounded-full bg-ocean-700 hover:bg-ocean-800 text-white flex items-center justify-center shadow-md transition-all"
              >
                {playing ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>
              <button
                type="button"
                aria-label="Next prompt"
                onClick={() => {
                  setPlaying(false);
                  setSecondsLeft(30);
                  setPromptIdx((i) => (i + 1) % SPEAKER_PROMPTS.length);
                }}
                className="p-2 rounded-full text-ocean-900/70 hover:text-ocean-900 hover:bg-sand-200 transition-colors"
              >
                <SkipForward className="w-4 h-4 fill-current" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: 4 Square Quick Icon Tiles + Explore the Reach Map Card */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: 'Booth', icon: Mic, color: 'text-ocean-700 bg-ocean-50', route: 'booth' as RouteId },
              { label: 'Quiz', icon: Compass, color: 'text-coral-500 bg-coral-50', route: 'matchmaker' as RouteId },
              { label: 'Streak', icon: Flame, color: 'text-emerald-600 bg-emerald-50', route: 'streak' as RouteId },
              { label: 'Gallery', icon: Layers, color: 'text-violet-600 bg-violet-50', route: 'gallery' as RouteId },
            ].map((tile) => {
              const Icon = tile.icon;
              return (
                <button
                  key={tile.label}
                  type="button"
                  onClick={() => onNavigate(tile.route)}
                  className="card-base card-hover py-5 px-2 flex flex-col items-center justify-center gap-2.5"
                >
                  <span className={`w-11 h-11 rounded-2xl ${tile.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-bold text-ocean-900">{tile.label}</span>
                </button>
              );
            })}
          </div>

          {/* Explore the Reach Map Card */}
          <div
            className="flex-1 rounded-[28px] border-[4px] border-white shadow-neumorph p-7 relative overflow-hidden flex items-center justify-between gap-4"
            style={{
              background: 'linear-gradient(135deg, #F0F6F7 0%, #DFEFF3 100%)',
            }}
          >
            {/* Subtle dotted world map + coral pins SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 260 150"
              className="hidden sm:block absolute right-0 bottom-0 h-full w-3/5 opacity-80 pointer-events-none"
              fill="none"
            >
              <path
                d="M40 90c14-18 32-24 44-16 8 5 18 0 28-14 14-20 40-26 56-10 12 12 24 8 38 22 10 10 16 24 12 38-6 18-32 28-56 24-22-4-40-18-62-12-20 5-46 2-58-10-8-8-8-14-2-22Z"
                fill="#A5D2DC"
                opacity="0.7"
              />
              <path
                d="M148 34c16-8 44-4 60 8 10 8 14 20 8 28-12 14-34 8-48 2-18-8-34-28-20-38Z"
                fill="#A5D2DC"
                opacity="0.65"
              />
              <path
                d="M84 96 Q142 42 198 62"
                stroke="#0D5B6D"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              <circle cx="84" cy="96" r="7" fill="#F27B57" />
              <circle cx="84" cy="96" r="3" fill="white" />
              <circle cx="198" cy="62" r="7" fill="#F27B57" />
              <circle cx="198" cy="62" r="3" fill="white" />
            </svg>

            <div className="relative z-10 space-y-2.5 max-w-[240px]">
              <h3 className="font-display font-extrabold text-2xl text-ocean-900">
                Explore the Reach
              </h3>
              <p className="text-sm text-ocean-900/65 leading-relaxed">
                45+ campus chapters across India and monthly global meets.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('impact')}
                  className="btn-primary"
                >
                  View Impact
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ACTIVE ARENAS (7 Competitions) */}
      <section id="competitions" className="scroll-mt-10 pt-4 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ocean-900">
              Active Arenas
            </h2>
            <p className="text-sm text-ocean-900/60 mt-0.5">
              Unstop flagships, national debates & weekly speaking challenges.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAllArenas((v) => !v)}
            className="btn-secondary !text-coral-600 self-start sm:self-auto"
          >
            {showAllArenas ? 'Show Top 3' : `View All (${COMPETITIONS.length})`}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(showAllArenas ? COMPETITIONS : COMPETITIONS.slice(0, 3)).map((comp) => (
            <div key={comp.id} className="card-base card-hover p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="badge-pill !bg-coral-50 !text-coral-600 !border-coral-100">
                  {comp.status}
                </span>
                <span className="text-[11px] font-medium text-ocean-900/50">
                  {comp.deadlineLabel}
                </span>
              </div>
              <h3 className="font-display font-bold text-base text-ocean-900 leading-snug">
                {comp.title}
              </h3>
              {comp.prize && (
                <p className="text-xs font-bold text-ocean-700 mt-1.5">{comp.prize}</p>
              )}
              <p className="text-xs text-ocean-900/65 mt-2 line-clamp-2 flex-1 leading-relaxed">
                {comp.summary}
              </p>
              <div className="flex items-center justify-between pt-4 mt-4 border-t border-sand-200">
                <button
                  type="button"
                  onClick={() => setSelectedComp(comp)}
                  className="text-xs font-semibold text-ocean-900/65 hover:text-ocean-900"
                >
                  Details
                </button>
                <a
                  href={comp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-coral-600 hover:text-coral-700"
                >
                  {comp.ctaLabel}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. LIVE PROJECTS (6 Pan-India Tracks) */}
      <section id="live-projects" className="scroll-mt-10 pt-4 space-y-5">
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ocean-900">
            Hands-on Live Projects
          </h2>
          <p className="text-sm text-ocean-900/60 mt-0.5">
            Real audits, research, and campus drives executed across 45+ cities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            {LIVE_PROJECTS.map((proj, idx) => {
              const Icon = IconMap[proj.iconName] ?? Sparkles;
              const active = idx === selectedProjectIdx;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedProjectIdx(idx)}
                  className={`w-full flex items-center justify-between gap-3 p-4 rounded-2xl border text-left transition-all ${
                    active
                      ? 'bg-ocean-700 text-white border-ocean-700 shadow-neumorph'
                      : 'bg-white border-white text-ocean-900 shadow-neumorph-sm hover:bg-sand-50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        active ? 'bg-white/20 text-white' : 'bg-ocean-50 text-ocean-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm truncate">{proj.title}</p>
                      <p className={`text-[11px] truncate ${active ? 'text-white/75' : 'text-ocean-900/50'}`}>
                        {proj.tag}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${active ? 'opacity-100' : 'opacity-40'}`} />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 card-base p-6 sm:p-8">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0.4, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16 }}
              className="space-y-5"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 rounded-2xl bg-ocean-50 text-ocean-700 flex items-center justify-center">
                  <ActiveProjectIcon className="w-6 h-6" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-coral-600">
                    {activeProject.tag}
                  </span>
                  <h3 className="text-2xl font-display font-extrabold text-ocean-900">
                    {activeProject.title}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-ocean-900/75 leading-relaxed">{activeProject.summary}</p>
              <div className="space-y-2">
                {activeProject.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-ocean-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-ocean-900/85">{h}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProject.cities.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-sand-200 text-ocean-800"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="pt-4 border-t border-sand-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-ocean-900/70">
                  <strong className="text-ocean-900">Outcome:</strong> {activeProject.outcome}
                </p>
                <a
                  href={LINKS.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary shrink-0"
                >
                  Collaborate
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. 13 SPECIALIZED ECOSYSTEMS */}
      <section id="initiatives" className="scroll-mt-10 pt-4 space-y-5">
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ocean-900">
              13 Specialized Ecosystems
            </h2>
            <p className="text-sm text-ocean-900/60 mt-0.5">
              Everything under one roof — from theatre and AI circles to startup launchpads.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {INIT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setInitCat(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap border ${
                  initCat === cat.id
                    ? 'bg-ocean-700 text-white border-ocean-700 shadow-sm'
                    : 'bg-white text-ocean-900/75 border-sand-300 hover:border-ocean-300'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredInitiatives.map((item) => {
            const Icon = IconMap[item.iconName] ?? Sparkles;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedInit(item)}
                className="card-base card-hover p-5 text-left flex flex-col group"
              >
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <span className="w-10 h-10 rounded-2xl bg-ocean-50 text-ocean-700 group-hover:bg-ocean-700 group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-sand-200 text-ocean-800">
                    {item.accessLabel}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-ocean-900">{item.title}</h3>
                <p className="text-xs font-semibold text-coral-600 mt-0.5">{item.subtitle}</p>
                <p className="text-xs text-ocean-900/65 mt-2 line-clamp-2 flex-1 leading-relaxed">
                  {item.description}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-ocean-700 mt-4 pt-3 border-t border-sand-200">
                  Learn more
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 8. COLLEGE CHAPTERS (All 7 Benefits) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-4">
        <div className="lg:col-span-4 space-y-4">
          <span className="badge-pill">Campus Chapters</span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ocean-900 leading-tight">
            Launch an official InteractUp chapter
          </h2>
          <p className="text-sm text-ocean-900/65 leading-relaxed">
            Give students priority access to debates, R&D integration, audits, internships, and New
            Delhi immersions.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={LINKS.formPartnerOrCircle}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Open Chapter
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Audit Desk
            </a>
          </div>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {COLLEGE_BENEFITS.map((b, i) => {
            const Icon = IconMap[b.iconName] ?? Sparkles;
            return (
              <div
                key={b.id}
                className={`card-base p-4 flex items-start gap-3.5 ${
                  i === COLLEGE_BENEFITS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <span className="w-9 h-9 rounded-xl bg-coral-50 text-coral-600 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-sm text-ocean-900">{b.title}</h3>
                  <p className="text-xs text-ocean-900/65 mt-0.5 leading-relaxed">{b.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
        {TESTIMONIALS.map((t) => (
          <div key={t.id} className="card-base p-6 flex flex-col justify-between gap-4">
            <div>
              <Quote className="w-6 h-6 text-coral-300 mb-2" />
              <p className="text-sm text-ocean-900/80 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
            </div>
            <div className="flex items-center gap-3 pt-3 border-t border-sand-200">
              <span className="w-9 h-9 rounded-full bg-ocean-700 text-white font-bold text-xs flex items-center justify-center">
                {t.initials}
              </span>
              <div>
                <p className="text-sm font-bold text-ocean-900">{t.name}</p>
                <p className="text-xs text-ocean-900/55">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 10. FAQ */}
      <section className="max-w-4xl mx-auto pt-4 space-y-3">
        <h2 className="text-2xl font-display font-extrabold text-ocean-900 text-center mb-6">
          Frequently Asked Questions
        </h2>
        {FAQS.map((faq) => {
          const isOpen = openFaq === faq.id;
          return (
            <div key={faq.id} className="card-base overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                aria-expanded={isOpen}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
              >
                <span className="font-display font-bold text-sm sm:text-base text-ocean-900">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-ocean-600 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-coral-500' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm text-ocean-900/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </section>

      {/* 11. UNIFIED JOIN PORTAL */}
      <section id="portal" className="scroll-mt-10 pt-4">
        <div
          className="rounded-[32px] border-[4px] border-white shadow-neumorph p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(125deg, #E2F2F8 0%, #FAF8F4 55%, #FFEBE3 100%)',
          }}
        >
          <div className="space-y-2 max-w-xl">
            <span className="badge-pill !bg-white">100% Free for Students</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ocean-900 leading-tight">
              Start your journey in one click
            </h2>
            <p className="text-sm text-ocean-900/70 leading-relaxed">
              Join 6,000+ confident speakers across our official WhatsApp hub, Connect Circles, and
              weekly 4-person fluency coaching batches.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-6 !py-3"
            >
              <MessageCircle className="w-4 h-4" />
              Official WhatsApp
            </a>
            <a
              href={LINKS.formPartnerOrCircle}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !px-5 !py-3"
            >
              Connect Circle
            </a>
            <a
              href={LINKS.formFluency}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !px-5 !py-3"
            >
              Fluency Coaching
            </a>
          </div>
        </div>
      </section>

      {/* Competition Modal */}
      <Modal
        open={!!selectedComp}
        onClose={() => setSelectedComp(null)}
        title={selectedComp?.title ?? ''}
        subtitle={selectedComp ? `${selectedComp.category} · ${selectedComp.format}` : undefined}
      >
        {selectedComp && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <span className="badge-pill !bg-coral-50 !text-coral-600">{selectedComp.status}</span>
              {selectedComp.prize && <span className="badge-pill">{selectedComp.prize}</span>}
            </div>
            <p className="text-sm text-ocean-900/75 leading-relaxed">{selectedComp.summary}</p>
            <div className="flex justify-end gap-3 pt-4 border-t border-sand-200">
              <button type="button" onClick={() => setSelectedComp(null)} className="btn-secondary">
                Close
              </button>
              <a
                href={selectedComp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {selectedComp.ctaLabel}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </Modal>

      {/* Initiative Modal */}
      <Modal
        open={!!selectedInit}
        onClose={() => setSelectedInit(null)}
        title={selectedInit?.title ?? ''}
        subtitle={selectedInit ? `${selectedInit.categoryLabel} · ${selectedInit.accessLabel}` : undefined}
      >
        {selectedInit && (
          <div className="space-y-5">
            <p className="text-sm text-ocean-900/75 leading-relaxed">{selectedInit.description}</p>
            <div className="space-y-2">
              {selectedInit.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-ocean-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-ocean-900/85">{h}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-sand-200">
              <button type="button" onClick={() => setSelectedInit(null)} className="btn-secondary">
                Close
              </button>
              {selectedInit.targetRoute ? (
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedInit.targetRoute!;
                    setSelectedInit(null);
                    onNavigate(target);
                  }}
                  className="btn-primary"
                >
                  {selectedInit.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <a
                  href={selectedInit.ctaUrl ?? LINKS.whatsappCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {selectedInit.ctaLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
