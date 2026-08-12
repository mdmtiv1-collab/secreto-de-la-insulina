import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Header } from '../components/Header';
import { DayViewer } from '../components/DayViewer';
import { useNavigate } from 'react-router-dom';
import { Compass, Gift, Play, Sparkles, Award } from 'lucide-react';

export function HomePage() {
  const navigate = useNavigate();
  const { user, getCompletedCount, isDayCompleted } = useAppStore();
  const completedCount = getCompletedCount();

  const [activeDay, setActiveDay] = useState(null);

  // Current suggested day (first uncompleted day or day 1)
  let today = 1;
  for (let i = 1; i <= 21; i++) {
    if (!isDayCompleted(i)) {
      today = i;
      break;
    }
  }

  const progressPercent = Math.round((completedCount / 21) * 100);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-gradient-creme pb-24">
      <Header title="Resumen General" />

      <main className="flex-1 px-4 pt-5 space-y-5">
        {/* Welcome Box - 100% Sapphire Navy Blue */}
        <div className="rounded-3xl border border-dourado-600/20 bg-gradient-to-br from-[#1C2541] to-[#0B132B] p-5 text-creme-50 shadow-card">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-dourado-500/20 px-3 py-1 text-xs font-semibold text-dourado-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-dourado-400" />
              Desafío 21 Días
            </span>
            <span className="text-xs font-medium text-creme/80">
              {completedCount} de 21 completados
            </span>
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-creme-50">
            ¡Hola, {user?.name || 'Miembro'}! 💛
          </h2>
          <p className="mt-1 text-xs text-creme/80 leading-relaxed">
            Bienvenida a tu seguimiento diario. Elige tu día a continuación para continuar tu rutina paso a paso.
          </p>

          {/* Progress Bar */}
          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-dourado-300">
              <span>Tu Progreso</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#070C1E] p-0.5">
              <div
                className="h-full rounded-full bg-gradient-gold transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Primary CTA - Today's Day */}
          <button
            onClick={() => setActiveDay(today)}
            className="mt-5 flex w-full items-center justify-between rounded-2xl bg-gradient-gold px-4 py-3.5 text-sm font-bold text-[#0B132B] shadow-md transition active:scale-98 hover:brightness-105"
          >
            <div className="flex items-center gap-2.5">
              <div className="grid h-8 w-8 place-items-center rounded-xl bg-[#0B132B] text-dourado-300">
                <Play className="h-4 w-4 fill-current ml-0.5" />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B132B]/80">
                  Continuar Desafío
                </p>
                <p className="text-sm font-bold text-[#0B132B]">Acceder al Día {today}</p>
              </div>
            </div>
            <span className="rounded-xl bg-[#0B132B]/10 px-2.5 py-1 text-xs font-bold text-[#0B132B]">
              Abrir
            </span>
          </button>
        </div>

        {/* Quick Shortcut Navigation Grid */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-dourado-600 mb-3 px-1">
            Navegación Rápida
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate('/jornada')}
              className="flex flex-col items-start rounded-2xl border border-dourado-600/20 bg-creme-50 p-4 shadow-sm transition hover:border-dourado-500 active:scale-95 text-left"
            >
              <div className="mb-2 grid h-10 w-10 place-items-center rounded-xl bg-dourado-500/15 text-dourado-600">
                <Compass className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-[#1C2541]">Ver 21 Días</p>
              <p className="mt-0.5 text-xs text-ink-muted">Matriz completa de la ruta</p>
            </button>

            <button
              onClick={() => navigate('/presentes')}
              className="flex flex-col items-start rounded-2xl border border-dourado-600/20 bg-creme-50 p-4 shadow-sm transition hover:border-dourado-500 active:scale-95 text-left"
            >
              <div className="mb-2 grid h-10 w-10 place-items-center rounded-xl bg-dourado-500/15 text-dourado-600">
                <Gift className="h-5 w-5" />
              </div>
              <p className="text-sm font-bold text-[#1C2541]">Tus Regalos</p>
              <p className="mt-0.5 text-xs text-ink-muted">PDFs y bonos digitales</p>
            </button>
          </div>
        </div>

        {/* Highlight Feature Card */}
        <div className="rounded-2xl border border-dourado-600/15 bg-creme-50 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#1C2541]/10 text-[#1C2541]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#1C2541]">Constancia Diaria</p>
              <p className="text-xs text-ink-muted leading-snug">
                Marca cada día como completado al finalizar tus etapas para registrar tu avance real.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Embedded Day Viewer Modal */}
      {activeDay && (
        <DayViewer
          dayNumber={activeDay}
          onClose={() => setActiveDay(null)}
          onOpenPresentes={() => {
            setActiveDay(null);
            navigate('/presentes');
          }}
        />
      )}
    </div>
  );
}
