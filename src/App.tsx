import { useState } from 'react';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { VendorDashboard } from './components/VendorDashboard';
import { AboutUs } from './pages/AboutUs';
import { HowItWorks } from './pages/HowItWorks';

export type PageRoute = 'landing' | 'about' | 'how-it-works' | 'partners' | 'dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('landing');

  return (
    <>
      {currentPage === 'landing' && <Landing onNavigate={setCurrentPage} />}
      {currentPage === 'about' && <AboutUs onNavigate={setCurrentPage} />}
      {currentPage === 'how-it-works' && <HowItWorks onNavigate={setCurrentPage} />}
      {currentPage === 'partners' && (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#131313] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] opacity-10 object-cover blur-md"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-[#131313]"></div>
          <div className="relative z-10 w-full h-screen flex items-center justify-center p-8">
            <VendorDashboard onClose={() => setCurrentPage('landing')} />
          </div>
        </div>
      )}
      {currentPage === 'dashboard' && <Dashboard onNavigate={setCurrentPage} />}
    </>
  );
}

export default App;
