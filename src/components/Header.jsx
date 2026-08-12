import React from 'react';
import { Gift } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Header({ title }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-dourado-600/15 bg-creme-50/90 px-4 py-3 backdrop-blur-md">
      {/* Logo CSI */}
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-creme-50 to-creme-200 shadow-[0_0_0_1.6px_#E6AF2E,0_4px_10px_rgba(11,19,43,0.12)]">
          <span className="font-display text-xs font-bold tracking-tight text-dourado-600">
            CSI
          </span>
        </div>
        <div>
          <h1 className="text-xs font-bold leading-tight text-[#1C2541]">Comunidad Secreto de la Insulina</h1>
          <p className="text-[11px] font-medium text-dourado-600">{title || 'Área de Miembros'}</p>
        </div>
      </div>

      {/* Regalos Button */}
      <button
        onClick={() => navigate('/presentes')}
        className="flex items-center gap-2 rounded-xl border border-dourado-600/30 bg-creme-100 px-3.5 py-2 text-xs font-semibold text-[#1C2541] shadow-sm transition hover:border-dourado-500 active:scale-95"
      >
        <Gift className="h-4 w-4 text-dourado-600" />
        <span>Regalos</span>
      </button>
    </header>
  );
}
