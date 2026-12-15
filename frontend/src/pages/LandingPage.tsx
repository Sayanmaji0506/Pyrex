import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Check,
  Code2,
  Compass,
  Flame,
  Lock,
  Play,
  Sparkles,
  Terminal,
  Trophy,
  Unlock,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RetroCoinAnimation, SlitheringLoaderBar } from '../components/LottieWidgets';
import { OwlMascot } from '../components/OwlMascot';
import { ChapterPixelArt, PixelHeroLandscape, PixelTownBanner } from '../components/PixelArt';
import { RiveMascot } from '../components/RiveMascot';
import { SnakeHeroGame } from '../components/SnakeHeroGame';
import { useAuth } from '../context/AuthContext';
import { useMascot } from '../context/MascotContext';
import { runPythonCode } from '../services/api';

const CURRENT_YEAR = new Date().getFullYear();

const OWL_JOKES = [
  'Why do programmers prefer dark mode? Because light attracts bugs!',
  'There are 10 kinds of coders: those who understand binary and those who just unlocked Chapter 1.',
  'Why did the Python developer stay calm? Because they had no semicolons to lose!',
  'Hoot! A clean `print()` today keeps the SyntaxError away.',
];

const CHAPTER_PREVIEWS = [
  {
    chapter: 1,
    title: 'Chapter 1: Hello World',
    subtitle: 'Python Basics & Print Statements',
    difficulty: 'Beginner',
    xp: 120,
    badge: 'First Hoot',
    color: '#FF9600',
    unlocked: true,
  },
  {
    chapter: 2,
    title: 'Chapter 2: Variables & Control Flow',
    subtitle: 'Variables, Types & If/Else Logic',
    difficulty: 'Beginner+',
    xp: 150,
    badge: 'Pathfinder',
    color: '#1CB0F6',
    unlocked: false,
  },
  {
    chapter: 3,
    title: 'Chapter 3: Loops & Functions',
    subtitle: 'For/While Loops & Reusable Spells',
    difficulty: 'Intermediate',
    xp: 180,
    badge: 'Loop Wizard',
    color: '#58CC02',
    unlocked: false,
  },
  {
    chapter: 4,
    title: 'Chapter 4: Data Structures',
    subtitle: 'Lists, Dictionaries & Comprehensions',
    difficulty: 'Advanced',
    xp: 220,
    badge: 'Guild Architect',
    color: '#CE82FF',
    unlocked: false,
  },
];

const TIER_CARDS = [
  {
    name: 'Explorer Pass',
    price: 'Free',
    accent: '#58CC02',
    border: 'border-[#58CC02]/50',
    perks: ['Full Chapter 1 Access', 'Playable Python Sandbox', 'XP & High-Score Tracking'],
    cta: 'Start Free',
    to: '/learn',
  },
  {
    name: 'Guild Adventurer',
    price: '$0 Account',
    accent: '#FF9600',
    border: 'border-[#FF9600]/60',
    perks: ['All 4 RPG Chapters Unlocked', 'Saved Streaks & Badges', 'Full Lesson Checkpoints'],
    cta: 'Unlock All Chapters',
    to: '/login?mode=signup',
  },
];

