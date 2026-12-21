import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';

export function Layout() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-gray-100">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>
      <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} TalentUp · Built for short-film creators and film professionals.
      </footer>
    </div>
  );
}
