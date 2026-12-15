import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { RiveMascot } from './components/RiveMascot';
import { SnakeCursor } from './components/SnakeCursor';
import { AuthProvider } from './context/AuthContext';
import { MascotProvider } from './context/MascotContext';
import { AuthPage } from './pages/AuthPage';
import { BlogPage } from './pages/BlogPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { LandingPage } from './pages/LandingPage';
import { LessonPage } from './pages/LessonPage';
import { PracticePage } from './pages/PracticePage';

function AppShell() {
  const location = useLocation();
  const hideNavbar =
    location.pathname === '/login' || location.pathname.startsWith('/lesson/');
  const showCornerMascot = !hideNavbar;

  return (
    <>
      <SnakeCursor />
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/learn" element={<CurriculumPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/lesson/:moduleId/:lessonId" element={<LessonPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {showCornerMascot && (
        <div className="fixed right-4 bottom-4 z-30 hidden sm:block">
          <RiveMascot size={74} showSpeechStatus />
        </div>
      )}
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <MascotProvider>
          <BrowserRouter>
            <AppShell />
          </BrowserRouter>
        </MascotProvider>
      </AuthProvider>
    </MotionConfig>
  );
}

export default App;