export function LandingPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { setCurious, triggerCelebrate } = useMascot();
  const [jokeIdx, setJokeIdx] = useState(0);
  const [demoCode, setDemoCode] = useState(
    'hero = "Pip"\nxp = 150\nprint(f"{hero} leveled up to {xp} XP!")\n'
  );
  const [demoOutput, setDemoOutput] = useState('Pip leveled up to 150 XP!');
  const [demoFeedback, setDemoFeedback] = useState(
    'Try editing the message or XP and press Run to test live Python!'
  );
  const [isRunningDemo, setIsRunningDemo] = useState(false);

  const handleRunDemo = async () => {
    setIsRunningDemo(true);
    try {
      const res = await runPythonCode(demoCode);
      if (res.success) {
        setDemoOutput(res.stdout || '(No output printed)');
        setDemoFeedback('Hoot-ray! Executed cleanly in our Python sandbox!');
        triggerCelebrate();
      } else {
        setDemoOutput(res.error || 'Error');
        setDemoFeedback('Ooh, check your syntax—even owls trip on missing quotes!');
      }
    } catch {
      const match = demoCode.match(/print\((["'])(.*?)\1\)/);
      setDemoOutput(match ? match[2] : 'Start the FastAPI backend on :8000 for live Python execution!');
      setDemoFeedback('Tip: Connect the FastAPI server for full sandboxed Python execution.');
    } finally {
      setIsRunningDemo(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B101E] text-slate-100">
      {/* 1. Split Hero Section with Playable Codédex-Style Snake Game */}
      <section className="relative overflow-hidden border-b-2 border-[#1E293B] pb-16 pt-10 sm:pb-20 sm:pt-14">
        <PixelHeroLandscape className="pointer-events-none absolute inset-0 h-full w-full opacity-85" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070B19]/45 via-[#0B101E]/35 to-[#0B101E]" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Column: Retro Headline, Mascot & Arcade CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className="text-center lg:col-span-6 lg:text-left"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#FF9600]/45 bg-[#131F24]/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#FF9600] shadow-lg">
                <Sparkles className="h-3.5 w-3.5" />
                Interactive Python RPG Quest
              </div>

              <h1 className="font-pixel text-2xl leading-relaxed text-white drop-shadow-[0_4px_0_#070B19] sm:text-4xl lg:leading-snug">
                Start Your <span className="text-[#FF9600]">Python</span> Adventure
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-base font-semibold text-slate-200 lg:mx-0 sm:text-lg">
                Master Python through bite-sized quests, tactile arcade feedback, and live coding
                challenges—Chapter 1 is unlocked free right now.
              </p>

              {/* Lively Rive Mascot + Speech Bubble */}
              <div className="mx-auto mt-6 flex max-w-xl flex-col items-center gap-4 sm:flex-row lg:mx-0">
                <div className="shrink-0">
                  <RiveMascot size={88} />
                </div>
                <div className="relative rounded-2xl border-2 border-[#FF9600]/60 bg-[#131F24]/95 px-4 py-3.5 text-left shadow-2xl">
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute top-1/2 -left-2 -translate-y-1/2 h-3.5 w-3.5 rotate-45 border-b-2 border-l-2 border-[#FF9600]/60 bg-[#131F24]"
                  />
                  <p className="text-sm font-bold text-slate-100">
                    &ldquo;{OWL_JOKES[jokeIdx]}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setJokeIdx((i) => (i + 1) % OWL_JOKES.length);
                      triggerCelebrate();
                    }}
                    className="mt-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1CB0F6] hover:underline"
                  >
                    Hoot another joke →
                  </button>
                </div>
              </div>

              {/* Chunky 3D Arcade Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <button
                  type="button"
                  onClick={() => {
                    triggerCelebrate();
                    navigate('/learn');
                  }}
                  className="btn-3d inline-flex items-center gap-2.5 rounded-2xl border-b-4 border-[#CC7700] bg-[#FF9600] px-7 py-4 font-pixel text-xs uppercase tracking-wider text-[#0B101E] shadow-xl hover:brightness-105 active:border-b-0"
                >
                  <Compass className="h-5 w-5" />
                  Press Start
                </button>
                <Link
                  to={isAuthenticated ? '/learn' : '/login?mode=signup'}
                  className="btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-[#37464F] border-b-4 bg-[#131F24] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-[#58CC02] hover:bg-[#1A2930] active:border-b-2"
                >
                  {isAuthenticated ? 'Continue Quest' : 'Start Learning Free'}
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Live Playable Snake Hero Game */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <SnakeHeroGame />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Feature Showcase: "Learn by Doing" */}
      <section className="bg-pixel-grid border-b-2 border-[#1E293B] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <span className="font-pixel text-xs uppercase tracking-widest text-[#1CB0F6]">
              Learn by Doing
            </span>
            <h2 className="font-silkscreen mt-3 text-2xl font-bold text-white sm:text-3xl">
              Write Real Python, Get Instant Owl Feedback
            </h2>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Mock Interactive Code Editor */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              onMouseEnter={() => setCurious(true)}
              onMouseLeave={() => setCurious(false)}
              className="overflow-hidden rounded-2xl border-2 border-[#334155] bg-[#131F24] shadow-2xl lg:col-span-7"
            >
              <div className="flex items-center justify-between border-b-2 border-[#1E293B] bg-[#0F172A] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="ml-2 font-code text-xs font-bold text-slate-400">
                    adventure.py
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleRunDemo}
                  disabled={isRunningDemo}
                  className="btn-3d inline-flex items-center gap-1.5 rounded-xl border-b-4 border-[#46A302] bg-[#58CC02] px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#0B101E] hover:brightness-105 disabled:opacity-60 active:border-b-0"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {isRunningDemo ? 'Running...' : 'Run Code'}
                </button>
              </div>
              <label htmlFor="hero-demo-editor" className="sr-only">
                Interactive Python demo editor
              </label>
              <textarea
                id="hero-demo-editor"
                value={demoCode}
                onChange={(e) => setDemoCode(e.target.value)}
                spellCheck={false}
                rows={5}
                className="font-code w-full resize-none bg-[#0B101E] p-5 text-sm leading-relaxed text-emerald-300 focus:outline-none"
              />
              <div className="border-t-2 border-[#1E293B] bg-[#090D16] px-5 py-3.5">
                <div className="mb-1 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  <span className="inline-flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-[#FF9600]" />
                    Output
                  </span>
                  {isRunningDemo && <SlitheringLoaderBar width={110} />}
                </div>
                <pre className="font-code whitespace-pre-wrap text-sm text-white">{demoOutput}</pre>
              </div>
            </motion.div>

            {/* Real-time Owl Companion */}
            <div className="space-y-5 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.08 }}
                className="rounded-3xl border-2 border-[#334155] bg-[#131F24] p-6 shadow-xl"
              >
                <div className="flex items-start gap-4">
                  <OwlMascot size={76} mood="celebrating" className="shrink-0" />
                  <div>
                    <p className="font-silkscreen text-xs font-bold uppercase tracking-wider text-[#FF9600]">
                      Pyrex Mentor
                    </p>
                    <p className="mt-2 text-base font-bold text-slate-100">{demoFeedback}</p>
                  </div>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ y: -3 }}
                  onMouseEnter={() => setCurious(true)}
                  onMouseLeave={() => setCurious(false)}
                  className="rounded-2xl border-2 border-[#263640] bg-[#131F24] p-4"
                >
                  <Code2 className="h-6 w-6 text-[#1CB0F6]" />
                  <h3 className="mt-2 font-bold text-white">Zero Setup</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Code directly in your browser with safe Python execution.
                  </p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -3 }}
                  onMouseEnter={() => setCurious(true)}
                  onMouseLeave={() => setCurious(false)}
                  className="rounded-2xl border-2 border-[#263640] bg-[#131F24] p-4"
                >
                  <Flame className="h-6 w-6 text-[#FF9600]" />
                  <h3 className="mt-2 font-bold text-white">XP &amp; Streaks</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Earn XP for every cleared quest and protect your streak.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Curriculum Preview Grid */}
      <section className="border-b-2 border-[#1E293B] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-pixel text-xs uppercase tracking-widest text-[#FF9600]">
                The World Map
              </span>
              <h2 className="font-silkscreen mt-3 text-2xl font-bold text-white sm:text-3xl">
                4 Chapters of Python Mastery
              </h2>
            </div>
            <Link
              to="/learn"
              className="text-sm font-extrabold uppercase tracking-wider text-[#1CB0F6] hover:underline"
            >
              Open Full Curriculum →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CHAPTER_PREVIEWS.map((card, index) => (
              <motion.div
                key={card.chapter}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 230,
                  damping: 22,
                  delay: index * 0.06,
                }}
                onMouseEnter={() => setCurious(true)}
                onMouseLeave={() => setCurious(false)}
              >
                <Link
                  to="/learn"
                  className="btn-3d group flex h-full flex-col justify-between rounded-2xl border-2 border-[#2A3942] border-b-4 bg-[#131F24] p-4 transition-colors hover:border-[#1CB0F6] active:border-b-2"
                >
                  <div>
                    <ChapterPixelArt chapter={card.chapter} color={card.color} />
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="rounded-lg border border-slate-700 bg-[#0B101E] px-2 py-0.5 text-[11px] font-extrabold text-slate-300">
                        {card.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1 font-silkscreen text-xs font-bold text-[#FF9600]">
                        <RetroCoinAnimation size={18} />+{card.xp} XP
                      </span>
                    </div>
                    <h3 className="mt-3 font-silkscreen text-base font-bold text-white group-hover:text-[#1CB0F6]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-slate-400">{card.subtitle}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#1E293B] pt-3 text-xs font-extrabold">
                    <span className="text-slate-300">Badge: {card.badge}</span>
                    {card.unlocked || isAuthenticated ? (
                      <span className="inline-flex items-center gap-1 text-[#58CC02]">
                        <Unlock className="h-3.5 w-3.5" />
                        Unlocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Lock className="h-3.5 w-3.5" />
                        Account
                      </span>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Gamification, Animated XP Bar & Tier Cards (triggers mascot curious tilt) */}
      <section className="border-b-2 border-[#1E293B] bg-[#0E1628] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border-2 border-[#334155] bg-[#131F24] p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="font-pixel text-[11px] uppercase tracking-widest text-[#58CC02]">
                  RPG Progression
                </span>
                <h2 className="font-silkscreen mt-3 text-2xl font-bold text-white sm:text-3xl">
                  Level Up From Novice to Guild Architect
                </h2>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-300 sm:text-base">
                  Every cleared lesson advances your winding quest path, unlocks collectible
                  badges, and fills your Pyrex XP bar. Try Chapter 1 instantly—no signup required!
                </p>

                {/* Animated Spring XP Progress Bar */}
                <div className="mt-5 rounded-2xl border border-[#263640] bg-[#0B101E] p-4">
                  <div className="mb-2 flex items-center justify-between text-xs font-extrabold">
                    <span className="inline-flex items-center gap-1.5 text-[#FF9600]">
                      <RetroCoinAnimation size={20} />
                      Chapter 1 Progress
                    </span>
                    <span className="font-pixel text-[10px] text-[#58CC02]">120 / 670 XP</span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#1E293B]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '42%' }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#FF9600] via-[#FACC15] to-[#58CC02]"
                    />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-[#263640] bg-[#0B101E] p-3 text-center">
                    <Trophy className="mx-auto h-5 w-5 text-[#FF9600]" />
                    <p className="mt-1 font-silkscreen text-lg font-bold text-white">670</p>
                    <p className="text-[11px] font-bold text-slate-400">Quest XP</p>
                  </div>
                  <div className="rounded-2xl border border-[#263640] bg-[#0B101E] p-3 text-center">
                    <Award className="mx-auto h-5 w-5 text-[#1CB0F6]" />
                    <p className="mt-1 font-silkscreen text-lg font-bold text-white">4</p>
                    <p className="text-[11px] font-bold text-slate-400">Chapter Badges</p>
                  </div>
                  <div className="rounded-2xl border border-[#263640] bg-[#0B101E] p-3 text-center">
                    <Users className="mx-auto h-5 w-5 text-[#58CC02]" />
                    <p className="mt-1 font-silkscreen text-lg font-bold text-white">16</p>
                    <p className="text-[11px] font-bold text-slate-400">Live Quests</p>
                  </div>
                </div>
              </div>

              {/* Access / Pricing Tiers (hovering tilts the mascot curiously) */}
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                {TIER_CARDS.map((tier) => (
                  <motion.div
                    key={tier.name}
                    whileHover={{ y: -4 }}
                    onMouseEnter={() => setCurious(true)}
                    onMouseLeave={() => setCurious(false)}
                    className={`flex flex-col justify-between rounded-2xl border-2 ${tier.border} bg-[#0B101E] p-5`}
                  >
                    <div>
                      <span
                        className="font-pixel text-[10px] uppercase"
                        style={{ color: tier.accent }}
                      >
                        {tier.name}
                      </span>
                      <p className="mt-2 font-silkscreen text-2xl font-bold text-white">
                        {tier.price}
                      </p>
                      <ul className="mt-4 space-y-2 text-xs font-semibold text-slate-300">
                        {tier.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#58CC02]" />
                            {perk}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={tier.to}
                      className="btn-3d mt-5 block rounded-xl border-b-4 border-[#1899D6] bg-[#1CB0F6] px-4 py-2.5 text-center text-xs font-black uppercase tracking-wider text-[#0B101E] active:border-b-0"
                    >
                      {tier.cta}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Pixel-Town Banner + Footer */}
      <footer>
        <PixelTownBanner className="block w-full" />
        <div className="border-t-2 border-[#1E293B] bg-[#090D16] py-12">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <OwlMascot size={36} mood="happy" />
                <span className="font-silkscreen text-lg font-bold text-white">Pyrex</span>
              </div>
              <p className="mt-3 text-xs font-semibold leading-relaxed text-slate-400">
                Retro-pixel Python adventures fused with tactile, bite-sized learning quests.
              </p>
            </div>

            <div>
              <h3 className="font-silkscreen text-xs font-bold uppercase tracking-wider text-slate-300">
                Curriculum
              </h3>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-slate-400">
                <li>
                  <Link to="/learn" className="hover:text-[#FF9600]">
                    Learning Path
                  </Link>
                </li>
                <li>
                  <Link to="/practice" className="hover:text-[#FF9600]">
                    Python Sandbox
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-[#FF9600]">
                    Pyrex Devlog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-silkscreen text-xs font-bold uppercase tracking-wider text-slate-300">
                Account
              </h3>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-slate-400">
                <li>
                  <Link to="/login" className="hover:text-[#1CB0F6]">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/login?mode=signup" className="hover:text-[#1CB0F6]">
                    Create Free Account
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-silkscreen text-xs font-bold uppercase tracking-wider text-slate-300">
                Community
              </h3>
              <div className="mt-3 flex items-center gap-3">
                <Link
                  to="/blog"
                  aria-label="Pyrex Devlog"
                  className="rounded-xl border border-slate-700 bg-[#131F24] p-2.5 text-slate-300 hover:border-[#FF9600] hover:text-white"
                >
                  <BookOpen className="h-4 w-4" />
                </Link>
                <a
                  href="https://github.com/Sayanmaji0506/Pyrex"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Repository"
                  className="rounded-xl border border-slate-700 bg-[#131F24] p-2.5 text-slate-300 hover:border-[#1CB0F6] hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-6xl border-t border-[#1E293B] px-4 pt-6 text-center text-xs font-semibold text-slate-500 sm:px-6">
            © {CURRENT_YEAR} Pyrex Learning Quest. Built with React, Tailwind CSS, and FastAPI.
          </div>
        </div>
      </footer>
    </div>
  );
}
