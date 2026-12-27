import React, { useEffect, useState } from 'react';
import { RouteId } from './types';
import { SidebarRail } from './components/SidebarRail';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { SpeakerBoothView } from './components/tools/SpeakerBoothView';
import { MatchmakerView } from './components/tools/MatchmakerView';
import { StreakArenaView } from './components/tools/StreakArenaView';
import { ImmersionView } from './components/tools/ImmersionView';
import {
  AnnouncementsView,
  CommitteeView,
  GalleryView,
  ImpactView,
  NutrientsView,
  StartupView,
} from './components/CommunityViews';

const VALID_ROUTES: RouteId[] = [
  'home',
  'booth',
  'matchmaker',
  'streak',
  'immersion',
  'gallery',
  'impact',
  'committee',
  'startup',
  'nutrients',
  'announcements',
];

function getInitialRoute(): RouteId {
  const hash = window.location.hash.replace('#', '').split('?')[0] as RouteId;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export function App() {
  const [route, setRoute] = useState<RouteId>(getInitialRoute);

  // Sunny warm cream & ocean-teal theme (light mode)
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    const onHashChange = () => setRoute(getInitialRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (
      !window.location.hash.includes('popular-circles') &&
      !window.location.hash.includes('competitions') &&
      !window.location.hash.includes('initiatives') &&
      !window.location.hash.includes('live-projects') &&
      !window.location.hash.includes('portal')
    ) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [route]);

  const handleNavigate = (target: RouteId, sectionId?: string) => {
    setRoute(target);
    window.history.replaceState(
      null,
      '',
      target === 'home' ? (sectionId ? `#${sectionId}` : '#home') : `#${target}`,
    );
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="min-h-screen">
      <SidebarRail route={route} onNavigate={handleNavigate} />

      <div className="lg:pl-[122px] px-4 sm:px-6 lg:pr-8 max-w-[1460px] mx-auto pt-5">
        <main>
          {route === 'home' && <HomeView onNavigate={handleNavigate} />}
          {route === 'booth' && <SpeakerBoothView onNavigate={handleNavigate} />}
          {route === 'matchmaker' && <MatchmakerView onNavigate={handleNavigate} />}
          {route === 'streak' && <StreakArenaView onNavigate={handleNavigate} />}
          {route === 'immersion' && <ImmersionView onNavigate={handleNavigate} />}
          {route === 'gallery' && <GalleryView onNavigate={handleNavigate} />}
          {route === 'impact' && <ImpactView onNavigate={handleNavigate} />}
          {route === 'committee' && <CommitteeView onNavigate={handleNavigate} />}
          {route === 'startup' && <StartupView onNavigate={handleNavigate} />}
          {route === 'nutrients' && <NutrientsView onNavigate={handleNavigate} />}
          {route === 'announcements' && <AnnouncementsView onNavigate={handleNavigate} />}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}

export default App;
