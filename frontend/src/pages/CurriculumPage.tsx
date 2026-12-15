import { Check, Code2, HelpCircle, Lock, Play, Sparkles, Star } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthGateModal } from '../components/LessonModal';
import { PixelHourglassLoader, RetroCoinAnimation } from '../components/LottieWidgets';
import { MascotSpeechBubble, OwlMascot } from '../components/OwlMascot';
import { useAuth } from '../context/AuthContext';
import { fetchCurriculum } from '../services/api';
import type { ModuleItem } from '../types/pyrex';

// Staggered horizontal offsets creating a Duolingo-style winding vertical path
const WINDING_OFFSETS = ['translate-x-0', 'translate-x-10 sm:translate-x-16', 'translate-x-0', '-translate-x-10 sm:-translate-x-16'];

export function CurriculumPage() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [modules, setModules] = useState<ModuleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [gateModalModule, setGateModalModule] = useState<string | undefined>(undefined);
  const [gateOpen, setGateOpen] = useState(false);

  const loadCurriculum = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCurriculum();
      setModules(data.modules);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not load curriculum. Ensure the FastAPI backend is running on port 8000.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCurriculum();
  }, [loadCurriculum, isAuthenticated]);

  const handleOpenLockedModal = (moduleTitle: string) => {
    setGateModalModule(moduleTitle);
    setGateOpen(true);
  };

  return (
    <div className="bg-pixel-grid min-h-screen bg-[#0B101E] pb-20 pt-8 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top Banner */}
        <div className="mb-10 flex flex-col items-start justify-between gap-6 rounded-3xl border-2 border-[#263640] bg-[#131F24] p-6 shadow-xl sm:flex-row sm:items-center">
          <div>
            <span className="font-pixel text-[10px] uppercase tracking-widest text-[#FF9600]">
              Python Adventure Path
            </span>
            <h1 className="font-silkscreen mt-2 text-2xl font-bold text-white sm:text-3xl">
              Your Learning Quest
            </h1>
            <p className="mt-1.5 text-sm font-semibold text-slate-300">
              {isAuthenticated && user
                ? `Welcome back, ${user.username}! All 4 chapters are unlocked.`
                : 'Chapter 1 is unlocked for everyone! Sign in anytime to unlock Chapters 2–4 and save your XP.'}
            </p>
          </div>

          <MascotSpeechBubble mood={isAuthenticated ? 'celebrating' : 'happy'} owlSize={64}>
            <p className="text-xs font-bold text-slate-200 sm:text-sm">
              {isAuthenticated
                ? 'Every cleared node boosts your XP & streak!'
                : 'Click the glowing Lesson 1 node below to start coding right now!'}
            </p>
          </MascotSpeechBubble>
        </div>

        {loading ? (
          <div className="flex min-h-[320px] items-center justify-center rounded-3xl border-2 border-[#1E293B] bg-[#131F24]/70">
            <PixelHourglassLoader size={56} label="Loading Your Quest Map..." />
          </div>
        ) : error ? (
          <div className="rounded-3xl border-2 border-rose-500/40 bg-[#131F24] p-8 text-center">
            <OwlMascot size={78} mood="thinking" className="mx-auto mb-4" />
            <h2 className="font-silkscreen text-lg font-bold text-white">
              Backend Connection Needed
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">{error}</p>
            <button
              type="button"
              onClick={() => void loadCurriculum()}
              className="btn-3d mt-5 rounded-2xl border-b-4 border-[#1899D6] bg-[#1CB0F6] px-6 py-2.5 text-sm font-black uppercase tracking-wider text-[#0B101E] active:border-b-0"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <div className="space-y-14">
            {modules.map((mod) => {
              const locked = mod.is_locked;
              const completedInMod = mod.lessons.filter((l) => l.is_completed).length;

              return (
                <section key={mod.id} className="relative">
                  {/* Chapter Banner Header */}
                  <div
                    className={`rounded-3xl border-2 p-5 shadow-lg sm:p-6 ${
                      locked
                        ? 'border-[#263640] bg-[#131F24]/70 opacity-85'
                        : 'border-b-4 bg-[#131F24]'
                    }`}
                    style={!locked ? { borderColor: mod.theme_color } : undefined}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className="rounded-lg px-2.5 py-0.5 font-pixel text-[10px] font-bold uppercase text-[#0B101E]"
                            style={{ backgroundColor: locked ? '#475569' : mod.theme_color }}
                          >
                            {mod.difficulty}
                          </span>
                          <span className="inline-flex items-center gap-1 font-silkscreen text-xs font-bold text-[#FF9600]">
                            <RetroCoinAnimation size={18} />+{mod.xp_reward} XP
                          </span>
                          {!locked && (
                            <span className="text-xs font-extrabold text-[#58CC02]">
                              {completedInMod}/{mod.lessons.length} Cleared
                            </span>
                          )}
                        </div>
                        <h2 className="font-silkscreen mt-2 text-xl font-bold text-white sm:text-2xl">
                          {mod.title}
                        </h2>
                        <p className="mt-1 text-sm font-semibold text-slate-300">{mod.subtitle}</p>
                      </div>

                      {locked ? (
                        <button
                          type="button"
                          onClick={() => handleOpenLockedModal(mod.title)}
                          className="btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-[#37464F] border-b-4 bg-[#202F36] px-4 py-2.5 text-xs font-black uppercase tracking-wider text-[#FF9600] hover:border-[#FF9600] active:border-b-2"
                        >
                          <Lock className="h-4 w-4" />
                          Unlock Chapter
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#58CC02]/40 bg-[#58CC02]/15 px-3.5 py-2 text-xs font-black uppercase tracking-wider text-[#89E219]">
                          <Sparkles className="h-4 w-4" />
                          Unlocked
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Winding Staggered Lesson Path */}
                  <div className="relative mt-8 flex flex-col items-center gap-7">
                    {/* Side Cheering Owl on Module 1 */}
                    {mod.order_index === 1 && (
                      <div className="pointer-events-none hidden lg:block absolute right-6 top-16">
                        <div className="animate-float-slow flex flex-col items-center">
                          <OwlMascot size={86} mood="happy" />
                          <span className="mt-2 rounded-xl border border-[#334155] bg-[#131F24] px-3 py-1 text-xs font-extrabold text-[#FF9600]">
                            Start here!
                          </span>
                        </div>
                      </div>
                    )}

                    {mod.lessons.map((lesson, idx) => {
                      const offsetClass = WINDING_OFFSETS[idx % WINDING_OFFSETS.length];
                      const isDone = lesson.is_completed;
                      const isFirstUnlocked = !locked && idx === 0 && !isDone;

                      return (
                        <div
                          key={lesson.id}
                          className={`relative flex flex-col items-center ${offsetClass}`}
                        >
                          {/* Connector vertical rail */}
                          {idx < mod.lessons.length - 1 && (
                            <div
                              aria-hidden="true"
                              className="absolute top-20 h-10 w-1.5 rounded-full bg-[#263640]"
                            />
                          )}

                          {isFirstUnlocked && (
                            <span className="mb-2 animate-bounce rounded-xl border-2 border-[#FF9600] bg-[#131F24] px-3 py-1 font-pixel text-[9px] uppercase text-[#FF9600] shadow-md">
                              Start
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              if (locked) {
                                handleOpenLockedModal(mod.title);
                              } else {
                                navigate(`/lesson/${mod.id}/${lesson.id}`);
                              }
                            }}
                            aria-label={
                              locked
                                ? `${lesson.title} (Locked — sign in to unlock)`
                                : `Open lesson ${lesson.title}`
                            }
                            className={`btn-3d group relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] shadow-xl transition-transform hover:scale-105 active:border-b-0 ${
                              locked
                                ? 'border-[#1E293B] bg-[#202F36] text-slate-500'
                                : isDone
                                  ? 'border-[#46A302] bg-[#58CC02] text-[#0B101E]'
                                  : 'border-[#CC7700] bg-[#FF9600] text-[#0B101E]'
                            }`}
                          >
                            {locked ? (
                              <Lock className="h-7 w-7" />
                            ) : isDone ? (
                              <Check className="h-8 w-8 stroke-[3]" />
                            ) : lesson.lesson_type === 'quiz' ? (
                              <HelpCircle className="h-8 w-8 stroke-[2.5]" />
                            ) : idx === 0 ? (
                              <Play className="h-8 w-8 fill-current" />
                            ) : idx === mod.lessons.length - 1 ? (
                              <Star className="h-8 w-8 fill-current" />
                            ) : (
                              <Code2 className="h-8 w-8 stroke-[2.5]" />
                            )}
                          </button>

                          <div className="mt-2.5 text-center">
                            <p
                              className={`text-sm font-extrabold ${
                                locked ? 'text-slate-500' : 'text-white'
                              }`}
                            >
                              {lesson.title}
                            </p>
                            <p className="text-xs font-bold text-slate-400">
                              {locked ? 'Locked' : `+${lesson.xp_reward} XP`}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>

      {/* Native <dialog> Auth Gate Modal */}
      <AuthGateModal
        open={gateOpen}
        moduleTitle={gateModalModule}
        onClose={() => setGateOpen(false)}
      />
    </div>
  );
}
