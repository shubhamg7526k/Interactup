import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Mic,
  MicOff,
  RefreshCw,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { RouteId } from '../../types';
import { LINKS, SPEAKER_PROMPTS } from '../../data/interactupData';

interface SpeakerBoothViewProps {
  onNavigate: (route: RouteId) => void;
}

type Stage = 'ready' | 'speaking' | 'done';

const TOTAL_SECONDS = 30;

export const SpeakerBoothView: React.FC<SpeakerBoothViewProps> = ({ onNavigate }) => {
  const [stage, setStage] = useState<Stage>('ready');
  const [promptIdx, setPromptIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [fillerCount, setFillerCount] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const [bars, setBars] = useState<number[]>(Array.from({ length: 24 }, () => 18));
  const timerRef = useRef<number | null>(null);
  const waveRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const stopAll = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (waveRef.current) window.clearInterval(waveRef.current);
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    timerRef.current = null;
    waveRef.current = null;
    rafRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMicActive(false);
  };

  useEffect(() => () => stopAll(), []);

  const startChallenge = async () => {
    stopAll();
    setFillerCount(0);
    setTimeLeft(TOTAL_SECONDS);
    setStage('speaking');

    // Real-time Web Audio AnalyserNode FFT waveform when mic permission is granted
    let usingLiveFft = false;
    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          audioCtxRef.current = ctx;
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          analyser.smoothingTimeConstant = 0.72;
          const source = ctx.createMediaStreamSource(stream);
          source.connect(analyser);
          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          usingLiveFft = true;
          setMicActive(true);

          const renderFft = () => {
            analyser.getByteFrequencyData(dataArray);
            setBars(
              Array.from({ length: 24 }, (_, idx) => {
                const bin = dataArray[Math.min(dataArray.length - 1, idx)] ?? 0;
                return Math.max(12, Math.min(98, Math.round((bin / 255) * 96)));
              }),
            );
            rafRef.current = window.requestAnimationFrame(renderFft);
          };
          rafRef.current = window.requestAnimationFrame(renderFft);
        }
      }
    } catch {
      setMicActive(false);
    }

    if (!usingLiveFft) {
      waveRef.current = window.setInterval(() => {
        setBars((prev) =>
          prev.map((_, idx) => {
            const centerWeight = 1 - Math.abs(idx - 11.5) / 14;
            return Math.round(14 + Math.random() * 68 * Math.max(0.25, centerWeight));
          }),
        );
      }, 140);
    }

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopAll();
          setStage('done');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const finishEarly = () => {
    stopAll();
    setStage('done');
  };

  const nextPrompt = () => {
    setPromptIdx((i) => (i + 1) % SPEAKER_PROMPTS.length);
    if (stage === 'done') {
      setStage('ready');
      setTimeLeft(TOTAL_SECONDS);
      setFillerCount(0);
    }
  };

  const elapsed = TOTAL_SECONDS - timeLeft;
  const pct = ((TOTAL_SECONDS - timeLeft) / TOTAL_SECONDS) * 100;
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  const confidenceScore = Math.max(
    48,
    Math.min(99, Math.round(62 + (elapsed / TOTAL_SECONDS) * 34 - fillerCount * 4)),
  );
  const paceLabel = elapsed >= 22 ? 'Strong Endurance' : elapsed >= 12 ? 'Balanced Sprint' : 'Warm-Up Burst';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="badge-pill bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 mb-3">
            <Mic className="w-3.5 h-3.5" />
            Stage Anxiety Annihilator
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
            The 30-Second Speaker Booth
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
            Hit start, answer a surprise impromptu prompt out loud for 30 seconds, and get an
            instant composure summary. Mic access is completely optional.
          </p>
        </div>
        <button type="button" onClick={nextPrompt} className="btn-secondary self-start md:self-auto">
          <RefreshCw className="w-4 h-4" />
          New Prompt
        </button>
      </div>

      <div className="space-y-6">
        {/* Prompt Box */}
        <div className="rounded-2xl bg-ocean-50/70 border border-ocean-100 p-6 text-center mb-8">
          <p className="text-[11px] font-bold uppercase tracking-widest text-coral-600 mb-2">
            Prompt {promptIdx + 1} of {SPEAKER_PROMPTS.length}
          </p>
          <p className="font-serif text-xl sm:text-2xl font-bold text-ocean-900 leading-snug max-w-2xl mx-auto">
            &ldquo;{SPEAKER_PROMPTS[promptIdx]}&rdquo;
          </p>
        </div>

        {stage === 'ready' && (
          <div className="flex flex-col items-center text-center gap-6 py-4">
            <div className="w-28 h-28 rounded-full bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 flex items-center justify-center">
              <span className="font-mono text-3xl font-bold text-brand-700 dark:text-brand-300">
                30s
              </span>
            </div>
            <button
              type="button"
              onClick={startChallenge}
              className="btn-primary !px-8 !py-3.5 !text-base"
            >
              <Mic className="w-5 h-5" />
              Start 30s Challenge
            </button>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">
              Tip: Focus on opening strong in the first 5 seconds, making one crisp point, and
              ending with a confident pause.
            </p>
          </div>
        )}

        {stage === 'speaking' && (
          <div className="flex flex-col items-center gap-7">
            {/* Timer Ring */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-36 h-36 -rotate-90" viewBox="0 0 136 136">
                <circle
                  cx="68"
                  cy="68"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-200 dark:text-slate-800"
                />
                <circle
                  cx="68"
                  cy="68"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="text-brand-600 dark:text-brand-400 transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-4xl font-bold text-slate-900 dark:text-white">
                  {timeLeft}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  seconds
                </span>
              </div>
            </div>

            {/* Waveform */}
            <div className="w-full max-w-lg h-16 flex items-center justify-center gap-1.5">
              {bars.map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className="w-1.5 rounded-full bg-gradient-to-t from-brand-600 to-emeraldBrand-400 transition-all duration-150"
                />
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              {micActive ? (
                <>
                  <Volume2 className="w-4 h-4 text-emeraldBrand-500" />
                  Microphone live — speak naturally
                </>
              ) : (
                <>
                  <MicOff className="w-4 h-4" />
                  Practice pacing mode (no mic audio recorded)
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setFillerCount((c) => c + 1)}
                className="btn-secondary"
              >
                Log Filler (&ldquo;um/like&rdquo;):{' '}
                <span className="font-mono text-brand-700 dark:text-brand-400 ml-1">
                  {fillerCount}
                </span>
              </button>
              <button
                type="button"
                onClick={finishEarly}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold px-5 py-2.5 text-sm transition-colors"
              >
                <Square className="w-4 h-4 fill-current" />
                Finish Round
              </button>
            </div>
          </div>
        )}

        {stage === 'done' && (
            <div className="rounded-3xl card-base p-6 sm:p-10">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emeraldBrand-50 dark:bg-emeraldBrand-950/60 text-emeraldBrand-700 dark:text-emeraldBrand-300 px-3 py-1 text-xs font-semibold mb-2">
                <Award className="w-3.5 h-3.5" />
                Round Complete
              </span>
              <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                Instant Practice Diagnostics
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-brand-50/70 dark:bg-brand-950/40 border border-brand-100 dark:border-brand-900/60 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                  Confidence Index
                </p>
                <p className="font-display font-extrabold text-4xl text-slate-900 dark:text-white mt-1">
                  {confidenceScore}%
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-ocean-50 border border-ocean-100 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-ocean-700">
                  Time Spoken
                </p>
                <p className="font-display font-extrabold text-4xl text-ocean-900 mt-1">
                  {elapsed}s
                </p>
                <p className="text-xs text-ocean-900/60 mt-1">{paceLabel}</p>
              </div>
              <div className="p-5 rounded-2xl bg-coral-50 border border-coral-100 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-coral-600">
                  Logged Fillers
                </p>
                <p className="font-display font-extrabold text-4xl text-ocean-900 mt-1">
                  {fillerCount}
                </p>
                <p className="text-xs text-ocean-900/60 mt-1">
                  {fillerCount <= 2 ? 'Crisp delivery!' : 'Try pausing silently'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button type="button" onClick={startChallenge} className="btn-secondary">
                <RotateCcw className="w-4 h-4" />
                Retry Same Prompt
              </button>
              <button type="button" onClick={nextPrompt} className="btn-primary">
                Try Another Prompt
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={LINKS.formFluency}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-emeraldBrand-700 dark:text-emeraldBrand-400 hover:underline px-2 py-2"
              >
                Join Free Live Fluency Pod →
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
