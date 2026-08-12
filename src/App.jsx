import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAppStore } from './store/useAppStore';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { JornadaPage } from './pages/JornadaPage';
import { PresentesPage } from './pages/PresentesPage';
import { PerfilPage } from './pages/PerfilPage';
import { BottomNav } from './components/BottomNav';

export default function App() {
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-[#E7E2D6]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jornada" element={<JornadaPage />} />
          <Route path="/presentes" element={<PresentesPage />} />
          <Route path="/perfil" element={<PerfilPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
