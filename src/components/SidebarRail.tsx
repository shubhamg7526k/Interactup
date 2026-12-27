import React from 'react';
import { Compass, Heart, Home, MessageCircle, Mic, Plane, Trophy } from 'lucide-react';
import { RouteId } from '../types';
import { Logo } from './Logo';
import { LINKS } from '../data/interactupData';

interface SidebarRailProps {
  route: RouteId;
  onNavigate: (route: RouteId, sectionId?: string) => void;
}

const RAIL_ITEMS: {
  id: string;
  label: string;
  icon: React.FC<{ className?: string }>;
  activeRoutes: RouteId[];
  onSelect: (onNavigate: (r: RouteId, s?: string) => void) => void;
}[] = [
  {
    id: 'home',
    label: 'Home',
    icon: Home,
    activeRoutes: ['home'],
    onSelect: (go) => go('home'),
  },
  {
    id: 'explore',
    label: 'Explore',
    icon: Compass,
    activeRoutes: ['matchmaker', 'gallery', 'nutrients'],
    onSelect: (go) => go('matchmaker'),
  },
  {
    id: 'arenas',
    label: 'Arenas',
    icon: Trophy,
    activeRoutes: ['streak', 'startup', 'announcements'],
    onSelect: (go) => go('home', 'competitions'),
  },
  {
    id: 'booth',
    label: 'Booth',
    icon: Mic,
    activeRoutes: ['booth'],
    onSelect: (go) => go('booth'),
  },
  {
    id: 'immersion',
    label: 'Immersion',
    icon: Plane,
    activeRoutes: ['immersion'],
    onSelect: (go) => go('immersion'),
  },
  {
    id: 'impact',
    label: 'Impact',
    icon: Heart,
    activeRoutes: ['impact', 'committee'],
    onSelect: (go) => go('impact'),
  },
];

export const SidebarRail: React.FC<SidebarRailProps> = ({ route, onNavigate }) => {
  return (
    <>
      {/* Desktop Left Floating Vertical Cream Pill Rail */}
      <aside
        aria-label="Primary navigation"
        className="hidden lg:flex fixed left-5 top-5 bottom-5 w-[86px] z-40 flex-col items-center justify-between py-5 px-2 rounded-[40px] bg-white/90 backdrop-blur-xl border border-white shadow-neumorph overflow-y-auto"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-ocean-500 rounded-2xl p-1"
          aria-label="InteractUp Home"
        >
          <Logo compact />
        </button>

        <nav className="flex flex-col items-center gap-2 w-full my-2">
          {RAIL_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.activeRoutes.includes(route);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => item.onSelect(onNavigate)}
                title={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={`w-[68px] py-2.5 rounded-[18px] flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
                  isActive
                    ? 'bg-ocean-700 text-white shadow-md scale-[1.03]'
                    : 'text-ocean-900/65 hover:text-ocean-900 hover:bg-sand-200/80'
                }`}
              >
                <Icon className="w-[18px] h-[18px]" />
                <span className="text-[10px] font-semibold leading-none">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <a
          href={LINKS.whatsappCommunity}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-coral-500 hover:bg-coral-600 text-white flex items-center justify-center shadow-coral transition-all shrink-0"
          title="Join WhatsApp Community"
          aria-label="Join WhatsApp Community"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </aside>

      {/* Mobile Bottom Floating Pill Dock */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed bottom-3 inset-x-2 z-40 rounded-3xl bg-white/95 backdrop-blur-xl border border-white shadow-neumorph-lg px-1.5 py-1.5 flex items-center justify-around gap-0.5"
      >
        {RAIL_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.activeRoutes.includes(route);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => item.onSelect(onNavigate)}
              className={`flex flex-col items-center justify-center gap-0.5 px-2 py-2 rounded-2xl transition-all flex-1 min-w-0 ${
                isActive ? 'bg-ocean-700 text-white shadow-sm' : 'text-ocean-900/65'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[9px] font-semibold leading-none truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
