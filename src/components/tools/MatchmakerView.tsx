import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Compass, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { RouteId } from '../../types';
import { INITIATIVES, LINKS } from '../../data/interactupData';
import { IconMap } from '../IconMap';

interface MatchmakerViewProps {
  onNavigate: (route: RouteId) => void;
}

const QUESTIONS = [
  {
    id: 'profile',
    prompt: 'Which best describes you today?',
    options: [
      { id: 'student', label: 'College Student', sub: 'UG/PG across any discipline' },
      { id: 'pro', label: 'Working Professional', sub: 'Early-career or domain specialist' },
      { id: 'founder', label: 'Builder / Aspiring Founder', sub: 'Working on ideas or startups' },
    ],
  },
  {
    id: 'goal',
    prompt: 'What is your #1 goal for the next 60 days?',
    options: [
      { id: 'speaking', label: 'Conquer stage fear & speak fluently', sub: 'Debates, JAM, theatre & pacing' },
      { id: 'career', label: 'Level up career, AI & live projects', sub: 'Audits, valuations, LinkedIn & interviews' },
      { id: 'friends', label: 'Make genuine friends & grow globally', sub: 'Wellness mixers & global delegates' },
    ],
  },
  {
    id: 'style',
    prompt: 'How do you like learning best?',
    options: [
      { id: 'small', label: 'Small intimate pods (4–7 peers)', sub: 'Safe feedback, deeper bonds' },
      { id: 'arena', label: 'Live stages & competitions', sub: 'Debates, hackathons & pitches' },
      { id: 'field', label: 'Hands-on execution & projects', sub: 'Audits, research & campus drives' },
    ],
  },
];

export const MatchmakerView: React.FC<MatchmakerViewProps> = ({ onNavigate }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const completed = step >= QUESTIONS.length;

  const recommendations = useMemo(() => {
    const scores = INITIATIVES.map((init) => {
      let score = 0;
      if (answers.profile === 'student' && ['core-student', 'fluency-sessions', 'live-projects-init'].includes(init.id)) score += 3;
      if (answers.profile === 'pro' && ['professionals', 'mind-nutrients', 'linkedin-branding'].includes(init.id)) score += 4;
      if (answers.profile === 'founder' && ['startup-group', 'blueprint-syndicate', 'inspire-talk'].includes(init.id)) score += 4;

      if (answers.goal === 'speaking' && init.category === 'soft-skills') score += 4;
      if (answers.goal === 'career' && init.category === 'careers') score += 3;
      if (answers.goal === 'friends' && init.category === 'wellness') score += 4;

      if (answers.style === 'small' && ['fluency-sessions', 'mind-nutrients', 'connect-circle'].includes(init.id)) score += 3;
      if (answers.style === 'arena' && ['inspire-talk', 'theatre-group', 'core-student'].includes(init.id)) score += 3;
      if (answers.style === 'field' && init.category === 'execution') score += 4;
      return { init, score };
    });

    return scores
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((s) => s.init);
  }, [answers]);

  const handleSelect = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  const progress = Math.min(100, Math.round((step / QUESTIONS.length) * 100));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      <div>
        <span className="badge-pill bg-emeraldBrand-50 dark:bg-emeraldBrand-950/60 text-emeraldBrand-700 dark:text-emeraldBrand-300 mb-3">
          <Compass className="w-3.5 h-3.5" />
          Interactive Quiz
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
          Find your perfect InteractUp circle
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base">
          Answer 3 quick questions and we&apos;ll match you with the best free circles for your
          goals.
        </p>
      </div>

      <div className="card-base p-6 sm:p-8 shadow-elevated">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            <span>{completed ? 'Matches Ready' : `Question ${step + 1} of ${QUESTIONS.length}`}</span>
            <span className="font-mono">{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-600 to-emeraldBrand-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {!completed ? (
          <motion.div
            key={QUESTIONS[step].id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
              {QUESTIONS[step].prompt}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {QUESTIONS[step].options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelect(QUESTIONS[step].id, opt.id)}
                  className="p-5 rounded-2xl border border-sand-300 bg-white hover:border-coral-400 hover:bg-coral-50/40 text-left transition-all flex flex-col gap-1.5 group shadow-neumorph-sm"
                >
                  <span className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-300">
                    {opt.label}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {opt.sub}
                  </span>
                </button>
              ))}
            </div>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                ← Previous question
              </button>
            )}
          </motion.div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-emeraldBrand-700 dark:text-emeraldBrand-400 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                Your Top 3 Recommended Circles
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake Quiz
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendations.map((rec, i) => {
                const Icon = IconMap[rec.iconName] ?? Compass;
                return (
                  <div
                    key={rec.id}
                    className={`rounded-2xl p-5 border flex flex-col ${
                      i === 0
                        ? 'border-brand-400 dark:border-brand-600 bg-brand-50/50 dark:bg-brand-950/30'
                        : 'border-sand-300 bg-white shadow-neumorph-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="w-9 h-9 rounded-xl bg-ocean-50 border border-ocean-100 flex items-center justify-center text-ocean-700">
                        <Icon className="w-4 h-4" />
                      </span>
                      {i === 0 && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-700 text-white">
                          Best Match
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                      {rec.title}
                    </h3>
                    <p className="text-xs font-medium text-emeraldBrand-700 dark:text-emeraldBrand-400 mt-0.5">
                      {rec.subtitle}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed flex-1">
                      {rec.description}
                    </p>
                    <div className="mt-4 pt-3 border-t border-sand-200">
                      {rec.targetRoute ? (
                        <button
                          type="button"
                          onClick={() => onNavigate(rec.targetRoute!)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 dark:text-brand-400"
                        >
                          {rec.ctaLabel}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <a
                          href={rec.ctaUrl ?? LINKS.whatsappCommunity}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 dark:text-brand-400"
                        >
                          {rec.ctaLabel}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
