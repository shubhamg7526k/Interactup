import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Flame,
  Search,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { RouteId } from '../../types';
import { LEADERBOARD_PREVIEW, VERIFIED_CERTIFICATES } from '../../data/interactupData';

interface StreakArenaViewProps {
  onNavigate: (route: RouteId) => void;
}

export const StreakArenaView: React.FC<StreakArenaViewProps> = ({ onNavigate }) => {
  const [certInput, setCertInput] = useState('');
  const [checkedId, setCheckedId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'streak' | 'blocks'>('streak');

  const handleVerify = (e?: React.FormEvent, preset?: string) => {
    e?.preventDefault();
    const id = (preset ?? certInput).trim().toUpperCase();
    if (preset) setCertInput(preset);
    setCheckedId(id || null);
  };

  const result = checkedId ? VERIFIED_CERTIFICATES[checkedId] : undefined;

  const sortedPlayers = [...LEADERBOARD_PREVIEW].sort((a, b) =>
    sortBy === 'streak' ? b.streak - a.streak : b.blocks - a.blocks,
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

      <div>
        <span className="badge-pill bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 mb-3">
          <Flame className="w-3.5 h-3.5" />
          Streak Arena & Credentials
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
          Progressive Block Conquest & Certificate Verification
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
          Verify any InteractUp certificate ID instantaneously, and preview how consistent speakers
          climb the community streak ladder.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Certificate Verifier */}
        <div className="lg:col-span-5 card-base p-6 sm:p-7 space-y-5 shadow-elevated">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-emeraldBrand-50 dark:bg-emeraldBrand-950/60 text-emeraldBrand-700 dark:text-emeraldBrand-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Verify Certificate by ID
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Instant credential check
              </p>
            </div>
          </div>

          <form onSubmit={handleVerify} className="space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
                placeholder="e.g. IU-CERT-2026-0001"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sand-100 border border-sand-300 text-sm font-mono text-ocean-900 placeholder:text-ocean-900/40 focus:outline-none focus:ring-2 focus:ring-ocean-400/40 focus:border-ocean-500"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Verify Credential
            </button>
          </form>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Try sample IDs
            </p>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(VERIFIED_CERTIFICATES).map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleVerify(undefined, sample)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-brand-100 dark:hover:bg-brand-900/40 transition-colors"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          {checkedId && result && (
            <div className="p-4 rounded-xl bg-emeraldBrand-50 dark:bg-emeraldBrand-950/40 border border-emeraldBrand-200 dark:border-emeraldBrand-800 space-y-2">
              <div className="flex items-center gap-2 text-emeraldBrand-700 dark:text-emeraldBrand-300 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                Verified InteractUp Certificate
              </div>
              <div className="text-xs space-y-1 text-slate-700 dark:text-slate-200">
                <p>
                  <span className="text-slate-500">ID:</span>{' '}
                  <span className="font-mono font-semibold">{checkedId}</span>
                </p>
                <p>
                  <span className="text-slate-500">Holder:</span> <strong>{result.holder}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Program:</span> {result.program}
                </p>
                <p>
                  <span className="text-slate-500">Tier:</span> {result.tier} · Issued{' '}
                  {result.issued}
                </p>
              </div>
            </div>
          )}

          {checkedId && !result && (
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-300">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                No local sample record matched <span className="font-mono font-bold">{checkedId}</span>.
                Try one of the sample IDs above or verify directly with the InteractUp team.
              </div>
            </div>
          )}
        </div>

        {/* Conquest Leaderboard Preview */}
        <div className="lg:col-span-7 card-base p-6 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  Conquest Leaderboard
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                  Preview
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Sample weekly rankings (live season sync requires member sign-in).
              </p>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start">
              <button
                type="button"
                onClick={() => setSortBy('streak')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  sortBy === 'streak'
                    ? 'bg-ocean-700 text-white shadow-sm'
                    : 'text-ocean-900/60 hover:text-ocean-900'
                }`}
              >
                By Streak
              </button>
              <button
                type="button"
                onClick={() => setSortBy('blocks')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  sortBy === 'blocks'
                    ? 'bg-ocean-700 text-white shadow-sm'
                    : 'text-ocean-900/60 hover:text-ocean-900'
                }`}
              >
                By Blocks
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedPlayers.map((player, index) => (
              <div
                key={player.name}
                className="py-3.5 flex items-center justify-between gap-4 hover:bg-sand-100 -mx-2 px-2 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg font-mono font-bold text-xs flex items-center justify-center shrink-0 ${
                      index === 0
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                        : index === 1
                        ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                        : index === 2
                        ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    #{index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                      {player.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {player.campus} · {player.badge}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-5 shrink-0 text-right">
                  <div>
                    <p className="font-mono font-bold text-sm text-brand-700 dark:text-brand-400">
                      {player.streak}d
                    </p>
                    <p className="text-[10px] text-slate-400 uppercase">Streak</p>
                  </div>
                  <div>
                    <p className="font-mono font-bold text-sm text-emeraldBrand-700 dark:text-emeraldBrand-400">
                      {player.blocks}
                    </p>
                    <p className="text-[10px] text-slate-400 uppercase">Blocks</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-ocean-50 border border-ocean-100 flex items-center gap-3 text-xs text-ocean-800">
            <Award className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
            Consistent speakers earn verified badges & priority slots for national showcases.
          </div>
        </div>
      </div>
    </div>
  );
};
