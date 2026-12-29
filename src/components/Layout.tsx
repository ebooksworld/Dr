import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { VirtualAssistant } from './VirtualAssistant';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1B19]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <VirtualAssistant />
    </div>
  );
}
