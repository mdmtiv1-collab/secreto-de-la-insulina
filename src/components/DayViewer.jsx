import React from 'react';
import { ArrowLeft, CheckCircle2, Gift } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export function DayViewer({ dayNumber, onClose, onOpenPresentes }) {
  const numStr = String(dayNumber).padStart(2, '0');
  const src = `/dias/dia-${numStr}.html`;

  const { isDayCompleted, toggleDayCompleted } = useAppStore();
  const completed = isDayCompleted(dayNumber);

  return (
    <div className="fixed inset-0 z-50 flex justify-center bg-[#0B132B]/70 backdrop-blur-sm animate-fadeIn">
      <div className="flex h-full w-full max-w-md flex-col bg-creme-50 shadow-2xl">
        {/* Top Control Bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-dourado-600/15 bg-creme-50/90 px-4 py-3 backdrop-blur-md">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 rounded-xl border border-dourado-600/20 bg-creme-100 px-3 py-1.5 text-xs font-semibold text-[#1C2541] shadow-sm transition active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleDayCompleted(dayNumber)}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                completed
                  ? 'bg-gradient-gold text-[#0B132B] shadow-sm'
                  : 'border border-dourado-600/20 bg-white text-ink-muted'
              }`}
            >
              <CheckCircle2 className={`h-4 w-4 ${completed ? 'text-[#0B132B]' : 'text-dourado-600'}`} />
              {completed ? 'Completado' : 'Marcar como completado'}
            </button>

            {onOpenPresentes && (
              <button
                onClick={onOpenPresentes}
                className="grid h-8 w-8 place-items-center rounded-xl border border-dourado-600/20 bg-creme-100 text-dourado-600 shadow-sm transition active:scale-95"
                title="Regalos"
              >
                <Gift className="h-4 w-4" />
              </button>
            )}
          </div>
        </header>

        {/* Embedded Day HTML Frame */}
        <div className="relative flex-1 overflow-hidden">
          <iframe
            src={src}
            title={`Día ${dayNumber}`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
