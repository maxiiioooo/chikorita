// ============================================================
// AppShell.jsx — Contenedor principal: sidebar + área de contenido
// ============================================================
import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import NotificationBar from './NotificationBar';
import CursorSpotlight from './CursorSpotlight';
import { FullPageSpinner } from '../shared/components/Spinner';

// Lazy loading de módulos
const AgendaModule = lazy(() => import('../modules/agenda/index.jsx'));
const InformesModule = lazy(() => import('../modules/informes/index.jsx'));
const AdminModule = lazy(() => import('../modules/admin/index.jsx'));

export default function AppShell() {
  return (
    <div className="flex min-h-screen bg-dark-bg relative overflow-hidden text-gray-200">

      {/* Background Animated Blobs & Cursor Effect */}
      <CursorSpotlight />
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-accent-violet/20 rounded-full mix-blend-screen filter blur-[100px] opacity-60 animate-blob pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[35vw] h-[35vw] bg-accent-blue/20 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[40%] left-[30%] w-[30vw] h-[30vw] bg-accent-pink/10 rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob pointer-events-none" style={{ animationDelay: '4s' }} />

      {/* Sidebar fijo (Desktop) */}
      <Sidebar />

      {/* Bottom Nav (Mobile) */}
      <BottomNav />

      {/* Área de contenido */}
      <main className="flex-1 min-w-0 overflow-y-auto h-screen pb-24 md:pb-0 relative z-10">
        <NotificationBar />
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          <Suspense fallback={<FullPageSpinner />}>
            <Routes>
              <Route path="/agenda/*" element={<AgendaModule />} />
              <Route path="/informes/*" element={<InformesModule />} />
              <Route path="/admin/*" element={<AdminModule />} />
              <Route path="*" element={<Navigate to="/agenda" replace />} />
            </Routes>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
