import { useState } from 'react';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { VendorDashboard } from './components/VendorDashboard';
import { AboutUs } from './pages/AboutUs';
import { HowItWorks } from './pages/HowItWorks';
import { RoutePlannerPage } from './components/RoutePlannerPage';
import TargetCursor from './components/TargetCursor';

export type PageRoute = 'landing' | 'about' | 'how-it-works' | 'partners' | 'dashboard' | 'routing';

function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('landing');

  return (
    <>
      <TargetCursor 
        targetSelector="button, a, input, label, .cursor-target"
        spinDuration={2}
        hideDefaultCursor={true}
        parallaxOn={true}
        cursorColor="#00f3ff"
        cursorColorOnTarget="#39ff14"
      />
      {currentPage === 'landing' && <Landing onNavigate={setCurrentPage} />}
      {currentPage === 'about' && <AboutUs onNavigate={setCurrentPage} />}
      {currentPage === 'how-it-works' && <HowItWorks onNavigate={setCurrentPage} />}
      {currentPage === 'partners' && (
        <div className="w-full h-screen bg-[#050508] relative overflow-hidden">
          <VendorDashboard onClose={() => setCurrentPage('dashboard')} />
        </div>
      )}
      {currentPage === 'routing' && (
        <div className="w-full h-screen bg-[#050508] relative overflow-hidden">
          <RoutePlannerPage onClose={() => setCurrentPage('dashboard')} />
        </div>
      )}
      {currentPage === 'dashboard' && <Dashboard onNavigate={setCurrentPage} />}
    </>
  );
}

export default App;
