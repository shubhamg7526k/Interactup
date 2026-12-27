import React from 'react';
import { ArrowUpRight, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { RouteId } from '../types';
import { Logo } from './Logo';
import { LINKS } from '../data/interactupData';

interface FooterProps {
  onNavigate: (route: RouteId, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-14 pb-24 lg:pb-10">
      <div className="card-base p-7 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <button type="button" onClick={() => onNavigate('home')} className="text-left">
              <Logo />
            </button>
            <p className="text-sm text-ocean-900/65 leading-relaxed max-w-xs">
              A 100% free global community of 6,000+ speakers, students, and builders growing
              beyond limits.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                { href: LINKS.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: LINKS.instagram, icon: Instagram, label: 'Instagram' },
                { href: LINKS.whatsappCommunity, icon: MessageCircle, label: 'WhatsApp' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`InteractUp on ${s.label}`}
                    className="w-9 h-9 rounded-full bg-sand-100 border border-sand-300 hover:bg-ocean-700 hover:border-ocean-700 hover:text-white flex items-center justify-center text-ocean-700 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ocean-900/45 mb-3">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Home Lounge', action: () => onNavigate('home') },
                { label: 'Popular Circles', action: () => onNavigate('home', 'popular-circles') },
                { label: 'Active Arenas', action: () => onNavigate('home', 'competitions') },
                { label: '13+ Ecosystems', action: () => onNavigate('home', 'initiatives') },
                { label: 'Impact Report', action: () => onNavigate('impact') },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="text-ocean-900/70 hover:text-coral-600 font-medium transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ocean-900/45 mb-3">
              Hub & Tools
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: '30s Speaker Booth', route: 'booth' as RouteId },
                { label: 'Circle Matchmaker', route: 'matchmaker' as RouteId },
                { label: 'Streak & Certificates', route: 'streak' as RouteId },
                { label: 'New Delhi Immersion', route: 'immersion' as RouteId },
                { label: 'Event Gallery', route: 'gallery' as RouteId },
                { label: 'Startup Launchpad', route: 'startup' as RouteId },
                { label: 'Mind Nutrients', route: 'nutrients' as RouteId },
                { label: 'Announcements', route: 'announcements' as RouteId },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-ocean-900/70 hover:text-coral-600 font-medium transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-ocean-900/45">
              Partnerships & Core
            </h4>
            <p className="text-sm text-ocean-900/65 leading-relaxed">
              Launch a college chapter, plan an immersion cohort, or partner on Pan-India audits.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Chat on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('committee')}
                className="btn-secondary !py-2 !px-4 !text-xs"
              >
                Core Committee
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-sand-300/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ocean-900/50">
          <p>© 2026 InteractUp Community. All rights reserved. Built for students & builders.</p>
          <p className="font-mono text-[11px]">6,000+ Members · 45+ Campuses · 100% Free</p>
        </div>
      </div>
    </footer>
  );
};
