import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Header } from '../components/Header';
import { DayViewer } from '../components/DayViewer';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';

export function JornadaPage() {
  const navigate = useNavigate();
  const { isDayCompleted, getCompletedCount } = useAppStore();
  const [activeDay, setActiveDay] = useState(null);

  const completedCount = getCompletedCount();
  const progressPercent = Math.round((completedCount / 21) * 100);

  // Find active "Hoy" day
  let todayDay = 1;
  for (let i = 1; i <= 21; i++) {
    if (!isDayCompleted(i)) {
      todayDay = i;
      break;
    }
  }

  const days = Array.from({ length: 21 }, (_, i) => i + 1);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-gradient-creme pb-24">
      <Header title="Tu Desafío" />

      <main className="flex-1 px-[18px] pb-10 pt-6">
        {/* Page Header Title */}
        <div className="mb-6 ml-1">
          <p className="text-[14px] font-semibold text-dourado-600">Tu proceso</p>
          <h1 className="mb-3 text-[28px] font-bold leading-[1.1] text-[#1C2541]">
            21 días para tu resultado
          </h1>

          <div className="flex items-center gap-3">
            <div className="h-[9px] flex-1 overflow-hidden rounded-full bg-dourado-500/16">
              <div
                className="h-full rounded-full bg-gradient-to-r from-dourado-300 to-dourado-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="shrink-0 text-[13px] font-medium text-ink-muted">
              {completedCount} de 21
            </span>
          </div>
        </div>

        {/* 21 Days 3-Column Grid */}
        <div className="grid grid-cols-3 gap-3">
          {days.map((day) => {
            const isDone = isDayCompleted(day);
            const isToday = day === todayDay;

            return (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`relative flex min-h-[96px] flex-col items-center justify-center gap-px rounded-[18px] border p-4 shadow-card transition-transform active:scale-95 ${
                  isDone
                    ? 'border-transparent bg-gradient-zafiro'
                    : 'border-dourado-600/20 bg-creme-50'
                } ${
                  isToday && !isDone
                    ? 'border-2 border-dourado-500 bg-creme-50 shadow-[0_0_0_4px_rgba(230,175,46,0.18),0_10px_22px_rgba(11,19,43,0.12)]'
                    : ''
                }`}
              >
                {/* "Hoy" Badge */}
                {isToday && (
                  <span className="absolute -top-[9px] left-1/2 -translate-x-1/2 rounded-full bg-gradient-gold px-3 py-[2px] text-[10px] font-bold text-[#0B132B] shadow-sm">
                    Hoy
                  </span>
                )}

                <span
                  className={`text-[13px] font-medium ${
                    isDone ? 'text-dourado-300' : 'text-ink-muted'
                  }`}
                >
                  Día
                </span>

                <span
                  className={`text-[32px] font-bold leading-[1.05] ${
                    isDone ? 'text-creme-50' : 'text-[#1C2541]'
                  }`}
                >
                  {day}
                </span>

                {/* Checkmark Badge when completed */}
                {isDone && (
                  <span className="absolute right-[9px] top-[9px] grid h-5 w-5 place-items-center rounded-full bg-gradient-gold text-[#0B132B] shadow-sm">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </main>

      {/* Day Viewer Modal */}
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
