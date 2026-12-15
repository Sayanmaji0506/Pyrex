import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

interface MascotContextValue {
  lookX: number; // -100 to 100
  lookY: number; // -100 to 100
  isCurious: boolean;
  isSleepy: boolean;
  celebrateSignal: number;
  waveSignal: number;
  setCurious: (val: boolean) => void;
  triggerCelebrate: () => void;
  triggerWave: () => void;
}

const MascotContext = createContext<MascotContextValue | undefined>(undefined);

export function MascotProvider({ children }: { children: ReactNode }) {
  const [lookX, setLookX] = useState(0);
  const [lookY, setLookY] = useState(0);
  const [isCurious, setIsCurious] = useState(false);
  const [isSleepy, setIsSleepy] = useState(false);
  const [celebrateSignal, setCelebrateSignal] = useState(0);
  const [waveSignal, setWaveSignal] = useState(1); // Wave on initial page load
  const idleTimerRef = useRef<number | null>(null);

  const resetIdle = useCallback(() => {
    setIsSleepy(false);
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      setIsSleepy(true);
    }, 5200);
  }, []);

  useEffect(() => {
    resetIdle();

    const onPointerMove = (e: MouseEvent) => {
      const nx = ((e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1) * 100;
      const ny = ((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1) * 100;
      setLookX(Math.max(-100, Math.min(100, nx)));
      setLookY(Math.max(-100, Math.min(100, ny)));
      resetIdle();
    };

    const onActivity = () => resetIdle();

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('keydown', onActivity);
    window.addEventListener('mousedown', onActivity);
    window.addEventListener('scroll', onActivity, { passive: true });

    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('keydown', onActivity);
      window.removeEventListener('mousedown', onActivity);
      window.removeEventListener('scroll', onActivity);
    };
  }, [resetIdle]);

  const setCurious = useCallback((val: boolean) => setIsCurious(val), []);
  const triggerCelebrate = useCallback(() => {
    resetIdle();
    setCelebrateSignal((c) => c + 1);
  }, [resetIdle]);
  const triggerWave = useCallback(() => {
    resetIdle();
    setWaveSignal((w) => w + 1);
  }, [resetIdle]);

  return (
    <MascotContext.Provider
      value={{
        lookX,
        lookY,
        isCurious,
        isSleepy,
        celebrateSignal,
        waveSignal,
        setCurious,
        triggerCelebrate,
        triggerWave,
      }}
    >
      {children}
    </MascotContext.Provider>
  );
}

export function useMascot(): MascotContextValue {
  const ctx = useContext(MascotContext);
  if (!ctx) {
    throw new Error('useMascot must be used inside MascotProvider');
  }
  return ctx;
}
