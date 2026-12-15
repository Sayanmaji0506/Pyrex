import { Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { LessonWorkspace } from '../components/LessonModal';
import { PixelHourglassLoader } from '../components/LottieWidgets';
import { OwlMascot } from '../components/OwlMascot';
import { useAuth } from '../context/AuthContext';
import { ApiError, fetchModuleDetail } from '../services/api';
import type { ModuleItem } from '../types/pyrex';

export function LessonPage() {
  const { moduleId, lessonId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [moduleData, setModuleData] = useState<ModuleItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const numericModuleId = Number(moduleId);
  const numericLessonId = Number(lessonId);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setUnauthorized(false);
    setError(null);

    fetchModuleDetail(numericModuleId)
      .then((data) => {
        if (active) setModuleData(data);
      })
      .catch((err) => {
        if (!active) return;
        if (err instanceof ApiError && err.status === 401) {
          setUnauthorized(true);
        } else {
          setError(err instanceof Error ? err.message : 'Unable to load lesson.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [numericModuleId, isAuthenticated]);

  if (loading) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#0B101E] text-slate-300">
        <PixelHourglassLoader size={60} label="Loading Python Quest..." />
      </div>
    );
  }

  if (unauthorized) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center bg-[#0B101E] px-4">
        <div className="max-w-md rounded-3xl border-2 border-[#334155] bg-[#131F24] p-8 text-center shadow-2xl">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#FF9600]/40 bg-[#FF9600]/15 text-[#FF9600]">
            <Lock className="h-6 w-6" />
          </div>
          <OwlMascot size={82} mood="wink" className="mx-auto mb-4" />
          <h1 className="font-silkscreen text-xl font-bold text-white">Chapter Locked</h1>
          <p className="mt-2 text-sm font-semibold text-slate-300">
            Create a free account to save your XP and unlock the rest of the adventure!
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/login?mode=signup"
              className="btn-3d rounded-2xl border-b-4 border-[#CC7700] bg-[#FF9600] px-5 py-3 text-sm font-black uppercase tracking-wider text-[#0B101E] active:border-b-0"
            >
              Create Free Account
            </Link>
            <Link
              to="/learn"
              className="text-xs font-extrabold uppercase tracking-wider text-slate-400 hover:text-white"
            >
              Back to Curriculum
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (error || !moduleData) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#0B101E] px-4">
        <div className="max-w-md rounded-3xl border-2 border-rose-500/40 bg-[#131F24] p-8 text-center">
          <p className="font-silkscreen text-lg text-white">Quest Not Found</p>
          <p className="mt-2 text-sm text-slate-300">{error ?? 'Missing module data.'}</p>
          <Link
            to="/learn"
            className="btn-3d mt-5 inline-block rounded-2xl border-b-4 border-[#1899D6] bg-[#1CB0F6] px-6 py-2.5 text-sm font-black uppercase text-[#0B101E]"
          >
            Return to Path
          </Link>
        </div>
      </div>
    );
  }

  const lessonIdx = moduleData.lessons.findIndex((l) => l.id === numericLessonId);
  const resolvedIndex = lessonIdx >= 0 ? lessonIdx : 0;
  const lesson = moduleData.lessons[resolvedIndex];
  const nextLesson = moduleData.lessons[resolvedIndex + 1];

  if (!lesson) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#0B101E] text-white">
        <Link to="/learn" className="underline">
          Back to Learn
        </Link>
      </div>
    );
  }

  return (
    <LessonWorkspace
      key={lesson.id}
      lesson={lesson}
      moduleTitle={moduleData.title}
      lessonIndex={resolvedIndex}
      totalLessons={moduleData.lessons.length}
      hasNextLesson={Boolean(nextLesson)}
      onNextLesson={() => {
        if (nextLesson) {
          navigate(`/lesson/${moduleData.id}/${nextLesson.id}`);
        } else {
          navigate('/learn');
        }
      }}
      onExit={() => navigate('/learn')}
    />
  );
}
