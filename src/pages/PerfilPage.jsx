import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Header } from '../components/Header';
import { User, KeyRound, LogOut, Sparkles } from 'lucide-react';

export function PerfilPage() {
  const { user, logout, getCompletedCount } = useAppStore();
  const completedCount = getCompletedCount();

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState(null);

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'Las contraseñas no coinciden.' });
      return;
    }
    if (newPassword.length < 6) {
      setMessage({ type: 'error', text: 'La contraseña debe tener al menos 6 caracteres.' });
      return;
    }
    setMessage({ type: 'success', text: '¡Contraseña cambiada con éxito! 💛' });
    setTimeout(() => {
      setShowPasswordModal(false);
      setMessage(null);
      setNewPassword('');
      setConfirmPassword('');
    }, 1500);
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-gradient-creme pb-24">
      <Header title="Mi Cuenta" />

      <main className="flex-1 px-5 pb-10 pt-5 space-y-5">
        {/* User Card Info */}
        <div className="flex items-center gap-4 rounded-[20px] border border-dourado-600/15 bg-creme-50 p-4 shadow-sm">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-gold text-[#0B132B] shadow-md">
            <User className="h-7 w-7" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-bold text-[#1C2541]">{user?.name || 'Miembro'}</p>
            <p className="truncate text-xs text-ink-muted">{user?.email || 'miembro@comunidadsecretodelainsulina.com'}</p>
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-dourado-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-dourado-600 uppercase tracking-wide">
              <Sparkles className="h-3 w-3 text-dourado-500" />
              Área de Miembros Activa
            </span>
          </div>
        </div>

        {/* Progress summary card */}
        <div className="rounded-[20px] border border-dourado-600/15 bg-creme-50 p-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-dourado-600">
            Resumen del Desafío
          </p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#1C2541]">Días Completados</span>
            <span className="text-sm font-bold text-dourado-600">{completedCount} / 21</span>
          </div>
        </div>

        {/* Password change option */}
        <div className="overflow-hidden rounded-[20px] border border-dourado-600/15 bg-creme-50 shadow-sm">
          <button
            onClick={() => setShowPasswordModal(true)}
            className="flex w-full items-center gap-3 px-4 py-4 text-left transition active:bg-creme-200"
          >
            <KeyRound className="h-5 w-5 text-dourado-600" />
            <span className="flex-1 text-sm font-semibold text-[#1C2541]">Cambiar mi contraseña</span>
            <span className="text-xs text-ink-muted">→</span>
          </button>
        </div>

        {/* Logout button */}
        <div className="pt-4">
          <button
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-white py-3.5 text-sm font-bold text-red-600 shadow-sm transition active:scale-98 hover:bg-red-50"
          >
            <LogOut className="h-5 w-5" />
            Cerrar Sesión
          </button>
        </div>

        <p className="mt-6 text-center text-xs font-medium text-ink-faint">
          Comunidad Secreto de la Insulina · Área de Miembros v2.0
        </p>
      </main>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/70 p-4 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl border border-dourado-600/20 bg-creme-50 p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-[#1C2541]">Cambiar Contraseña</h3>
            <p className="mt-1 text-xs text-ink-muted">
              Elige una nueva contraseña para tu cuenta (mínimo 6 caracteres).
            </p>

            {message && (
              <div
                className={`mt-3 rounded-xl p-3 text-xs font-medium ${
                  message.type === 'error'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-green-100 text-green-800'
                }`}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleChangePassword} className="mt-4 space-y-3">
              <input
                type="password"
                required
                placeholder="Nueva contraseña"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-ink-muted/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-dourado-500"
              />
              <input
                type="password"
                required
                placeholder="Confirmar nueva contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-ink-muted/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-dourado-500"
              />

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 rounded-xl border border-dourado-600/20 py-2.5 text-xs font-semibold text-ink-muted"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-gold py-2.5 text-xs font-bold text-[#0B132B] shadow-sm"
                >
                  Guardar Contraseña
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
